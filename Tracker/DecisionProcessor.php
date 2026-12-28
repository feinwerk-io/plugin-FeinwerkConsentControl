<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Tracker;

use Piwik\Config;
use Piwik\Container\StaticContainer;
use Piwik\Log\LoggerInterface;
use Piwik\Plugins\BulkTracking\Tracker\Requests;
use Piwik\Plugins\FeinwerkConsentControl\Proof\Decision;
use Piwik\Plugins\FeinwerkConsentControl\Store\DecisionStore;
use Piwik\Tracker;
use Piwik\Tracker\Cache;
use Piwik\Tracker\Request;
use Piwik\Tracker\RequestProcessor;
use Piwik\Tracker\Visit\VisitProperties;

/** Takes the decisions the banner reports to matomo.php. Such a request never becomes a visit. */
class DecisionProcessor extends RequestProcessor
{
    public const PARAMETER = 'fwcc';
    /**
     * The entry in the tracker cache of a website, also read by other plugins that know banners by their public ID: public ID => ['idbanner' => int, 'proof' => string, 'mark' => ?string,
     * 'versions' => [version => list of its optional services]], of the banners that are published now and their last ten versions.
     */
    public const CACHE_KEY = 'fwConsentBanners';
    /** when that was read */
    public const CACHE_KEY_READ = 'fwConsentBannersRead';
    private const PER_MINUTE = 600;
    private const PER_DAY = 100000;
    private const REREAD = 60;
    /** Errors after which the database has undone the whole transaction: a deadlock, a row changed by another transaction since it was read (MariaDB), no room for locks. */
    private const UNDOING = [1213, 1020, 1206];

    /** the body of the HTTP request, for tests; null: the real one */
    public static ?string $body = null;

    /** @var array<string, true>|null the decisions in the set of requests this HTTP request brings, read once */
    private static ?array $set = null;

    public function manipulateRequest(Request $request)
    {
        if (!self::isDecision($request) || self::isInSet($request)) {
            return;
        }
        try {
            $this->record($request);
        } catch (\Throwable $e) {
            if (self::hasUndoneAll($e)) {
                throw $e; // so Matomo has to know
            }
            // tracking goes on, whatever happens here
            StaticContainer::get(LoggerInterface::class)->error('Consent Control: a decision could not be stored: {message}', ['message' => $e->getMessage()]);
        }
    }

    /** With the adapter mysqli the connection has forgotten the number by now, so the error itself is asked first. A failed read brings its message only. */
    private static function hasUndoneAll(\Throwable $e): bool
    {
        if (in_array((int) $e->getCode(), self::UNDOING, true) || (!$e->getCode() && stripos($e->getMessage(), 'deadlock found') !== false)) {
            return true;
        }
        foreach ($e instanceof \Exception ? self::UNDOING : [] as $number) {
            if (Tracker::getDatabase()->isErrNo($e, (string) $number)) {
                return true;
            }
        }

        return false;
    }

    public function processRequestParams(VisitProperties $visitProperties, Request $request)
    {
        return self::isDecision($request);
    }

    private static function isDecision(Request $request): bool
    {
        return array_key_exists(self::PARAMETER, $request->getParams());
    }

    /**
     * The banner never sends several requests at once. Matomo handles such a set in one transaction, where one decision would hold up all others of its
     * banner. A decision that waited in a queue can have its turn while a set from somewhere else comes in, so it has to be one of the set itself.
     */
    private static function isInSet(Request $request): bool
    {
        $set = self::$body !== null ? self::readSet(self::$body) : self::$set ??= self::readSet((string) @file_get_contents('php://input'));

        return $set !== [] && isset($set[self::fingerprint($request)]);
    }

    /** @return array<string, true> the decisions in a set of requests */
    private static function readSet(string $body): array
    {
        $set = [];
        try {
            $requests = new Requests();
            foreach ($requests->isUsingBulkRequest($body) ? $requests->initRequestsAndTokenAuth($body)[0] : [] as $request) {
                if (self::isDecision($request)) {
                    $set[self::fingerprint($request)] = true;
                }
            }
        } catch (\Throwable $e) {
            // Matomo cannot read it either, so no request comes from it
        }

        return $set;
    }

    private static function fingerprint(Request $request): string
    {
        return md5(serialize($request->getParams()[self::PARAMETER]));
    }

    private function record(Request $request): void
    {
        $params = $request->getParams();
        $idSite = $request->getIdSite();
        $site = Cache::getCacheWebsiteAttributes($idSite);
        // With several servers only the one where somebody published knows the new version at once. At most once a minute, because anybody can send a number. Without a time the banners could not
        // be read, and asking again at each request would not help.
        if (Decision::isNewer($params[self::PARAMETER], $site[self::CACHE_KEY] ?? []) && isset($site[self::CACHE_KEY_READ]) && time() - $site[self::CACHE_KEY_READ] >= self::REREAD) {
            Cache::deleteCacheWebsiteAttributes($idSite);
            $site = Cache::getCacheWebsiteAttributes($idSite);
        }
        $decision = Decision::fromRequest($params[self::PARAMETER], $site[self::CACHE_KEY] ?? []);
        if ($decision === null) {
            return;
        }
        // The time is always the server's, whatever time the request names. Requests that waited in a queue keep the time when they arrived.
        $time = $request->hasParam('cdt') || $request->hasParam('cdo') ? time() : min(time(), (int) $request->getCurrentTimestamp());
        StaticContainer::get(DecisionStore::class)->add(Tracker::getDatabase(), $decision, $time, self::limit('decisions_per_minute', self::PER_MINUTE), self::limit('decisions_per_day', self::PER_DAY));
    }

    private static function limit(string $name, int $default): int
    {
        $section = Config::getInstance()->FeinwerkConsentControl;

        return max(1, (int) (is_array($section) ? $section[$name] ?? $default : $default));
    }
}

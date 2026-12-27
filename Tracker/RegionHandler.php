<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Tracker;

use Piwik\Common;
use Piwik\Container\StaticContainer;
use Piwik\Exception\UnexpectedWebsiteFoundException;
use Piwik\Log\LoggerInterface;
use Piwik\Plugins\FeinwerkConsentControl\Region\Measuring;
use Piwik\Plugins\FeinwerkConsentControl\Region\Place;
use Piwik\Plugins\FeinwerkConsentControl\Region\Rules;
use Piwik\Tracker;
use Piwik\Tracker\Cache;
use Piwik\Tracker\Handler;
use Piwik\Tracker\RequestSet;

/**
 * Tells a banner which of its exceptions count for the visitor who asks, from the place of the IP address. The address is neither stored nor sent anywhere, and no
 * visit is recorded. The answer names rules, never the place. Whatever goes wrong: no exception counts.
 */
class RegionHandler extends Handler
{
    /** the rules the banner wants to know about, comma-separated */
    public const PARAMETER = 'fwcc_region';
    /** whether the settings the CNIL asks for are in force; Matomo clears the cache when they change */
    public const CACHE_KEY = 'fwConsentExempt';
    private const MAX_AGE = 60; // seconds: for the next pages of a visit, and short enough for a change of the settings

    public static function isAsked(): bool
    {
        return isset($_GET[self::PARAMETER]) && ($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'GET';
    }

    public function init(Tracker $tracker, RequestSet $requestSet)
    {
    }

    public function process(Tracker $tracker, RequestSet $requestSet)
    {
    }

    public function onAllRequestsTracked(Tracker $tracker, RequestSet $requestSet)
    {
    }

    public function onException(Tracker $tracker, RequestSet $requestSet, \Exception $e)
    {
    }

    public function finish(Tracker $tracker, RequestSet $requestSet)
    {
        Common::sendHeader('Content-Type: application/json');
        Common::sendHeader('Access-Control-Allow-Origin: *');
        Common::sendHeader('Cache-Control: private, max-age=' . self::MAX_AGE);

        return json_encode(self::answer($_GET[self::PARAMETER] ?? '', $_GET['idsite'] ?? ''));
    }

    /**
     * @param mixed $asked rules, comma-separated
     * @param mixed $idSite
     * @return array{rules: string[], hybrid: bool} hybrid: a consent changes what Matomo measures of this visitor
     */
    public static function answer($asked, $idSite): array
    {
        $result = ['rules' => [], 'hybrid' => false];
        try {
            $asked = is_string($asked) ? array_intersect(Rules::ALL, explode(',', $asked)) : [];
            $place = $asked === [] ? null : StaticContainer::get(Place::class)->ofVisitor();
            $rules = $place === null ? [] : array_values(array_intersect(Rules::at($place[0], $place[1], gmdate('Y-m-d')), $asked));
            if (in_array(Rules::FR_CNIL, $rules, true)) {
                $idSite = is_numeric($idSite) ? (int) $idSite : 0;
                if (empty(Cache::getCacheWebsiteAttributes($idSite)[self::CACHE_KEY])) {
                    $rules = array_values(array_diff($rules, [Rules::FR_CNIL]));
                } else {
                    $result['hybrid'] = StaticContainer::get(Measuring::class)->isHybrid($idSite);
                }
            }
            $result['rules'] = $rules;
        } catch (UnexpectedWebsiteFoundException $e) {
            // no such website: anybody can ask that, so it is no matter for the log
        } catch (\Throwable $e) {
            // never the message: a location provider names the address it could not look up
            StaticContainer::get(LoggerInterface::class)->warning('Consent Control: the place of a visitor could not be read: {error}', ['error' => get_class($e) . ', ' . basename($e->getFile()) . ':' . $e->getLine()]);
        }

        return $result;
    }
}

<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Feedback;

use Piwik\Option;
use Piwik\Piwik;
use Piwik\Plugin\Manager as PluginManager;
use Piwik\Plugins\FeinwerkConsentControl\ConnectorInstaller\ConnectorInstaller;
use Piwik\Version;


/**
 * A report somebody writes in the editor or below a report of Consent Control Pro (a wrong wording, a missing legal region, a wrong number, a fault). The Matomo server sends it to Feinwerk's store, and
 * only when the person presses "Send". Besides what the person has written it carries nothing but along(), which the form shows before: no address of
 * this Matomo, no website, no settings, no user name. Off with the thumbs: config.ini [FeinwerkConsentControl] feedback = 0.
 */
final class PluginReport
{
    public const TOPICS = ['text', 'region', 'service', 'numbers', 'fault', 'other'];
    /** where the form was opened: tabs "Texts" and "Legal regions", "Add service", after a thumb down, the link "Support" */
    public const PLACES = ['texts', 'regions', 'services', 'vote', 'support'];
    /** the same on pages of another plugin: below which of its reports */
    private const REPORT_PLACE = '/^report_[a-z_]{1,23}$/D';
    /** characters of the message */
    public const LEAST = 10;
    public const MOST = 2000;
    /** seconds between two reports of one user */
    public const PAUSE = 60;
    /** reports this Matomo sends in an hour at most, all users together */
    public const HOURLY = 5;
    /** and per user, so that one cannot use up the reports of all others */
    public const HOURLY_PER_USER = 3;
    /** the last part of the options with the times, see PluginFeedback::throttleOption() */
    public const TIMES = 'report';
    public const SERVER_OPTION = PluginFeedback::THROTTLE_OPTION_PREFIX . 'reports';
    private const PRO = 'FeinwerkConsentControlPro';
    private const PATH = '/api/v1/reports';
    /** seconds; somebody waits for the answer, so a little more than for a vote */
    private const TIMEOUT = 6;
    private const EMAIL = 190;
    private const DETAIL = 60;

    private PluginFeedback $sender;

    public function __construct(?PluginFeedback $sender = null)
    {
        $this->sender = $sender ?? new PluginFeedback();
    }

    /**
     * What goes along with every report by itself.
     *
     * @param string|null $pro version of Consent Control Pro, null while it is not active
     * @param string|null $php null for everybody but super users: Matomo tells nobody else
     * @return array<string, ?string>
     */
    public static function along(string $plugin, ?string $pro, string $matomo, ?string $php, string $userAgent, string $language): array
    {
        $version = static fn(?string $value): ?string => $value === null ? null : mb_substr($value, 0, 30);
        $language = mb_substr((string) preg_replace('/[^A-Za-z_-]/', '', $language), 0, 10);

        return [
            'plugin' => PluginFeedback::PLUGIN,
            'plugin_version' => $version($plugin),
            'pro_version' => $version($pro),
            'matomo_version' => $version($matomo),
            'php_version' => $version($php),
            'browser' => PluginFeedback::browser($userAgent) ?: null,
            'language' => $language ?: null,
        ];
    }

    /** along() of this request: the form shows it, and sendReport() sends it. */
    public static function here(): array
    {
        $plugins = PluginManager::getInstance();
        $version = static fn(string $name): string => (string) $plugins->getLoadedPlugin($name)->getVersion();

        return self::along(
            $version(PluginFeedback::PLUGIN),
            $plugins->isPluginActivated(self::PRO) && $plugins->isPluginLoaded(self::PRO) ? $version(self::PRO) : null,
            Version::VERSION,
            Piwik::hasUserSuperUserAccess() ? PHP_VERSION : null,
            (string) ($_SERVER['HTTP_USER_AGENT'] ?? ''),
            ConnectorInstaller::pageLanguage()
        );
    }

    /**
     * @param array<string, ?string> $along see along()
     * @return array<string, ?string> the request body
     * @throws \InvalidArgumentException naming the parameter and what it allows
     */
    public static function payload(array $along, string $topic, string $message, string $email, string $place, string $detail): array
    {
        [$topic, $email, $place] = [trim($topic), trim($email), trim($place)];
        $message = self::clean($message);
        $detail = (string) preg_replace('/\s+/u', ' ', self::clean($detail));
        if (!in_array($topic, self::TOPICS, true)) {
            throw new \InvalidArgumentException('topic: must be text, region, service, numbers, fault or other');
        }
        if (mb_strlen($message) < self::LEAST || mb_strlen($message) > self::MOST) {
            throw new \InvalidArgumentException('message: must have ' . self::LEAST . ' to ' . self::MOST . ' characters');
        }
        if ($email !== '' && !self::isAddress($email)) {
            throw new \InvalidArgumentException('email: must be an e-mail address or empty');
        }
        if ($place !== '' && !in_array($place, self::PLACES, true) && !preg_match(self::REPORT_PLACE, $place)) {
            throw new \InvalidArgumentException('place: must be ' . implode(', ', self::PLACES) . ', report_ with the name of a report, or empty');
        }
        if (mb_strlen($detail) > self::DETAIL) {
            throw new \InvalidArgumentException('detail: must have at most ' . self::DETAIL . ' characters');
        }

        return $along + [
            'topic' => $topic,
            'place' => $place ?: null,
            'detail' => $detail !== '' ? $detail : null,
            'message' => $message,
            'email' => $email ?: null,
        ];
    }

    /** The section of the store's privacy policy about these reports. */
    public static function privacyUrl(string $language): string
    {
        return PluginFeedback::DEFAULT_STORE . '/' . ($language === 'de' ? 'de' : 'en') . '/privacy#reports';
    }

    /**
     * Counts a report against the limit of this Matomo.
     *
     * @param string|null $stored value of SERVER_OPTION ("hour:count")
     * @return string|null the new value to store, null when the limit of this hour is reached
     */
    public static function count(?string $stored, int $now): ?string
    {
        $hour = intdiv($now, 3600);
        [$was, $count] = array_map('intval', explode(':', (string) $stored) + [0, 0]);
        $count = $was === $hour ? $count : 0;

        return $count < self::HOURLY ? $hour . ':' . ($count + 1) : null;
    }

    /** An address an e-mail can be sent to: umlauts only in the domain, no quotes, no number instead of a domain. */
    private static function isAddress(string $email): bool
    {
        [$name, $domain] = array_pad(explode('@', $email, 2), 2, '');
        $ascii = $name . '@' . preg_replace('/(?![\x00-\x7F])[\p{L}\p{M}\p{N}]/u', 'x', $domain); // letters of all scripts are allowed there

        return strlen($email) <= self::EMAIL && !preg_match('/["\[\]]/', $email) && filter_var($ascii, FILTER_VALIDATE_EMAIL) !== false;
    }

    /**
     * Sends a report within the limits. Only a report that has arrived counts against them, so after a failure the person may try again at once. The option of a user keeps the time of the last
     * report and how many there were in its hour ("time:count").
     *
     * @param array<string, ?string> $payload see payload()
     * @return string empty when it has arrived, else why not: "off", "wait" (less than PAUSE after the last one of this user), "full", "email" (the store refuses the address) or "failed"
     */
    public function deliver(string $login, array $payload, int $now): string
    {
        if (!PluginFeedback::isSwitchedOn() || !$this->sender->isEnabled()) {
            return 'off';
        }
        $key = PluginFeedback::throttleOption($login, self::TIMES);
        $before = (string) Option::get($key);
        [$last, $own] = array_map('intval', explode(':', $before) + [0, 0]);
        if ($now - $last < self::PAUSE) {
            return 'wait';
        }
        $own = intdiv($last, 3600) === intdiv($now, 3600) ? $own : 0;
        $count = self::count((string) Option::get(self::SERVER_OPTION), $now);
        if ($count === null || $own >= self::HOURLY_PER_USER) {
            return 'full';
        }
        Option::set($key, $now . ':' . ($own + 1)); // before it goes out: a second click at the same time waits
        $reason = $this->send($payload);
        if ($reason === '') {
            Option::set(self::SERVER_OPTION, $count);
        } elseif ($before !== '') {
            Option::set($key, $before);
        } else {
            Option::delete($key);
        }

        return $reason;
    }

    /**
     * @param array<string, ?string> $payload see payload()
     * @return string empty when it has arrived, else why not: "off", "full" (the store takes no more for now) or "failed"
     */
    public function send(array $payload): string
    {
        if (!$this->sender->isEnabled()) {
            return 'off';
        }
        $status = $this->sender->post(PluginFeedback::storeUrl() . self::PATH, $payload, self::TIMEOUT);

        // only the answer of the contract: a page of a proxy comes with 200
        return match (true) {
            $status === 202 => '',
            $status === 429 => 'full',
            // everything else has been checked here by the same rules
            $status === 422 && ($payload['email'] ?? null) !== null => 'email',
            default => 'failed',
        };
    }

    /** Lines and tabs stay; other control characters, characters that turn the direction of the text and broken bytes do not. */
    private static function clean(string $text): string
    {
        $text = str_replace(["\r\n", "\r"], "\n", mb_scrub($text, 'UTF-8'));

        return trim((string) preg_replace('/[^\P{Cc}\n\t]|[\x{202A}-\x{202E}\x{2066}-\x{2069}]/u', '', $text));
    }
}

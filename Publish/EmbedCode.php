<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Publish;

use Piwik\Plugins\FeinwerkConsentControl\Configuration\ConfigValidator;

/** What goes into the head of the website. */
final class EmbedCode
{
    /** Goes up when the websites need a new lock.js: then the editor asks for the code on them to be replaced. */
    private const LOCK = 1;
    private const LOCKS = ['cookieless' => 'requireCookieConsent', 'consent' => 'requireConsent'];

    /** The function that locks every Matomo tracker of a page: lockMatomo(window, 'requireConsent'). It needs nothing else. */
    public static function matomoLock(): string
    {
        $lock = trim((string) @file_get_contents(dirname(__DIR__) . '/javascripts/dist/lock.js'));
        if ($lock === '') {
            throw new \RuntimeException('javascripts/dist/lock.js of the plugin is missing or cannot be read');
        }

        return $lock;
    }
    /**
     * What has to be locked before the banner has loaded.
     *
     * @return array{google: ?array, matomo: ?string} the default for Google's consent mode, the call for the Matomo tracker
     */
    public static function locks(array $config): array
    {
        $google = null;
        if ($config['google']['enabled']) {
            $mapped = array_keys($config['google']['map']);
            sort($mapped); // the order of the settings must not look like a change
            $types = array_unique(array_merge(array_slice(ConfigValidator::GOOGLE_TYPES, 0, 4), $mapped));
            $google = array_fill_keys($types, 'denied') + ['wait_for_update' => $config['google']['waitForUpdate']];
        }

        return ['google' => $google, 'matomo' => self::LOCKS[$config['matomo']['mode']] ?? null];
    }

    /**
     * Names what the code on a website holds: the locks, and the address of Matomo it loads the banner from. With another mark it has to be replaced there.
     * It stands behind # in the code, for everybody the same. The banner reports it with a decision, so Matomo can tell whether a page still has older code.
     */
    public static function mark(string $matomoUrl, array $config): string
    {
        return substr(md5((string) json_encode([self::LOCK, $matomoUrl, self::locks($config)])), 0, 8);
    }

    /**
     * The recommended block: the locks for Google and Matomo work at once, also when the file of the banner never arrives.
     *
     * @param string $url the file of the banner
     * @param string $matomoUrl the address of Matomo in it
     */
    public static function inline(string $url, string $matomoUrl, array $config): string
    {
        $lines = [];
        $locks = self::locks($config);
        if ($locks['google'] !== null) {
            $lines[] = 'window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}';
            $lines[] = "gtag('consent','default'," . json_encode($locks['google']) . ');';
        }
        if ($locks['matomo'] !== null) {
            $lines[] = '(' . self::matomoLock() . ")(window,'{$locks['matomo']}');";
        }
        $lines[] = '(function(d){var s=d.createElement(\'script\');s.async=true;s.src=' . json_encode($url . '#' . self::mark($matomoUrl, $config), JSON_HEX_TAG | JSON_UNESCAPED_SLASHES) . ';d.head.appendChild(s);})(document);';

        return "<!-- Consent banner: before all other scripts -->\n<script>\n" . implode("\n", $lines) . "\n</script>";
    }

    /** One line without inline script, for websites with a strict Content Security Policy. */
    public static function script(string $url): string
    {
        return '<script src="' . htmlspecialchars($url, ENT_QUOTES, 'UTF-8') . '"></script>';
    }
}

<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Check;

/** The texts of the check on the website. Read from the file: a tracking request has no translations of plugins. */
final class CheckTexts
{
    private const PREFIX = 'Check_';

    /** @return array<string, string> without the prefix; in English where a language has no file, or a file lacks a text */
    public static function in(string $language): array
    {
        $result = [];
        foreach (array_unique(['en', $language]) as $code) {
            $file = preg_match('/^[a-z]{2,3}$/D', $code) ? (string) @file_get_contents(dirname(__DIR__) . "/lang/$code.json") : '';
            foreach ((json_decode($file, true) ?: [])['FeinwerkConsentControl'] ?? [] as $key => $text) {
                if (strpos($key, self::PREFIX) === 0) {
                    $result[substr($key, strlen(self::PREFIX))] = $text;
                }
            }
        }

        return $result;
    }
}

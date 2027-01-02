<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Check;

use Piwik\Config;

/**
 * The sign with which the owner of a website opens it for a check. It counts for one banner and one hour, and nothing about it is stored: Matomo signs it and knows its own signature.
 * It stands behind # in the address of the website and in the name of the tab. Letters, digits, "-" and "_" only: many pages hand what stands behind # to jQuery, which stops at anything else.
 */
final class Mark
{
    public const PREFIX = 'fw-check-';
    public const SECONDS = 3600;

    /**
     * @param string $openedFrom origin of the page of Matomo that gets the results, already checked; empty: none
     * @return string with the prefix. Only letters, digits, "-" and "_": many websites hand what stands behind # to code that breaks at other characters
     */
    public static function issue(int $idSite, int $idBanner, string $language, string $openedFrom, int $now): string
    {
        $data = implode('_', [$idSite, $idBanner, preg_match('/^[a-z]{2,3}/', $language, $m) ? $m[0] : 'en', $now + self::SECONDS, bin2hex($openedFrom)]);

        return self::PREFIX . $data . '_' . self::sign($data);
    }

    /**
     * @param mixed $mark without the prefix
     * @return array{idSite: int, idBanner: int, language: string, openedFrom: string, seconds: int}|null seconds: how long it still counts; null: not from this Matomo, or too old
     */
    public static function read($mark, int $now): ?array
    {
        if (!is_string($mark) || !preg_match('/^((\d{1,10})_(\d{1,10})_([a-z]{2,3})_(\d{1,12})_((?:[0-9a-f]{2}){0,255}))_([0-9a-f]{40})$/D', $mark, $m)) {
            return null;
        }
        if (!hash_equals(self::sign($m[1]), $m[7]) || (int) $m[5] < $now) {
            return null;
        }

        return ['idSite' => (int) $m[2], 'idBanner' => (int) $m[3], 'language' => $m[4], 'openedFrom' => (string) hex2bin($m[6]), 'seconds' => (int) $m[5] - $now];
    }

    private static function sign(string $data): string
    {
        $salt = (string) (Config::getInstance()->General['salt'] ?? '');
        if ($salt === '') {
            throw new \RuntimeException('Matomo has no salt in its configuration'); // anybody could sign then
        }

        return substr(hash_hmac('sha256', 'FeinwerkConsentControl.check ' . $data, $salt), 0, 40);
    }
}

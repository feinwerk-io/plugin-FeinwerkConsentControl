<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Proof;

/**
 * A decision of a visitor as the banner reports it. The endpoint is open to everybody, so only what fits a known banner and one of
 * its published versions gets through, and nothing in it is taken over that could be derived.
 */
final class Decision
{
    /** 80 services with the longest ids need 2.9 kB */
    private const MAX_BYTES = 4096;
    public const SOURCES = ['banner', 'settings', 'placeholder', 'api'];

    /** @param string[] $services */
    private function __construct(
        public readonly int $idBanner,
        public readonly int $version,
        public readonly string $kind,
        public readonly array $services,
        public readonly string $language,
        public readonly string $source,
        public readonly string $id,
        /** the page still has code from before the locks have changed */
        public readonly bool $isOldCode,
        /** a refusal of a visitor who had allowed something before */
        public readonly bool $isWithdrawal
    ) {
    }

    /**
     * Whether a request names a version that is newer than all of its banner in $banners: then $banners can be out of date.
     *
     * @param mixed $raw as in fromRequest()
     */
    public static function isNewer($raw, array $banners): bool
    {
        $in = is_string($raw) && strlen($raw) <= self::MAX_BYTES ? json_decode($raw, true, 4) : null;
        if (!is_array($in) || !is_string($in['b'] ?? null) || !is_int($in['v'] ?? null)) {
            return false;
        }

        return $in['v'] > max([0, ...array_keys($banners[$in['b']]['versions'] ?? [])]);
    }

    /**
     * @param mixed $raw the request parameter
     * @param array<string, array{idbanner: int, proof: string, mark: ?string, versions: array<int, string[]>}> $banners of this website by public id;
     *        mark: of the code for the website as it is now, null: unknown; versions: the optional services of each published version
     */
    public static function fromRequest($raw, array $banners): ?self
    {
        if (!is_string($raw) || strlen($raw) > self::MAX_BYTES) {
            return null;
        }
        $in = json_decode($raw, true, 4);
        if (!is_array($in) || !is_string($in['b'] ?? null) || !is_int($in['v'] ?? null) || !is_array($in['g'] ?? null) || !is_string($in['l'] ?? null)) {
            return null;
        }
        $banner = $banners[$in['b']] ?? null;
        $optional = $banner['versions'][$in['v']] ?? null;
        $id = $in['i'] ?? '';
        if ($optional === null || $banner['proof'] === 'off' || !in_array($in['s'] ?? null, self::SOURCES, true)
            || !preg_match('/^[a-z]{2,3}(-[a-z0-9]{2,8})?$/D', $in['l']) || !is_string($id) || !preg_match('/^([A-Za-z0-9_-]{22})?$/D', $id)
        ) {
            return null;
        }
        $services = $in['g'];
        foreach ($services as $service) {
            if (!is_string($service) || !in_array($service, $optional, true)) {
                return null;
            }
        }
        if (count(array_unique($services)) !== count($services)) {
            return null;
        }
        $mark = $in['c'] ?? null;
        $isOldCode = isset($banner['mark']) && is_string($mark) && preg_match('/^[a-z0-9]{8}$/D', $mark) && $mark !== $banner['mark'];
        $kind = $services === [] ? 'r' : (count($services) === count($optional) ? 'a' : 's');

        // a refusal never gets an id, whatever the request says
        return new self($banner['idbanner'], $in['v'], $kind, array_values(array_intersect($optional, $services)), $in['l'], $in['s'], $kind === 'r' || $banner['proof'] !== 'id' ? '' : $id, $isOldCode, $kind === 'r' && ($in['w'] ?? null) === 1);
    }
}

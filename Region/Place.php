<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Region;

use Piwik\Common;
use Piwik\IP;
use Piwik\Plugins\GeoIp2\LocationProvider\GeoIp2\Php as GeoIp2Php;
use Piwik\Plugins\UserCountry\LocationProvider;

/** Where a visitor is, from the location database that Matomo is set up to use. Nothing of it is stored. */
class Place
{
    /** Matomo guesses the country from the language of the browser: no ground for a legal rule */
    private const GUESSING = 'default';

    /** A module of the web server looks up the address of each request */
    private const WEB_SERVER = 'geoip2server';

    /** @return array{0: string, 1: string}|null country and part of it (ISO 3166: "US", "CA"; empty: not known), null: unknown */
    public function ofVisitor(): ?array
    {
        $provider = self::provider(Common::getCurrentLocationProviderId());
        $location = $provider === null ? null : $provider->getLocation(['ip' => IP::getIpFromHeader(), 'disable_fallbacks' => true]);
        $country = strtoupper((string) ($location[LocationProvider::COUNTRY_CODE_KEY] ?? ''));

        return preg_match('/^[A-Z]{2}$/D', $country) ? [$country, strtoupper((string) ($location[LocationProvider::REGION_CODE_KEY] ?? ''))] : null;
    }

    /** Then the request of an admin, for example from the internal network, does not show whether the places of visitors are known. */
    public static function isToldWithEachRequest(): bool
    {
        return LocationProvider::getCurrentProviderId() === self::WEB_SERVER;
    }

    /** What Matomo can tell about a visitor: '' (nothing), 'country' or 'region' (also the state). */
    public function precision(): string
    {
        $provider = self::provider(LocationProvider::getCurrentProviderId());
        if ($provider === null || $provider->isWorking() !== true) {
            return '';
        }
        $known = $provider->getSupportedLocationInfo();
        // some databases have only the name of the state, and this provider finds the code for it
        $isRegionKnown = !empty($known[LocationProvider::REGION_CODE_KEY]) || ($provider instanceof GeoIp2Php && !empty($known[LocationProvider::REGION_NAME_KEY]));

        return empty($known[LocationProvider::COUNTRY_CODE_KEY]) ? '' : ($isRegionKnown ? 'region' : 'country');
    }

    /** @param string|false $id */
    private static function provider($id): ?LocationProvider
    {
        return $id === self::GUESSING ? null : LocationProvider::getProviderById($id);
    }
}

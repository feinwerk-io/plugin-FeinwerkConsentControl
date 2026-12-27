<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Region;

/**
 * The exceptions from the rule a banner has for everybody, and the places where they count. A state whose law starts on a later day joins by itself.
 */
final class Rules
{
    /** the signal "Global Privacy Control" counts as a refusal */
    public const US_GPC = 'us-gpc';
    /** Matomo may measure without consent, under the conditions of the French authority CNIL */
    public const FR_CNIL = 'fr-cnil';
    public const ALL = [self::US_GPC, self::FR_CNIL];

    /**
     * @return array<string, array{unknown: string[], checked: string, places: list<array{code: string, from: string, law: string, source: string}>}> by rule. unknown: countries where the rule
     *         also counts when the part of the country is not known; code: ISO 3166 of a country ("FR") or a part of it ("US-CA"); from: first day, empty: always;
     *         checked: when this list was compared with the laws
     */
    public static function all(): array
    {
        return json_decode((string) file_get_contents(dirname(__DIR__) . '/Presets/regions.json'), true, 8, JSON_THROW_ON_ERROR);
    }

    /**
     * @param string $country ISO 3166, two capital letters
     * @param string $region the part of the country ("CA"), empty: not known
     * @param string $day YYYY-MM-DD
     * @return string[] the rules that count there on that day
     */
    public static function at(string $country, string $region, string $day): array
    {
        $found = [];
        foreach (self::all() as $rule => $about) {
            $places = array_column(array_filter($about['places'], static fn(array $place): bool => $place['from'] <= $day), 'code');
            if (in_array($country, $places, true) || ($region === '' ? in_array($country, $about['unknown'], true) : in_array("$country-$region", $places, true))) {
                $found[] = $rule;
            }
        }

        return $found;
    }
}

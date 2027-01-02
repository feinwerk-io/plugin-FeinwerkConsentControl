<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Presets;

use Piwik\Plugins\FeinwerkConsentControl\Region\Rules;

/**
 * The texts and services a new banner starts with. A banner gets a copy: later changes here never change the texts of a customer.
 */
final class Templates
{
    public const LANGUAGES = ['de', 'en', 'fr', 'es', 'it'];
    /** services of these categories stand nowhere on the page, so no placeholder asks about them; a check for robots has none either */
    private const NOWHERE_ON_THE_PAGE = ['statistics', 'marketing'];
    private const WITHOUT_PLACEHOLDER = 'google-recaptcha';

    /** @return array{version: int, texts: array<string, string>, categories: array<string, array{title: string, description: string}>} English for a language without a template */
    public static function texts(string $language): array
    {
        $own = substr($language, 0, 2);

        return self::read('texts/' . (in_array($own, self::LANGUAGES, true) ? $own : 'en') . '.json');
    }

    /** @return list<array> */
    public static function services(): array
    {
        return self::read('services.json');
    }

    /**
     * By which addresses a page shows that it has a service, and banners of other providers. An address is a host (with all below it) and, where that is not enough, the beginning of a path
     * ("*": any one part of it) and the beginning of a parameter: "www.example.com/a/*\/b.js?id=G-".
     *
     * @return array{services: array<string, string[]>, consentTools: list<array{name: string, addresses: string[]}>} services: by the id of the template
     */
    public static function addresses(): array
    {
        return self::read('addresses.json');
    }

    /** The category a service from this template ("youtube:1") belongs to, empty for an own service. */
    public static function categoryOf(string $template): string
    {
        static $categories = null;
        $categories ??= array_column(self::services(), 'category', 'id');

        return $categories[explode(':', $template)[0]] ?? '';
    }

    /** Whether visitors know this service as Matomo. */
    public static function isMatomo(array $service): bool
    {
        return $service['id'] === 'matomo' || strpos($service['template'], 'matomo:') === 0;
    }

    /** Whether a placeholder asks about a service where it stands on the page; null for an own service, which may be a frame or a script. */
    public static function hasPlaceholder(array $service): ?bool
    {
        $category = self::categoryOf($service['template']);
        if (in_array($category ?: $service['category'], self::NOWHERE_ON_THE_PAGE, true) || strpos($service['template'], self::WITHOUT_PLACEHOLDER . ':') === 0) {
            return false;
        }

        if ($category !== '') {
            return true;
        }

        return $service['scripts'] === [] ? null : false; // the banner loads these itself, there is no frame
    }

    /** Whether the template itself names no cookies, because nothing of this service stays with the website. */
    public static function storesNothing(string $template): bool
    {
        static $empty = null;
        $empty ??= array_column(array_filter(self::services(), static fn(array $s): bool => $s['storage'] === []), 'id');

        return in_array(explode(':', $template)[0], $empty, true);
    }

    /**
     * A service as it goes into a configuration.
     *
     * @param string[] $languages
     */
    public static function service(array $template, array $languages): array
    {
        $texts = [];
        foreach ($languages as $language) {
            $texts[$language] = $template['texts'][substr($language, 0, 2)] ?? $template['texts']['en'];
        }

        return ['id' => $template['id'], 'category' => $template['category'], 'template' => $template['id'] . ':' . $template['version'], 'provider' => $template['provider'], 'address' => $template['address'], 'countries' => $template['countries'],
            'privacyUrl' => $template['privacyUrl'], 'profiles' => $template['profiles'], 'priority' => 100, 'dependsOn' => [], 'reloadOnRevoke' => false, 'texts' => $texts, 'storage' => $template['storage'], 'scripts' => [], 'code' => []];
    }

    /**
     * The configuration of a new banner: Matomo, its category and the necessary one. The other categories of the text templates come with the first service that
     * needs them, so visitors are never asked about something the website does not have. Nothing is measured before the consent.
     *
     * @param string[] $languages the first one is the default
     * @param array{privacyUrl?: string, imprintUrl?: string} $links for every language
     */
    public static function banner(array $languages, string $operator = '', array $links = []): array
    {
        $texts = [];
        $categories = [];
        foreach (['necessary', 'statistics'] as $id) {
            $categories[$id] = ['id' => $id, 'required' => $id === 'necessary', 'texts' => [], 'code' => []];
        }
        foreach ($languages as $language) {
            $template = self::texts($language);
            $texts[$language] = array_filter($links) + $template['texts'];
            foreach ($categories as $id => $category) {
                $categories[$id]['texts'][$language] = $template['categories'][$id];
            }
        }
        $matomo = array_values(array_filter(self::services(), static fn(array $s): bool => $s['id'] === 'matomo'))[0];
        $matomo['provider'] = $matomo['provider'] ?: $operator; // this Matomo is the operator's own

        return [
            'schema' => 1,
            'defaultLanguage' => $languages[0],
            'operator' => $operator,
            // everybody is asked; where a law makes the signal of the browser binding, it counts as a refusal
            'behaviour' => ['gpc' => 'ask'],
            'regions' => [Rules::US_GPC],
            // Italy's authority describes a banner that closes with an X, and closing means refusing
            'design' => ['closeButton' => strncmp($languages[0], 'it', 2) === 0],
            'google' => ['map' => ['analytics_storage' => 'statistics']],
            'matomo' => ['mode' => 'consent', 'service' => 'matomo'],
            'texts' => $texts,
            'categories' => array_values($categories),
            'services' => [self::service($matomo, $languages)],
        ];
    }

    private static function read(string $file): array
    {
        return json_decode((string) file_get_contents(__DIR__ . '/' . $file), true, 32, JSON_THROW_ON_ERROR);
    }
}

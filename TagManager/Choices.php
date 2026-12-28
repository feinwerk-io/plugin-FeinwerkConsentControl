<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\TagManager;

use Piwik\Cache;
use Piwik\Container\StaticContainer;
use Piwik\Piwik;
use Piwik\Plugins\FeinwerkConsentControl\Configuration\Compiler;
use Piwik\Plugins\FeinwerkConsentControl\Configuration\ConfigValidator;
use Piwik\Plugins\FeinwerkConsentControl\Store\BannerStore;
use Piwik\Request;
use Piwik\Settings\FieldConfig;
use Piwik\Validators\NotEmpty;

/** The fields of our templates in Matomo Tag Manager. */
final class Choices
{
    /** Tags, triggers and variables of this plugin stand together under its name, which is the same in each language. */
    public const CATEGORY = 'Feinwerk Consent Control';

    public static function banner(FieldConfig $field): void
    {
        $field->title = Piwik::translate('FeinwerkConsentControl_TagBanner');
        $field->description = Piwik::translate('FeinwerkConsentControl_TagBannerHelp');
        $values = [];
        foreach (self::ofWebsite() as $id => $banner) {
            $values[$id] = $banner['live'] ? $banner['name'] : Piwik::translate('FeinwerkConsentControl_TagNotPublished', $banner['name']);
        }
        self::select($field, $values, '/^[a-z0-9]{12}$/D');
    }

    public static function target(FieldConfig $field): void
    {
        $field->title = Piwik::translate('FeinwerkConsentControl_TagTarget');
        $field->description = Piwik::translate('FeinwerkConsentControl_TagTargetHelp');
        $categories = $services = [];
        foreach (self::ofWebsite() as $banner) {
            $config = $banner['config'];
            $language = $config['defaultLanguage'];
            foreach ($config['categories'] as $category) {
                if (!$category['required']) {
                    $categories[$category['id']] = Piwik::translate('FeinwerkConsentControl_TagTargetCategory', $category['texts'][$language]['title'] ?: $category['id']);
                }
            }
            foreach (Compiler::optionalServices($config) as $service) {
                $services[$service['id']] = Piwik::translate('FeinwerkConsentControl_TagTargetService', $service['texts'][$language]['name'] ?: $service['id']);
            }
        }
        self::select($field, $categories + $services, '/^[a-z][a-z0-9_-]{0,31}$/D');
    }

    /** A container can come from another website by copy or import, so a value that is not in the list is no error. Without a match nothing is allowed. */
    private static function select(FieldConfig $field, array $values, string $pattern): void
    {
        $field->uiControl = FieldConfig::UI_CONTROL_SINGLE_SELECT;
        $field->availableValues = $values ?: ['' => Piwik::translate('FeinwerkConsentControl_TagNoBanner')];
        $field->validators[] = new NotEmpty();
        $field->validate = static function ($value) use ($pattern): void {
            if (!is_string($value) || !preg_match($pattern, $value)) {
                throw new \Exception(Piwik::translate('FeinwerkConsentControl_ErrorTarget'));
            }
        };
    }

    /**
     * For whoever may change containers. Admins of the website also see drafts, others only what is published. Matomo builds the fields for every
     * tag and trigger it reads, so the banners are read once per request.
     *
     * @return array<string, array{name: string, live: bool, config: array}> by public id
     */
    private static function ofWebsite(): array
    {
        try {
            $idSite = Request::fromRequest()->getIntegerParameter('idSite', 0);
            if ($idSite <= 0 || !Piwik::isUserHasWriteAccess($idSite)) {
                return [];
            }
            $isAdmin = Piwik::isUserHasAdminAccess($idSite);
            $cache = Cache::getTransientCache();
            $known = $cache->fetch(BannerStore::MEMORY) ?: [];
            if (!isset($known[$idSite][$isAdmin])) {
                $known[$idSite][$isAdmin] = self::read($idSite, $isAdmin);
                $cache->save(BannerStore::MEMORY, $known);
            }

            return $known[$idSite][$isAdmin];
        } catch (\Throwable $e) {
            return [];
        }
    }

    private static function read(int $idSite, bool $isAdmin): array
    {
        $result = [];
        foreach (StaticContainer::get(BannerStore::class)->forSite($idSite) as $banner) {
            $live = $banner['liveVersion'] > 0;
            $config = $isAdmin ? $banner['draft'] ?? $banner['newest']['config'] ?? null : ($live ? $banner['newest']['config'] : null);
            if ($config !== null) {
                $result[$banner['publicId']] = ['name' => $banner['name'], 'live' => $live, 'config' => ConfigValidator::normalize($config)];
            }
        }

        return $result;
    }
}

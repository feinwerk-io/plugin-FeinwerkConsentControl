<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Check;

use Piwik\Plugins\FeinwerkConsentControl\Presets\Templates;
use Piwik\Plugins\FeinwerkConsentControl\Publish\EmbedCode;
use Piwik\Plugins\FeinwerkConsentControl\Region\Rules;

/** What the check on the website compares a page with. All of it is in the file of the banner or in the templates, so none of it is secret. */
final class Comparison
{
    /**
     * @param array $banner with publicId and matomoUrl
     * @param array $config the live version, from ConfigValidator::normalize()
     * @return array{banner: string, version: int, code: string, matomo: string, services: list<array>, known: list<array>, tools: list<array>} code: what the code on the website names itself when it is the
     *         current one; matomo: the service that stands for Matomo; services: those of the banner; known: templates the banner does not have; tools: banners of other providers
     */
    public static function of(array $banner, int $version, array $config, string $language): array
    {
        $addresses = Templates::addresses();
        $required = array_column($config['categories'], 'required', 'id');
        $services = [];
        $used = [];
        foreach ($config['services'] as $service) {
            $templates = self::templatesOf($service);
            array_push($used, ...$templates);
            $services[] = [
                'id' => $service['id'],
                'category' => $service['category'],
                'name' => self::name($service['texts'], $language, $config['defaultLanguage'], $service['id']),
                'optional' => empty($required[$service['category']]),
                // where Matomo may measure without consent at the place of the visitor, its cookies say nothing
                'exempt' => $service['id'] === $config['matomo']['service'] && in_array(Rules::FR_CNIL, $config['regions'], true),
                'addresses' => array_values(array_unique(array_merge(array_filter(array_map([self::class, 'address'], $service['scripts'])), ...array_map(static fn(string $id): array => $addresses['services'][$id] ?? [], $templates)))),
                'storage' => self::storage($service['storage']),
            ];
        }
        $known = [];
        foreach (Templates::services() as $template) {
            if (!in_array($template['id'], $used, true) && isset($addresses['services'][$template['id']])) {
                $known[] = ['id' => $template['id'], 'name' => self::name($template['texts'], $language, 'en', $template['id']), 'addresses' => $addresses['services'][$template['id']], 'storage' => self::storage($template['storage'])];
            }
        }

        return ['banner' => $banner['publicId'], 'version' => $version, 'code' => EmbedCode::mark($banner['matomoUrl'], $config), 'matomo' => $config['matomo']['mode'] === 'off' ? '' : $config['matomo']['service'],
            'services' => $services, 'known' => $known, 'tools' => $addresses['consentTools']];
    }

    /**
     * An own service can stand for templates as well: it has the name, or one of the cookies. "Google Analytics, Google Ads" stands for both.
     *
     * @return list<string>
     */
    private static function templatesOf(array $service): array
    {
        if ($service['template'] !== '') {
            return [explode(':', $service['template'])[0]];
        }
        $result = [];
        $names = implode("\n", array_column($service['texts'], 'name'));
        $stored = array_column(array_filter($service['storage'], static fn(array $s): bool => $s['domain'] === ''), 'name');
        foreach (Templates::services() as $template) {
            $own = array_column(array_filter($template['storage'], static fn(array $s): bool => $s['domain'] === ''), 'name');
            if (stripos($names, $template['texts']['en']['name']) !== false || array_intersect($stored, $own) !== []) {
                $result[] = $template['id'];
            }
        }

        return $result;
    }

    private static function name(array $texts, string $language, string $default, string $id): string
    {
        return (string) (($texts[$language] ?? $texts[$default] ?? [])['name'] ?? '') ?: $id;
    }

    /** What the check needs to recognise a name. */
    private static function storage(array $entries): array
    {
        return array_map(static fn(array $entry): array => array_intersect_key($entry, ['type' => 1, 'match' => 1, 'name' => 1, 'domain' => 1]), array_values($entries));
    }

    /** A script the banner loads itself, as an address to compare with. Of its query, which can change, only the id: gtag/js of Google Analytics and of Google Ads differ in nothing else. */
    private static function address(string $url): string
    {
        $parts = parse_url($url);
        if (empty($parts['host'])) {
            return '';
        }
        parse_str($parts['query'] ?? '', $query);
        $id = is_string($query['id'] ?? null) && preg_match('/^[\w.-]+$/D', $query['id']) ? '?id=' . $query['id'] : '';

        return strtolower($parts['host']) . rtrim($parts['path'] ?? '', '/') . $id;
    }
}

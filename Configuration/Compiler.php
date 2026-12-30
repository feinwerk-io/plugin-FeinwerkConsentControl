<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Configuration;

use Piwik\Plugins\FeinwerkConsentControl\Region\Rules;

/**
 * Turns a checked configuration into the one the banner script gets: only what it needs, texts as trees, and the sentences
 * that depend on the services (number of recipients, countries, profiles) filled in.
 */
final class Compiler
{
    /** The format of the result. The banner script starts nothing when it does not know the format. */
    public const FORMAT = 1;
    /** as many names as Conversions API takes from one page */
    private const CONVERSIONS = 20;

    private const AND = ['de' => 'und', 'en' => 'and', 'fr' => 'et', 'es' => 'y', 'it' => 'e'];

    /**
     * @param array $config from ConfigValidator::normalize()
     * @param array{id: string, version: int, askRevision: int, idSite: int, endpoint: string, codeUrl: string, hybrid: bool, visits?: bool, conversions?: array<string, string>|null} $meta hybrid: Matomo wants to hear who has
     *        agreed, because it measures them without the limits of the CNIL; visits: another plugin wants the choice at each visit; conversions: names in Feinwerk Conversions API by service, null when nobody wants them
     * @param bool $codeAllowed false: own code and script addresses are left out, and the services that have some stay off
     */
    public static function compile(array $config, array $meta, bool $codeAllowed): array
    {
        $behaviour = $config['behaviour'];
        $targets = self::codeTargets($config, $codeAllowed);

        return [
            'format' => self::FORMAT,
            'id' => $meta['id'],
            'version' => $meta['version'],
            'askRevision' => $meta['askRevision'],
            'idSite' => $meta['idSite'],
            'endpoint' => $meta['endpoint'],
            'storage' => ['type' => $behaviour['storage'], 'domain' => $behaviour['cookieDomain']],
            'acceptDays' => $behaviour['acceptDays'],
            'rejectDays' => $behaviour['rejectDays'],
            'gpc' => $behaviour['gpc'],
            'regions' => self::regions($config),
            'callbackTimeout' => $behaviour['callbackTimeout'],
            'codeTargets' => $targets,
            'codeUrl' => $targets !== [] && $codeAllowed ? $meta['codeUrl'] : '',
            'proof' => $config['proof']['mode'] === 'off' ? '' : $config['proof']['mode'],
            'google' => $config['google']['enabled'] ? [
                'map' => $config['google']['map'] + array_fill_keys(array_slice(ConfigValidator::GOOGLE_TYPES, 0, 4), ''),
                'waitForUpdate' => $config['google']['waitForUpdate'],
                'adsDataRedaction' => $config['google']['adsDataRedaction'],
                'urlPassthrough' => $config['google']['urlPassthrough'],
            ] : null,
            'microsoft' => self::microsoft($config),
            'matomo' => $config['matomo']['mode'] === 'off' ? null : $config['matomo'] + ['hybrid' => $meta['hybrid']],
            'categories' => array_map(static fn(array $c): array => ['id' => $c['id'], 'required' => $c['required']], array_values($config['categories'])),
            'services' => array_map(static fn(array $s): array => [
                'id' => $s['id'],
                'category' => $s['category'],
                'priority' => $s['priority'],
                'dependsOn' => $s['dependsOn'],
                'reload' => $s['reloadOnRevoke'],
                'storage' => $s['storage'],
                'scripts' => $codeAllowed ? $s['scripts'] : [],
                'provider' => $s['provider'],
                'address' => $s['address'],
                'countries' => $s['countries'],
                'privacyUrl' => $s['privacyUrl'],
            ], array_values($config['services'])),
            'design' => $config['design'],
            'defaultLanguage' => $config['defaultLanguage'],
            'texts' => self::texts($config),
        ] + self::opening($behaviour) + (self::tellsVisits($config, $meta['visits'] ?? false) ? ['visits' => true] : []) + array_filter(['conversions' => self::conversions($config, $meta['conversions'] ?? null)]);
    }

    /** When the banner opens, unless it does so at once. */
    private static function opening(array $behaviour): array
    {
        $triggers = array_filter(['seconds' => $behaviour['openSeconds'], 'scroll' => $behaviour['openScroll'], 'interaction' => $behaviour['openInteraction']]);

        return match ($behaviour['opens']) {
            'never' => ['quiet' => true],
            'later' => $triggers === [] ? [] : ['later' => $triggers],
            default => [],
        };
    }

    /** Only a banner that controls Matomo knows whether Matomo may measure, and so may hear of the choice. */
    public static function tellsVisits(array $config, bool $isWanted): bool
    {
        return $isWanted && $config['matomo']['mode'] !== 'off';
    }

    /**
     * Only what visitors decide about. Several services with one name have to be allowed together.
     *
     * For Google, what the banner says here wins over Google Consent Mode in Conversions API. So where the banner tells Consent Mode, "google" also needs what the signals for advertising need. Then
     * it is said without a service of Google as well: Conversions API could miss a withdrawal otherwise.
     *
     * @param array<string, string>|null $names by service; the first ones count when there are too many. null: nobody wants to hear them
     * @return array<string, string[]> the services and categories that have to be allowed, by name. An empty one: never, Consent Mode always says no
     */
    public static function conversions(array $config, ?array $names): array
    {
        if ($names === null) {
            return [];
        }
        $signals = $config['google']['enabled'] ? [$config['google']['map']['ad_storage'] ?? '', $config['google']['map']['ad_user_data'] ?? ''] : [];
        $needed = $signals === [] ? [] : ['google' => []];
        $optional = array_column(self::optionalServices($config), 'id');
        foreach ($names as $id => $name) {
            if (in_array((string) $id, $optional, true) && is_string($name) && preg_match('/^[a-z][a-z0-9_]{0,31}$/D', $name) === 1) {
                $needed[$name][] = (string) $id;
            }
        }

        if ($signals !== []) {
            $needed['google'] = array_values(array_unique([...$needed['google'], ...$signals]));
        }

        return array_slice($needed, 0, self::CONVERSIONS);
    }

    /**
     * The exceptions that change something in this banner. Where the signal counts as a refusal everywhere, it needs none, and Matomo needs none
     * when the banner does not control it or asks nobody about it.
     *
     * @return string[]
     */
    public static function regions(array $config): array
    {
        $asked = $config['matomo']['mode'] !== 'off' && in_array($config['matomo']['service'], array_column(self::optionalServices($config), 'id'), true);

        return array_values(array_filter($config['regions'], static fn(string $rule): bool => $rule === Rules::US_GPC ? $config['behaviour']['gpc'] !== 'reject' : $asked));
    }

    /**
     * The services that want to hear about the consent themselves; their template tells which these are. A service that always runs is none
     * of them: Microsoft would hear of a consent that nobody has given.
     *
     * @return array{uet: string[], clarity: string[]}|null their ids
     */
    private static function microsoft(array $config): ?array
    {
        $required = array_column($config['categories'], 'required', 'id');
        $asked = array_filter($config['services'], static fn(array $s): bool => !$required[$s['category']]);
        $from = static fn(string $template): array => array_column(array_filter($asked, static fn(array $s): bool => explode(':', $s['template'])[0] === $template), 'id');
        $found = ['uet' => $from('microsoft-ads-uet'), 'clarity' => $from('microsoft-clarity')];

        return $found['uet'] === [] && $found['clarity'] === [] ? null : $found;
    }

    /** @return string[] "*", categories and services that must not start before the own code has loaded */
    private static function codeTargets(array $config, bool $codeAllowed): array
    {
        $targets = $config['code'] === [] ? [] : ['*'];
        foreach (array_merge($config['categories'], $config['services']) as $item) {
            if ($item['code'] !== [] || (!$codeAllowed && ($item['scripts'] ?? []) !== [])) {
                $targets[] = $item['id'];
            }
        }

        return $targets;
    }

    /** Whether the signal "Global Privacy Control" counts as a refusal, at least somewhere. */
    public static function isSignalFollowed(array $config): bool
    {
        return $config['behaviour']['gpc'] === 'reject' || in_array(Rules::US_GPC, self::regions($config), true);
    }

    private static function texts(array $config): array
    {
        $optional = self::optionalServices($config);
        $isExempt = in_array(Rules::FR_CNIL, self::regions($config), true);
        $isSignalFollowed = self::isSignalFollowed($config);
        $result = [];
        foreach ($config['texts'] as $language => $texts) {
            $values = self::values($config, $optional, $language);
            $notes = array_map(static fn(array $s): string => $s['texts'][$language]['intro'], $optional);
            $notes[] = array_filter($optional, static fn(array $s): bool => Eea::isLeft($s['countries'])) !== [] ? $texts['transferNote'] : '';
            $notes[] = array_filter($optional, static fn(array $s): bool => $s['profiles']) !== [] ? $texts['profilesNote'] : '';
            $notes[] = $config['design']['closeButton'] ? $texts['closeNote'] : '';
            foreach ($texts as $name => $text) {
                $texts[$name] = in_array($name, ConfigValidator::RICH, true) ? self::paragraphs($text, $values) : strtr($text, $values);
            }
            foreach (array_unique($notes) as $note) {
                $texts['intro'] = array_merge($texts['intro'], self::paragraphs($note, $values));
            }
            unset($texts['transferNote'], $texts['profilesNote'], $texts['closeNote']);
            if (!$isExempt) {
                unset($texts['exemptTitle'], $texts['exemptIntro'], $texts['exemptNote']);
            }
            if (!$isSignalFollowed) {
                unset($texts['gpcDone']);
            }
            $texts['categories'] = [];
            foreach ($config['categories'] as $category) {
                $own = $category['texts'][$language];
                $texts['categories'][$category['id']] = ['title' => $own['title'], 'description' => RichText::toTree($own['description'])];
            }
            $texts['services'] = [];
            foreach ($config['services'] as $service) {
                $own = $service['texts'][$language];
                unset($own['intro']);
                $texts['services'][$service['id']] = $own;
            }
            $result[$language] = $texts;
        }

        return $result;
    }

    /** A blank line starts a new paragraph, except inside of a tag; tags for paragraphs and lists work as well. */
    private static function paragraphs(string $html, array $values): array
    {
        $values = array_map(static fn(string $v): string => htmlspecialchars($v, ENT_QUOTES | ENT_HTML5, 'UTF-8'), $values);
        $parts = [];
        $open = false;
        // without "u" a line end would also be found inside of a letter such as "ą"
        foreach (preg_split('/\R[ \t]*\R\s*/u', trim($html)) as $part) {
            if ($open) {
                $parts[count($parts) - 1] .= "\n" . $part;
            } else {
                $parts[] = $part;
            }
            $open = RichText::isOpen(end($parts));
        }
        $result = [];
        foreach (array_filter($parts, static fn(string $p): bool => $p !== '') as $part) {
            $tree = RichText::toTree(strtr($part, $values));
            $blocks = array_filter($tree, static fn($node): bool => is_array($node) && in_array($node[0], ['p', 'ul'], true));
            $result = array_merge($result, $blocks === [] ? [['p', $tree]] : $tree);
        }

        return $result;
    }

    /** @return array<string, string> what the placeholders in the texts stand for */
    private static function values(array $config, array $optional, string $language): array
    {
        $titles = [];
        foreach ($config['categories'] as $category) {
            if (!$category['required'] && $category['texts'][$language]['title'] !== '') {
                $titles[] = $category['texts'][$language]['title'];
            }
        }
        $last = array_pop($titles);
        $and = self::AND[substr($language, 0, 2)] ?? '';
        $recipients = array_unique(array_map(static fn(array $s): string => mb_strtolower($s['provider'] !== '' ? $s['provider'] : $s['id'], 'UTF-8'), $optional));

        return [
            '{operator}' => $config['operator'],
            '{purposes}' => $titles === [] ? (string) $last : implode(', ', $titles) . ($and === '' ? ', ' : " $and ") . $last,
            '{providers}' => (string) count($recipients),
            '{days}' => (string) $config['behaviour']['acceptDays'],
        ];
    }

    /**
     * What visitors decide about, as the banner script reports it: the optional services, and optional categories without a service, which
     * scripts and tags can wait for all the same.
     *
     * @return string[] ids
     */
    public static function choices(array $config): array
    {
        $used = array_column($config['services'], 'category');
        $empty = array_filter($config['categories'], static fn(array $c): bool => !$c['required'] && !in_array($c['id'], $used, true));

        return array_merge(array_column(self::optionalServices($config), 'id'), array_column($empty, 'id'));
    }

    /** @return array[] */
    public static function optionalServices(array $config): array
    {
        $optional = array_column(array_filter($config['categories'], static fn(array $c): bool => !$c['required']), 'id');

        return array_values(array_filter($config['services'], static fn(array $s): bool => in_array($s['category'], $optional, true)));
    }
}

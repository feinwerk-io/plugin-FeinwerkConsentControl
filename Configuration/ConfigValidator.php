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
 * The shape of a banner configuration (schema 1): brings a decoded JSON value into exactly this shape, or refuses it with every
 * place that breaks a rule. Missing parts get their default, unknown ones are refused. Whether a banner is complete
 * enough to be published is ConfigReview's question, not this one's.
 */
final class ConfigValidator
{
    public const SCHEMA = 1;

    public const HOOKS = ['active', 'beforeGrant', 'afterGrant', 'beforeRevoke', 'afterRevoke'];
    public const GOOGLE_TYPES = ['ad_storage', 'ad_user_data', 'ad_personalization', 'analytics_storage', 'functionality_storage', 'personalization_storage', 'security_storage'];
    public const COLORS = ['background', 'text', 'button', 'buttonText', 'link'];

    /** name => longest length; those in RICH may carry formatting, those in LINKS are addresses */
    public const TEXTS = ['title' => 200, 'intro' => 5000, 'accept' => 80, 'reject' => 80, 'settings' => 80, 'save' => 80, 'close' => 80, 'closeReject' => 120, 'settingsTitle' => 200, 'settingsIntro' => 5000,
        'required' => 80, 'servicesLabel' => 80, 'provider' => 80, 'purpose' => 80, 'retention' => 80, 'recipients' => 80, 'country' => 80, 'transfer' => 120, 'storage' => 80, 'privacyPolicy' => 120,
        'privacyLabel' => 120, 'privacyUrl' => 1000, 'imprintLabel' => 120, 'imprintUrl' => 1000, 'reopen' => 120, 'gpcNote' => 1000, 'proofId' => 120,
        'placeholderTitle' => 200, 'placeholderText' => 1000, 'once' => 80, 'always' => 80, 'session' => 80, 'persistent' => 80, 'transferNote' => 1000, 'profilesNote' => 1000, 'closeNote' => 1000,
        'exemptTitle' => 120, 'exemptIntro' => 1000, 'exemptNote' => 2000, 'gpcDone' => 60];
    public const RICH = ['intro', 'settingsIntro', 'transferNote', 'profilesNote', 'closeNote', 'exemptIntro', 'exemptNote'];
    public const LINKS = ['privacyUrl', 'imprintUrl'];
    public const SERVICE_TEXTS = ['name' => 120, 'purpose' => 2000, 'retention' => 500, 'recipients' => 1000, 'transfer' => 1000, 'intro' => 1000];

    private const MAX_LANGUAGES = 40;
    private const MAX_CATEGORIES = 12;
    private const MAX_SERVICES = 80;
    /** the texts for the first view that the own introduction can make needless, see introCovers */
    public const NOTES = ['transferNote', 'profilesNote', 'closeNote'];
    private const MAX_STORAGE = 80;
    private const MAX_SCRIPTS = 10;
    private const MAX_CODE = 20000;
    /** browsers keep no cookie for longer */
    private const MAX_DAYS = 400;

    /** @var list<array{path: string, rule: string, allowed: string, values: string[]}> */
    private array $errors = [];

    /**
     * @param mixed $raw decoded JSON (objects as arrays)
     * @throws InvalidConfig
     */
    public static function normalize($raw): array
    {
        $self = new self();
        $config = $self->config($raw);
        if ($self->errors !== []) {
            throw new InvalidConfig($self->errors);
        }

        return $config;
    }

    private function config($raw): array
    {
        $in = $this->object('', $raw, ['schema', 'defaultLanguage', 'operator', 'behaviour', 'regions', 'design', 'google', 'matomo', 'proof', 'texts', 'introCovers', 'categories', 'services', 'code']);
        if (!is_array($raw)) {
            return [];
        }
        $this->oneOf('schema', $in['schema'] ?? null, [self::SCHEMA], null);
        $languages = $this->languages($in['texts'] ?? null);
        $out = [
            'schema' => self::SCHEMA,
            'defaultLanguage' => $this->oneOf('defaultLanguage', $in['defaultLanguage'] ?? null, $languages, $languages[0] ?? ''),
            'operator' => $this->text('operator', $in['operator'] ?? '', 200),
            'behaviour' => $this->behaviour($in['behaviour'] ?? []),
            'regions' => $this->regions($in['regions'] ?? []),
            'design' => $this->design($in['design'] ?? []),
            'google' => [], 'matomo' => [], // need the services
            'proof' => $this->proof($in['proof'] ?? []),
            'texts' => [],
            'introCovers' => $this->introCovers($in['introCovers'] ?? [], $languages),
            'categories' => [],
            'services' => [],
            'code' => $this->code('code', $in['code'] ?? []),
        ];
        foreach ($languages as $language) {
            $out['texts'][$language] = $this->texts("texts.$language", $in['texts'][$language], self::TEXTS, self::RICH, self::LINKS);
        }
        foreach ($this->items('categories', $in['categories'] ?? [], self::MAX_CATEGORIES) as $i => $item) {
            $out['categories'][] = $this->category("categories.$i", $item, $languages);
        }
        foreach ($this->items('services', $in['services'] ?? [], self::MAX_SERVICES) as $i => $item) {
            $out['services'][] = $this->service("services.$i", $item, $languages);
        }
        $this->ids($out['categories'], $out['services']);
        $this->dependencies($out['categories'], $out['services']);
        $targets = array_merge(array_column($out['categories'], 'id'), array_column($out['services'], 'id'));
        $out['google'] = $this->google($in['google'] ?? [], $targets);
        $out['matomo'] = $this->matomo($in['matomo'] ?? [], array_column($out['services'], 'id'));

        return $out;
    }

    /** @return string[] */
    private function languages($raw): array
    {
        if (!is_array($raw) || $raw === []) {
            $this->fail('texts', 'object', 'must have at least one language, for example {"en": {...}}');
            return [];
        }
        if (count($raw) > self::MAX_LANGUAGES) {
            $this->fail('texts', 'count', 'must have at most ' . self::MAX_LANGUAGES . ' languages', [(string) self::MAX_LANGUAGES]);
        }
        $languages = [];
        foreach (array_keys($raw) as $language) {
            if (!preg_match('/^[a-z]{2,3}(-[a-z0-9]{2,8})?$/', (string) $language)) {
                $this->fail("texts.$language", 'language', 'must be a language code in lower case such as "de" or "pt-br"');
            } else {
                $languages[] = (string) $language;
            }
        }

        return $languages;
    }

    /** @return array<string, string[]> by language: the notes that the introduction itself has, so nobody has to be told that they are missing */
    private function introCovers($raw, array $languages): array
    {
        $in = $this->object('introCovers', $raw, null);
        foreach (array_diff(array_map('strval', array_keys($in)), $languages) as $unknown) {
            $this->fail("introCovers.$unknown", 'language', 'is not a language of this banner (' . implode(', ', $languages) . ')');
        }
        $out = [];
        foreach ($languages as $language) {
            $notes = [];
            foreach ($this->items("introCovers.$language", $in[$language] ?? [], count(self::NOTES)) as $i => $note) {
                $notes[] = $this->oneOf("introCovers.$language.$i", $note, self::NOTES, '');
            }
            $out[$language] = array_values(array_intersect(self::NOTES, $notes)); // always in the same order, each of them once
        }

        return $out;
    }

    private function behaviour($raw): array
    {
        $in = $this->object('behaviour', $raw, ['storage', 'cookieDomain', 'acceptDays', 'rejectDays', 'gpc', 'callbackTimeout', 'opens', 'openSeconds', 'openScroll', 'openInteraction']);

        return [
            'storage' => $this->oneOf('behaviour.storage', $in['storage'] ?? 'cookie', ['cookie', 'local'], 'cookie'),
            'cookieDomain' => $this->domain('behaviour.cookieDomain', $in['cookieDomain'] ?? ''),
            'acceptDays' => $this->number('behaviour.acceptDays', $in['acceptDays'] ?? 184, 1, self::MAX_DAYS),
            'rejectDays' => $this->number('behaviour.rejectDays', $in['rejectDays'] ?? 184, 1, self::MAX_DAYS),
            'gpc' => $this->oneOf('behaviour.gpc', $in['gpc'] ?? 'reject', ['reject', 'ask'], 'reject'),
            'callbackTimeout' => $this->number('behaviour.callbackTimeout', $in['callbackTimeout'] ?? 3000, 500, 10000),
            'opens' => $this->oneOf('behaviour.opens', $in['opens'] ?? 'visit', ['visit', 'later', 'never'], 'visit'),
            // what "later" waits for, whatever comes first; 0 and false: not for this
            'openSeconds' => $this->numberOrOff('behaviour.openSeconds', $in['openSeconds'] ?? 0, 600),
            'openScroll' => $this->numberOrOff('behaviour.openScroll', $in['openScroll'] ?? 0, 100),
            'openInteraction' => $this->flag('behaviour.openInteraction', $in['openInteraction'] ?? false),
        ];
    }

    /** @return string[] the exceptions for visitors from certain places */
    private function regions($raw): array
    {
        $rules = [];
        foreach ($this->items('regions', $raw, count(Rules::ALL)) as $i => $rule) {
            $rules[] = $this->oneOf("regions.$i", $rule, Rules::ALL, '');
        }

        return array_values(array_intersect(Rules::ALL, $rules)); // always in the same order, each of them once
    }

    private function design($raw): array
    {
        $in = $this->object('design', $raw, ['layout', 'position', 'compact', 'colorMode', 'closeButton', 'reopen', 'reopenSide', 'radius', 'fontSize', 'light', 'dark']);
        $out = [
            'layout' => $this->oneOf('design.layout', $in['layout'] ?? 'box', ['box', 'bar', 'dialog'], 'box'),
            'position' => $this->oneOf('design.position', $in['position'] ?? 'right', ['left', 'right', 'top', 'bottom'], 'right'),
            'compact' => $this->flag('design.compact', $in['compact'] ?? false),
            'colorMode' => $this->oneOf('design.colorMode', $in['colorMode'] ?? 'auto', ['auto', 'light', 'dark'], 'auto'),
            'closeButton' => $this->flag('design.closeButton', $in['closeButton'] ?? false),
            'reopen' => $this->oneOf('design.reopen', $in['reopen'] ?? 'icon', ['icon', 'link'], 'icon'),
            'reopenSide' => $this->oneOf('design.reopenSide', $in['reopenSide'] ?? 'left', ['left', 'right'], 'left'),
            'radius' => $this->number('design.radius', $in['radius'] ?? 8, 0, 32),
            'fontSize' => $this->number('design.fontSize', $in['fontSize'] ?? 16, 12, 22),
        ];
        $defaults = [
            'light' => ['#ffffff', '#1f2328', '#1f4e79', '#ffffff', '#1f4e79'],
            'dark' => ['#1f2328', '#f0f0f0', '#8fc0f5', '#111111', '#8fc0f5'],
        ];
        foreach ($defaults as $mode => $colors) {
            $given = $this->object("design.$mode", $in[$mode] ?? [], self::COLORS);
            foreach (self::COLORS as $i => $name) {
                $value = $given[$name] ?? $colors[$i];
                if (!is_string($value) || !preg_match('/^#[0-9a-f]{6}$/iD', $value)) {
                    $this->fail("design.$mode.$name", 'color', 'must be a colour such as #1f4e79');
                    $value = $colors[$i];
                }
                $out[$mode][$name] = strtolower($value);
            }
        }

        return $out;
    }

    private function google($raw, array $targets): array
    {
        $in = $this->object('google', $raw, ['enabled', 'waitForUpdate', 'adsDataRedaction', 'urlPassthrough', 'map']);
        $out = [
            'enabled' => $this->flag('google.enabled', $in['enabled'] ?? false),
            'waitForUpdate' => $this->number('google.waitForUpdate', $in['waitForUpdate'] ?? 500, 0, 5000),
            'adsDataRedaction' => $this->flag('google.adsDataRedaction', $in['adsDataRedaction'] ?? true),
            'urlPassthrough' => $this->flag('google.urlPassthrough', $in['urlPassthrough'] ?? false),
            'map' => [],
        ];
        foreach ($this->object('google.map', $in['map'] ?? [], self::GOOGLE_TYPES) as $type => $target) {
            $out['map'][$type] = $this->target("google.map.$type", $target, $targets, true);
        }

        return $out;
    }

    private function matomo($raw, array $services): array
    {
        $in = $this->object('matomo', $raw, ['mode', 'service']);
        $mode = $this->oneOf('matomo.mode', $in['mode'] ?? 'off', ['off', 'cookieless', 'consent'], 'off');

        return ['mode' => $mode, 'service' => $this->target('matomo.service', $in['service'] ?? '', $services, true)];
    }

    private function proof($raw): array
    {
        $in = $this->object('proof', $raw, ['mode', 'retentionMonths']);

        return [
            'mode' => $this->oneOf('proof.mode', $in['mode'] ?? 'anonymous', ['off', 'anonymous', 'id'], 'off'),
            'retentionMonths' => $this->number('proof.retentionMonths', $in['retentionMonths'] ?? 24, 1, 60),
        ];
    }

    private function category(string $path, $raw, array $languages): array
    {
        $in = $this->object($path, $raw, ['id', 'required', 'texts', 'code']);

        return [
            'id' => $this->id("$path.id", $in['id'] ?? ''),
            'required' => $this->flag("$path.required", $in['required'] ?? false),
            'texts' => $this->perLanguage("$path.texts", $in['texts'] ?? [], $languages, ['title' => 120, 'description' => 2000], ['description']),
            'code' => $this->code("$path.code", $in['code'] ?? []),
        ];
    }

    private function service(string $path, $raw, array $languages): array
    {
        $in = $this->object($path, $raw, ['id', 'category', 'template', 'provider', 'address', 'countries', 'privacyUrl', 'profiles', 'priority', 'dependsOn', 'reloadOnRevoke', 'texts', 'storage', 'scripts', 'code']);
        $out = [
            'id' => $this->id("$path.id", $in['id'] ?? ''),
            'category' => is_string($in['category'] ?? null) ? $in['category'] : '',
            'template' => $this->text("$path.template", $in['template'] ?? '', 60),
            'provider' => $this->text("$path.provider", $in['provider'] ?? '', 200),
            'address' => $this->text("$path.address", $in['address'] ?? '', 300),
            'countries' => [],
            'privacyUrl' => $this->url("$path.privacyUrl", $in['privacyUrl'] ?? '', true),
            'profiles' => $this->flag("$path.profiles", $in['profiles'] ?? false),
            'priority' => $this->number("$path.priority", $in['priority'] ?? 100, 0, 1000),
            'dependsOn' => [],
            'reloadOnRevoke' => $this->flag("$path.reloadOnRevoke", $in['reloadOnRevoke'] ?? false),
            'texts' => $this->perLanguage("$path.texts", $in['texts'] ?? [], $languages, self::SERVICE_TEXTS, ['intro']),
            'storage' => [],
            'scripts' => [],
            'code' => $this->code("$path.code", $in['code'] ?? []),
        ];
        foreach ($this->items("$path.countries", $in['countries'] ?? [], 60) as $i => $country) {
            if (!is_string($country) || !preg_match('/^[A-Z]{2}$/D', $country)) {
                $this->fail("$path.countries.$i", 'country', 'must be a country code of two capital letters such as "DE"');
            } else {
                $out['countries'][] = $country;
            }
        }
        foreach ($this->items("$path.dependsOn", $in['dependsOn'] ?? [], self::MAX_SERVICES) as $other) {
            $out['dependsOn'][] = is_string($other) ? $other : '';
        }
        $out['dependsOn'] = array_values(array_unique($out['dependsOn']));
        foreach ($this->items("$path.scripts", $in['scripts'] ?? [], self::MAX_SCRIPTS) as $i => $url) {
            $out['scripts'][] = $this->url("$path.scripts.$i", $url, false);
        }
        foreach ($this->items("$path.storage", $in['storage'] ?? [], self::MAX_STORAGE) as $i => $entry) {
            $out['storage'][] = $this->storage("$path.storage.$i", $entry);
        }

        return $out;
    }

    private function storage(string $path, $raw): array
    {
        $in = $this->object($path, $raw, ['type', 'match', 'name', 'domain', 'path', 'duration']);
        $out = [
            'type' => $this->oneOf("$path.type", $in['type'] ?? 'cookie', ['cookie', 'local', 'session', 'indexeddb'], 'cookie'),
            'match' => $this->oneOf("$path.match", $in['match'] ?? 'exact', ['exact', 'wildcard', 'regex'], 'exact'),
            'name' => $this->text("$path.name", $in['name'] ?? '', 200),
            'domain' => $this->domain("$path.domain", $in['domain'] ?? ''),
            'path' => $this->text("$path.path", $in['path'] ?? '', 200),
            'duration' => is_string($in['duration'] ?? '') ? ($in['duration'] ?? '') : '?',
        ];
        if ($out['name'] === '') {
            $this->fail("$path.name", 'name', 'must be the name of the entry');
        }
        if ($out['match'] === 'regex' && !self::isSafeRegex($out['name'])) {
            $this->fail("$path.name", 'regex', 'must be a simple regular expression: no repeated groups such as (a+)+, no look-around, no back-references, at most 2 of * and +, at most 4 of *, +, ? and {n,m}, and at most 2 groups together with |');
        }
        if ($out['path'] !== '' && !preg_match('~^/[^;\s\x00-\x1f]*$~D', $out['path'])) {
            $this->fail("$path.path", 'path', 'must be empty or start with /');
        }
        if (!preg_match('/^(|session|persistent|[1-9]\d{0,3}(y|mo|w|d|h|min))$/D', $out['duration'])) {
            $this->fail("$path.duration", 'duration', 'must be empty, "session", "persistent" or a number with y, mo, w, d, h or min such as "13mo"');
        }

        return $out;
    }

    /**
     * The expression runs in the browsers of visitors: it must be valid there and must not hang them. So no group repeats, at most
     * two parts repeat a variable number of times (*, +, {0,99}), at most four parts vary at all, and alternatives stand in at most two
     * groups. The banner script also leaves
     * out names of more than 128 characters.
     */
    private static function isSafeRegex(string $pattern): bool
    {
        $plain = (string) preg_replace('/\\\\[^0-9]|\[(?:\\\\.|[^\]\\\\])*\]/', 'x', $pattern); // escaped characters and classes
        $plain = str_replace('(?:', '(', $plain);

        return !preg_match('/\)\s*[*+{]|\(\?|\\\\|[*+?}]\s*[*+?{]/', $plain)
            && (strpos($plain, '|') === false || substr_count($plain, '(') <= 2)
            && preg_match_all('/[*+]|\{\d*,\d*\}/', $plain) <= 2
            && preg_match_all('/[*+?]|\{\d*,\d*\}/', $plain) <= 4
            && @preg_match('~' . str_replace('~', '\~', $pattern) . '~', '') !== false;
    }

    /** @return array<string, string> only what is there */
    private function code(string $path, $raw): array
    {
        $out = [];
        foreach ($this->object($path, $raw, self::HOOKS) as $hook => $code) {
            $code = $this->text("$path.$hook", $code, self::MAX_CODE, true);
            if (trim($code) !== '') {
                $out[$hook] = $code;
            }
        }

        return $out;
    }

    private function perLanguage(string $path, $raw, array $languages, array $lengths, array $rich): array
    {
        $in = $this->object($path, $raw, null);
        foreach (array_diff(array_map('strval', array_keys($in)), $languages) as $unknown) {
            $this->fail("$path.$unknown", 'language', 'is not a language of this banner (' . implode(', ', $languages) . ')');
        }
        $out = [];
        foreach ($languages as $language) {
            $out[$language] = $this->texts("$path.$language", $in[$language] ?? [], $lengths, $rich, []);
        }

        return $out;
    }

    private function texts(string $path, $raw, array $lengths, array $rich, array $links): array
    {
        $in = $this->object($path, $raw, array_keys($lengths));
        $out = [];
        foreach ($lengths as $name => $length) {
            $value = $this->text("$path.$name", $in[$name] ?? '', $length, in_array($name, $rich, true) || $length >= 1000);
            if (in_array($name, $rich, true) && RichText::problems($value) !== []) {
                $this->fail("$path.$name", 'markup', 'may only contain b, strong, i, em, p, ul, li, br and links to https:// or /, not ' . implode(', ', RichText::problems($value)), ['https://']);
            }
            if (in_array($name, $links, true) && $value !== '' && ($value === RichText::OPEN_SETTINGS || !RichText::isLink($value))) {
                $this->fail("$path.$name", 'link', 'must be an address that starts with https:// or /', ['https://']);
            }
            $out[$name] = $value;
        }

        return $out;
    }

    private function ids(array $categories, array $services): void
    {
        $seen = [];
        foreach (['categories' => $categories, 'services' => $services] as $part => $items) {
            foreach ($items as $i => $item) {
                if ($item['id'] !== '' && isset($seen[$item['id']])) {
                    $this->fail("$part.$i.id", 'unique', 'must be used only once among categories and services');
                }
                $seen[$item['id']] = true;
            }
        }
        foreach ($services as $i => $service) {
            $this->target("services.$i.category", $service['category'], array_column($categories, 'id'), false);
        }
    }

    private function dependencies(array $categories, array $services): void
    {
        $ids = array_column($services, 'id');
        $needs = array_combine($ids, array_column($services, 'dependsOn'));
        $required = array_column(array_filter($categories, static fn(array $c): bool => $c['required']), 'id');
        $categoryOf = array_combine($ids, array_column($services, 'category'));
        foreach ($services as $i => $service) {
            foreach ($service['dependsOn'] as $n => $other) {
                $path = "services.$i.dependsOn.$n";
                if ($other === $service['id']) {
                    $this->fail($path, 'dependency', 'must not be the service itself');
                } elseif ($this->target($path, $other, $ids, false) !== '' && in_array($service['category'], $required, true) && !in_array($categoryOf[$other], $required, true)) {
                    $this->fail($path, 'dependency', 'must be a necessary service, because this service always runs');
                }
            }
            $reached = [];
            $next = array_diff($service['dependsOn'], [$service['id']]);
            while ($next !== []) {
                $reached += array_flip($next);
                $next = array_diff(array_unique(array_merge(...array_map(static fn(string $id): array => $needs[$id] ?? [], array_values($next)))), array_keys($reached));
            }
            if (isset($reached[$service['id']])) {
                $this->fail("services.$i.dependsOn", 'circle', 'must not lead back to the service itself');
            }
        }
    }

    // ---- single values ----

    /** @param string[] $values the numbers and words of the rule that stand in every language, for a message in the language of the user */
    private function fail(string $path, string $rule, string $allowed, array $values = []): void
    {
        $this->errors[] = ['path' => $path, 'rule' => $rule, 'allowed' => $allowed, 'values' => $values];
    }

    /** @param string[]|null $keys null: any */
    private function object(string $path, $raw, ?array $keys): array
    {
        if (!is_array($raw) || ($raw !== [] && array_is_list($raw))) {
            $this->fail($path, 'object', 'must be an object');
            return [];
        }
        foreach ($keys === null ? [] : array_diff(array_map('strval', array_keys($raw)), $keys) as $unknown) {
            $this->fail(ltrim("$path.$unknown", '.'), 'unknown', 'is unknown, allowed are: ' . implode(', ', $keys));
        }

        return $keys === null ? $raw : array_intersect_key($raw, array_flip($keys));
    }

    private function items(string $path, $raw, int $max): array
    {
        if (!is_array($raw) || !array_is_list($raw)) {
            $this->fail($path, 'list', 'must be a list');
            return [];
        }
        if (count($raw) > $max) {
            $this->fail($path, 'count', "must have at most $max entries", [(string) $max]);
            return [];
        }

        return $raw;
    }

    private function text(string $path, $value, int $max, bool $lines = false): string
    {
        if (!is_string($value) || !preg_match('//u', $value) || preg_match($lines ? '/[\x00-\x08\x0b\x0c\x0e-\x1f]/' : '/[\x00-\x1f]/', $value)) {
            $this->fail($path, 'text', 'must be a text' . ($lines ? '' : ' of one line'));
            return '';
        }
        if (mb_strlen($value, 'UTF-8') > $max) {
            $this->fail($path, 'length', "must have at most $max characters", [(string) $max]);
        }

        return $value;
    }

    private function number(string $path, $value, int $min, int $max): int
    {
        if (!is_int($value) || $value < $min || $value > $max) {
            $this->fail($path, 'number', "must be a whole number from $min to $max", [(string) $min, (string) $max]);
            return $min;
        }

        return $value;
    }

    /** 0 switches it off. */
    private function numberOrOff(string $path, $value, int $max): int
    {
        return $value === 0 ? 0 : $this->number($path, $value, 1, $max);
    }

    private function flag(string $path, $value): bool
    {
        if (!is_bool($value)) {
            $this->fail($path, 'flag', 'must be true or false');
        }

        return $value === true;
    }

    private function oneOf(string $path, $value, array $allowed, $fallback)
    {
        if (!in_array($value, $allowed, true)) {
            $this->fail($path, 'oneOf', 'must be one of: ' . implode(', ', $allowed));
            return $fallback;
        }

        return $value;
    }

    private function id(string $path, $value): string
    {
        if (!is_string($value) || !preg_match('/^[a-z][a-z0-9_-]{0,31}$/D', $value) || $value === 'constructor') {
            $this->fail($path, 'id', 'must have 1 to 32 characters: small letters, digits, - and _, starting with a letter');
            return '';
        }

        return $value;
    }

    private function target(string $path, $value, array $targets, bool $mayBeEmpty): string
    {
        if (($value === '' && $mayBeEmpty) || ($value !== '' && in_array($value, $targets, true))) {
            return $value;
        }
        $this->fail($path, 'target', 'must be one of: ' . implode(', ', array_filter($targets)));

        return '';
    }

    private function url(string $path, $value, bool $mayBeEmpty): string
    {
        if ($value === '' && $mayBeEmpty) {
            return '';
        }
        $parts = is_string($value) && strlen($value) <= 1000 && RichText::isLink($value) ? parse_url($value) : false;
        if (!$parts || strtolower($parts['scheme'] ?? '') !== 'https' || empty($parts['host']) || isset($parts['user']) || isset($parts['pass'])) {
            $this->fail($path, 'url', 'must be an address that starts with https://', ['https://']);
            return '';
        }

        return $value;
    }

    private function domain(string $path, $value): string
    {
        if ($value !== '' && (!is_string($value) || strlen($value) > 253 || !preg_match('/^\.?([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$/iD', $value))) {
            $this->fail($path, 'domain', 'must be empty or a domain such as example.org');
            return '';
        }

        return $value;
    }
}

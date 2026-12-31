<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Configuration;

use Piwik\Plugins\FeinwerkConsentControl\Presets\Templates;
use Piwik\Plugins\FeinwerkConsentControl\Region\Rules;

/**
 * What the owner of a banner should look at before publishing. "stop": the banner cannot be used that way. "warn": a hint, the
 * decision stays with the owner. No hint says that a banner is legally right.
 */
final class Review
{
    public const STOP = 'stop';
    public const WARN = 'warn';

    /** the texts without which the banner cannot be understood or used */
    private const NEEDED = ['title', 'intro', 'accept', 'reject', 'settings', 'save', 'close', 'settingsTitle', 'required', 'servicesLabel', 'reopen', 'placeholderTitle', 'once', 'always'];
    private const MIN_REJECT_DAYS = 184;
    private const MIN_CONTRAST = 4.5;
    /** what these templates load asks Google Consent Mode what it may do */
    private const GOOGLE_TEMPLATES = ['google-ads', 'google-analytics-4'];
    /** granted, these signals tell Google that the visitor has agreed; the other ones may stand for what a website needs */
    private const GOOGLE_NEEDS_CONSENT = ['ad_storage', 'ad_user_data', 'ad_personalization', 'analytics_storage', 'personalization_storage'];

    /** @var list<array{code: string, level: string, path: string, values: string[]}> */
    private array $hints = [];

    /**
     * @param array{place: string, exempt: bool, hybrid: bool} $matomo how Matomo is set up: what it can tell about the place of a visitor ('', 'country' or 'region'), whether
     *        it enforces the settings of the CNIL, and whether a consent lifts them
     * @return list<array{code: string, level: string, path: string, values: string[]}>
     */
    public static function hints(array $config, array $matomo = ['place' => 'region', 'exempt' => true, 'hybrid' => false]): array
    {
        $self = new self();
        $self->texts($config);
        $self->services($config);
        $self->behaviour($config);
        $self->regions($config, $matomo);
        $self->design($config['design']);
        usort($self->hints, static fn(array $a, array $b): int => ($a['level'] === self::WARN) <=> ($b['level'] === self::WARN));

        return $self->hints;
    }

    public static function stops(array $config): bool
    {
        return in_array(self::STOP, array_column(self::hints($config), 'level'), true);
    }

    private function add(string $code, string $path, array $values = [], string $level = self::WARN): void
    {
        $this->hints[] = ['code' => $code, 'level' => $level, 'path' => $path, 'values' => array_map('strval', $values)];
    }

    private function texts(array $config): void
    {
        $optional = Compiler::optionalServices($config);
        $leaves = array_filter($optional, static fn(array $s): bool => Eea::isLeft($s['countries'])) !== [];
        $profiles = array_filter($optional, static fn(array $s): bool => $s['profiles']) !== [];
        $namesOperator = false;
        foreach ($config['texts'] as $language => $texts) {
            foreach (self::NEEDED as $name) {
                if (trim($texts[$name]) === '') {
                    $this->add('textMissing', "texts.$language.$name", [$language], self::STOP);
                }
            }
            $missing = ['privacyMissing' => 'privacyUrl', 'imprintMissing' => 'imprintUrl'];
            $missing += $leaves ? ['transferNoteMissing' => 'transferNote'] : [];
            $missing += $profiles ? ['profilesNoteMissing' => 'profilesNote'] : [];
            $missing += $config['design']['closeButton'] ? ['closeNoteMissing' => 'closeNote'] : [];
            foreach ($missing as $code => $name) {
                if (trim($texts[$name]) === '' && !in_array($name, $config['introCovers'][$language], true)) {
                    $this->add($code, "texts.$language.$name", [$language]);
                }
            }
            foreach ($config['categories'] as $i => $category) {
                if (trim($category['texts'][$language]['title']) === '') {
                    $this->add('categoryTitleMissing', "categories.$i.texts.$language.title", [$category['id'], $language], self::STOP);
                }
            }
            $namesOperator = $namesOperator || strpos(implode(' ', $texts), '{operator}') !== false;
        }
        if ($namesOperator && trim($config['operator']) === '') {
            $this->add('operatorMissing', 'operator', [], self::STOP);
        }
    }

    private function services(array $config): void
    {
        $optional = array_column(Compiler::optionalServices($config), 'id');
        foreach ($config['services'] as $i => $service) {
            $name = $service['texts'][$config['defaultLanguage']]['name'] ?: $service['id'];
            foreach (['providerMissing' => 'provider', 'countryMissing' => 'countries', 'servicePrivacyMissing' => 'privacyUrl'] as $code => $field) {
                if ($service[$field] === '' || $service[$field] === []) {
                    $this->add($code, "services.$i.$field", [$name]);
                }
            }
            $usual = Templates::categoryOf($service['template']);
            if ($usual !== '' && $usual !== 'necessary' && !in_array($service['id'], $optional, true)) {
                $this->add('serviceAlwaysOn', "services.$i.category", [$name]);
            }
            foreach ($service['texts'] as $language => $texts) {
                foreach (['serviceNameMissing' => 'name', 'purposeMissing' => 'purpose', 'retentionMissing' => 'retention'] as $code => $field) {
                    if (trim($texts[$field]) === '') {
                        $this->add($code, "services.$i.texts.$language.$field", [$name, $language], $field === 'name' ? self::STOP : self::WARN);
                    }
                }
            }
            if (Eea::isLeft($service['countries'])) {
                foreach ($service['texts'] as $language => $texts) {
                    if (trim($texts['transfer']) === '') {
                        $this->add('transferMissing', "services.$i.texts.$language.transfer", [$name, $language]);
                    }
                }
            }
            if ($service['storage'] === [] && in_array($service['id'], $optional, true) && !Templates::storesNothing($service['template'])) {
                $this->add('noStorage', "services.$i.storage", [$name]);
            }
        }
        $used = array_column($config['services'], 'category');
        $asks = false;
        foreach ($config['categories'] as $i => $category) {
            $asks = $asks || !$category['required'];
            if (!$category['required'] && !in_array($category['id'], $used, true)) {
                $this->add('categoryEmpty', "categories.$i", [$category['texts'][$config['defaultLanguage']]['title'] ?: $category['id']]);
            }
        }
        if (!$asks) {
            $this->add('nothingToAsk', 'categories');
        }
    }

    private function behaviour(array $config): void
    {
        $behaviour = $config['behaviour'];
        if ($behaviour['rejectDays'] < self::MIN_REJECT_DAYS) {
            $this->add('rejectShort', 'behaviour.rejectDays', [self::MIN_REJECT_DAYS]);
        }
        if ($behaviour['rejectDays'] < $behaviour['acceptDays']) {
            $this->add('rejectSooner', 'behaviour.rejectDays', [$behaviour['rejectDays'], $behaviour['acceptDays']]);
        }
        if ($config['google']['enabled']) {
            $this->google($config);
        } elseif (($google = $this->ofGoogle($config)) !== []) {
            $this->add('googleOff', 'google.enabled', [implode(', ', $google)]);
        }
        if ($config['matomo']['mode'] === 'consent' && $config['matomo']['service'] === '') {
            $this->add('matomoNoService', 'matomo.service', [], self::STOP);
        }
        // without a service, "cookieless" means for good
        if ($config['matomo']['mode'] !== 'consent' && $config['matomo']['service'] === '' && array_filter(Compiler::optionalServices($config), [Templates::class, 'isMatomo']) !== []) {
            $this->add($config['matomo']['mode'] === 'off' ? 'matomoNotControlled' : 'matomoNothingToAllow', 'matomo.mode');
        }
        if ($config['matomo']['mode'] === 'cookieless' && $config['matomo']['service'] === '') {
            $optional = array_column(Compiler::optionalServices($config), 'id');
            foreach ($config['services'] as $i => $service) {
                if (Templates::isMatomo($service) && $service['storage'] !== [] && !in_array($service['id'], $optional, true)) {
                    $this->add('matomoListsCookies', "services.$i.storage", [$service['texts'][$config['defaultLanguage']]['name'] ?: $service['id']]);
                }
            }
        }
        if ($behaviour['opens'] === 'never') {
            $this->quiet($config);
        } elseif ($behaviour['opens'] === 'later') {
            $this->later($config);
        }
        if ($config['matomo']['mode'] === 'cookieless') {
            $this->add($config['matomo']['service'] === '' ? 'matomoAlways' : 'matomoCookieless', 'matomo.mode');
        }
        if ($config['proof']['mode'] !== 'anonymous') {
            $this->add($config['proof']['mode'] === 'id' ? 'proofId' : 'proofOff', 'proof.mode');
        }
    }

    /** What a placeholder cannot ask about hardly ever starts when the banner does not open by itself. */
    private function quiet(array $config): void
    {
        $unasked = ['quietUnasked' => [], 'quietMaybe' => []];
        foreach (Compiler::optionalServices($config) as $service) {
            $hasPlaceholder = Templates::hasPlaceholder($service);
            // Matomo has hints of its own
            if ($hasPlaceholder !== true && $service['id'] !== $config['matomo']['service'] && !Templates::isMatomo($service)) {
                $unasked[$hasPlaceholder === false ? 'quietUnasked' : 'quietMaybe'][] = $service['texts'][$config['defaultLanguage']]['name'] ?: $service['id'];
            }
        }
        foreach (array_filter($unasked) as $code => $names) {
            $this->add($code, 'behaviour.opens', [implode(', ', $names)]);
        }
        if (self::doesMatomoWait($config)) {
            $this->add('quietMatomo', 'matomo.mode');
        }
    }

    /** A banner that opens later needs something to wait for, and who leaves before is never asked. */
    private function later(array $config): void
    {
        if (!$config['behaviour']['openSeconds'] && !$config['behaviour']['openScroll'] && !$config['behaviour']['openInteraction']) {
            $this->add('openNoTrigger', 'behaviour.opens', [], self::STOP);
        }
        if (self::doesMatomoWait($config)) {
            $this->add('laterMatomo', 'behaviour.opens');
        }
    }

    private static function doesMatomoWait(array $config): bool
    {
        return $config['matomo']['mode'] === 'consent' && in_array($config['matomo']['service'], array_column(Compiler::optionalServices($config), 'id'), true);
    }

    /** An exception that does not work as the owner expects changes nothing: the rule for everybody stays. */
    private function regions(array $config, array $matomo): void
    {
        $rules = Compiler::regions($config);
        if ($config['behaviour']['gpc'] === 'ask' && !in_array(Rules::US_GPC, $rules, true)) {
            $this->add('gpcIgnored', 'behaviour.gpc');
        }
        if (Compiler::isSignalFollowed($config)) {
            foreach ($config['texts'] as $language => $texts) {
                if (trim($texts['gpcDone']) === '') {
                    $this->add('gpcDoneMissing', "texts.$language.gpcDone", [$language]);
                }
            }
        }
        if ($rules !== [] && $matomo['place'] === '') {
            $this->add('regionUnknown', 'regions');
        }
        if (!in_array(Rules::FR_CNIL, $config['regions'], true)) {
            return;
        }
        if (!in_array(Rules::FR_CNIL, $rules, true)) {
            $this->add('exemptWithoutMatomo', 'matomo.mode');
            return;
        }
        if (!$matomo['exempt']) {
            $this->add('exemptNotEnforced', 'regions.fr-cnil');
        } elseif ($matomo['hybrid'] && $config['matomo']['mode'] === 'consent') {
            $this->add('exemptHybrid', 'matomo.mode');
        } elseif ($config['behaviour']['opens'] !== 'visit') {
            $this->add($config['behaviour']['opens'] === 'never' ? 'quietExempt' : 'laterExempt', 'regions.fr-cnil');
        }
        foreach ($config['texts'] as $language => $texts) {
            foreach (['exemptTitle', 'exemptIntro', 'exemptNote'] as $name) {
                if (trim($texts[$name]) === '') {
                    $this->add('textMissing', "texts.$language.$name", [$language], self::STOP);
                }
            }
        }
    }

    /** @return string[] names of the services for which Google expects to hear what a visitor has decided */
    private function ofGoogle(array $config): array
    {
        $services = array_filter(Compiler::optionalServices($config), static fn(array $s): bool => in_array(explode(':', $s['template'])[0], self::GOOGLE_TEMPLATES, true));

        return array_values(array_map(static fn(array $s): string => $s['texts'][$config['defaultLanguage']]['name'] ?: $s['id'], $services));
    }

    /** A signal that follows something that is always on would be granted before anybody was asked. */
    private function google(array $config): void
    {
        $optional = array_column(Compiler::optionalServices($config), 'id');
        $always = [];
        foreach ($config['categories'] as $category) {
            if ($category['required']) {
                $always[$category['id']] = $category['texts'][$config['defaultLanguage']]['title'];
            }
        }
        foreach ($config['services'] as $service) {
            if (!in_array($service['id'], $optional, true)) {
                $always[$service['id']] = $service['texts'][$config['defaultLanguage']]['name'];
            }
        }
        foreach (self::GOOGLE_NEEDS_CONSENT as $type) {
            $target = $config['google']['map'][$type] ?? '';
            if (isset($always[$target])) {
                $this->add('googleAlwaysOn', "google.map.$type", [$type, $always[$target] ?: $target], self::STOP);
            }
        }
    }

    private function design(array $design): void
    {
        foreach (['light' => 'dark', 'dark' => 'light'] as $mode => $other) {
            if ($design['colorMode'] === $other) {
                continue;
            }
            foreach ([['text', 'background'], ['buttonText', 'button'], ['link', 'background']] as [$front, $back]) {
                $ratio = Contrast::ratio($design[$mode][$front], $design[$mode][$back]);
                if ($ratio < self::MIN_CONTRAST) {
                    $this->add('contrast', "design.$mode.$front", [number_format($ratio, 1, '.', ''), (string) self::MIN_CONTRAST]);
                }
            }
        }
        if ($design['reopen'] === 'link') {
            $this->add('reopenLink', 'design.reopen');
        }
    }
}

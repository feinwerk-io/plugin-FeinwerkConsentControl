<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Presets;

use Piwik\Plugins\FeinwerkConsentControl\Configuration\Compiler;
use Piwik\Plugins\FeinwerkConsentControl\Region\Rules;

/**
 * A sample for the privacy policy of the website: what the banner stores and sends with these settings. It says nothing about Matomo itself or the services
 * in the banner. Whoever uses it has to check it, notes says so. Square brackets stand where only the owner of the website knows the words.
 */
final class PrivacyText
{
    /**
     * @param array $config from ConfigValidator::normalize()
     * @param string $publicId of the banner, part of the name of its cookie
     * @param string $language a code such as "de" or "de-at"; English for a language without a template
     * @param array{place: string, exempt: bool, hybrid: bool, visits?: bool} $matomo how Matomo is set up, as for Review::hints(): the exceptions for legal regions depend on it;
     *        visits: the banner tells Matomo the choice for each visit
     * @return array{language: string, text: string, html: string, notes: list<string>} notes: "check" always; "germany": the text names a German law; "switzerland": another law
     *         applies there; "id": the ID needs a legal basis of its own
     */
    public static function of(array $config, string $publicId, string $language, array $matomo): array
    {
        $own = substr($language, 0, 2);
        $own = in_array($own, Templates::LANGUAGES, true) ? $own : 'en';
        $t = json_decode((string) file_get_contents(__DIR__ . "/privacy/$own.json"), true, 8, JSON_THROW_ON_ERROR);
        $paragraphs = self::paragraphs($config, $t, $matomo);
        $values = [
            '{name}' => 'fwcc_' . $publicId,
            '{accept}' => self::count($t['day'], $t['days'], $config['behaviour']['acceptDays']),
            '{reject}' => self::count($t['day'], $t['days'], $config['behaviour']['rejectDays']),
            '{months}' => self::count($t['month'], $t['months'], $config['proof']['retentionMonths']),
        ];
        $label = self::label($config['texts'], $language, $own);
        $escape = static fn(string $text): string => htmlspecialchars($text, ENT_NOQUOTES, 'UTF-8');

        $text = [$t['title']];
        $html = ['<h3>' . $escape($t['title']) . '</h3>'];
        foreach ($paragraphs as $sentences) {
            $paragraph = strtr(implode(' ', $sentences), $values);
            $text[] = strtr($paragraph, ['{link}' => str_replace('{label}', $label, $t['link'])]);
            $html[] = '<p>' . strtr($escape($paragraph), ['{link}' => '<a href="#fw-consent">' . $escape($label) . '</a>']) . '</p>';
        }

        return [
            'language' => $own,
            'text' => implode("\n\n", $text),
            'html' => implode("\n", $html),
            'notes' => ['check', ...(['de' => ['germany'], 'fr' => ['switzerland'], 'it' => ['switzerland']][$own] ?? []), ...($config['proof']['mode'] === 'id' ? ['id'] : [])],
        ];
    }

    /** The words of the link: as the banner has them in this language or another kind of it, else those of the template. */
    private static function label(array $texts, string $language, string $own): string
    {
        $related = array_filter(array_keys($texts), static fn(string $code): bool => str_starts_with($code, "$own-"));
        foreach ([$language, $own, ...$related] as $code) {
            if (($texts[$code]['reopen'] ?? '') !== '') {
                return $texts[$code]['reopen'];
            }
        }

        return Templates::texts($own)['texts']['reopen'];
    }

    /** @return list<list<string>> */
    private static function paragraphs(array $config, array $t, array $matomo): array
    {
        $isLocal = $config['behaviour']['storage'] === 'local';
        $proof = $config['proof']['mode'];
        $hasProof = $proof !== 'off';
        $hasId = $proof === 'id';

        $device = [$t[$isLocal ? 'local' : 'cookie'], $t[$hasId ? 'contentId' : 'content']];
        $device[] = $t[$config['behaviour']['acceptDays'] === $config['behaviour']['rejectDays'] ? 'valid' : 'validTwo'];
        if ($isLocal) {
            $device[] = $t[$config['behaviour']['opens'] === 'never' ? 'localEnds' : 'localStays'];
        }
        // where Matomo measures without cookies until the consent, the banner takes it back without this cookie
        $canWithdraw = $config['matomo']['mode'] === 'consent' && in_array($config['matomo']['service'], array_column(Compiler::optionalServices($config), 'id'), true);
        $regions = Compiler::regions($config);
        if ($config['matomo']['mode'] === 'consent' && $matomo['hybrid']) {
            $regions = array_diff($regions, [Rules::FR_CNIL]); // the banner does not use the exemption then
        }
        // the banner asks also where Matomo cannot tell the place, but then nothing is looked up and no exception applies
        $isPlaceKnown = $matomo['place'] !== '';
        $region = $regions === [] ? [] : [$t[in_array(Rules::FR_CNIL, $regions, true) ? 'ask' : 'askSignal'], ...($isPlaceKnown ? [$t['place']] : [])];
        $isExempt = $isPlaceKnown && $matomo['exempt'] && in_array(Rules::FR_CNIL, $regions, true);
        $device = [...$device, ...($canWithdraw ? [$t['removed']] : []), ...($canWithdraw && $isExempt ? [$t['notFrance']] : []), ...($isExempt ? [$t['objection']] : [])];

        $isNoted = Compiler::tellsVisits($config, $matomo['visits'] ?? false);

        return [
            $config['behaviour']['opens'] === 'never' ? self::quiet($config, $t) : [$t['what']],
            $device,
            ...($isNoted ? [[$t['visit'], $t['visitNot'], ...($isExempt ? [$t['visitFrance']] : [])]] : []),
            $hasProof ? [$t[$hasId ? 'recordId' : 'record'], $t['without'], ...($hasId ? [$t['byId']] : []), $t['deleted'], $t['refusals']] : [$t[$isNoted ? 'noRecordVisit' : 'noRecord']],
            [$t[$hasProof ? 'send' : 'sendOff'], ...$region, $t['logs']],
            [$t[$hasId ? 'storedId' : 'stored'], $t['basis'], $t[$hasProof ? 'interest' : 'interestOff'], ...($isNoted ? [$t['interestVisit']] : [])],
            [$t['change']],
        ];
    }

    /** The banner does not open by itself: where visitors are asked instead, and what they can only allow in the settings. */
    private static function quiet(array $config, array $t): array
    {
        $isPlaced = $isElsewhere = false;
        foreach (Compiler::optionalServices($config) as $service) {
            if ($service['id'] === $config['matomo']['service'] || Templates::isMatomo($service)) {
                // without cookies for good a consent changes nothing
                $isElsewhere = $isElsewhere || $config['matomo']['mode'] !== 'cookieless' || $config['matomo']['service'] !== '';
                continue;
            }
            $hasPlaceholder = Templates::hasPlaceholder($service);
            $isPlaced = $isPlaced || $hasPlaceholder !== false;
            $isElsewhere = $isElsewhere || $hasPlaceholder !== true;
        }

        return [...($isPlaced ? [$t['quietPlace'], ...($isElsewhere ? [$t['quietOthers']] : [])] : [$t['quietOnly']]), $t['quietUse']];
    }

    private static function count(string $one, string $many, int $n): string
    {
        return $n === 1 ? $one : str_replace('{n}', (string) $n, $many);
    }
}

<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Configuration;

use Piwik\Plugins\FeinwerkConsentControl\Region\Rules;

/** What a banner shows to visitors, as plain text to keep with the record of consents. */
final class Wording
{
    private const META = ['id' => '', 'version' => 0, 'askRevision' => 0, 'idSite' => 0, 'endpoint' => '', 'codeUrl' => '', 'hybrid' => false];

    /**
     * @param array $config from ConfigValidator::normalize()
     * @param array{first: string, settings: string, placeholder: string, reopen: string, gpcOnly: string, exemptOnly: string, fill: string, spoken: string} $labels names of the views, and the
     *        remarks on what only some visitors see and what stands for {service} and {provider}
     * @param callable(string, string): string $name a country ("US") or a duration ("13mo") in a language
     * @return array<string, string> by language
     */
    public static function of(array $config, array $labels, callable $name): array
    {
        $banner = Compiler::compile($config, self::META, true);
        $result = [];
        $isCompact = $banner['design']['layout'] === 'bar' && $banner['design']['compact'];
        foreach ($banner['texts'] as $language => $t) {
            $links = self::lines([[$t['privacyLabel'], $t['privacyUrl']], [$t['imprintLabel'], $t['imprintUrl']]]);
            $isExempt = in_array(Rules::FR_CNIL, $banner['regions'], true);
            $next = $isExempt ? self::secondParagraph($t['intro']) : count($t['intro']);
            $parts = [
                $labels['first'],
                ($isCompact ? "($labels[spoken])\n" : '') . $t['title'],
                self::text(array_slice($t['intro'], 0, $next)),
                $isExempt ? "($labels[exemptOnly]:\n" . self::text($t['exemptIntro']) . ')' : '', // here in the banner as well
                self::text(array_slice($t['intro'], $next)),
                $isCompact ? '' : $links,
                ($banner['design']['closeButton'] ? "[X: {$t['closeReject']}] " : '') . "[{$t['reject']}] [{$t['accept']}]" . ($isCompact ? '' : " [{$t['settings']}]"),
                $isCompact ? "[{$t['settings']}]" : '',
                $isCompact ? $links : '',
                $labels['settings'],
                $t['settingsTitle'],
                self::text($t['settingsIntro']),
                ($banner['gpc'] === 'reject' || in_array(Rules::US_GPC, $banner['regions'], true)) && $t['gpcNote'] !== '' ? "($labels[gpcOnly])\n$t[gpcNote]" : '',
                $isExempt ? "($labels[exemptOnly])\n# $t[exemptTitle]\n" . self::text($t['exemptNote']) : '',
            ];
            foreach ($banner['categories'] as $category) {
                $own = $t['categories'][$category['id']];
                $parts[] = '# ' . $own['title'] . ($category['required'] ? " ({$t['required']})" : '');
                $parts[] = self::text($own['description']);
                $services = array_filter($banner['services'], static fn(array $s): bool => $s['category'] === $category['id']);
                $parts[] = $services === [] ? '' : "$t[servicesLabel] (" . count($services) . ')';
                foreach ($services as $service) {
                    $parts[] = '## ' . ($t['services'][$service['id']]['name'] ?: $service['id']);
                    $parts[] = self::facts($service, $t, static fn(string $what): string => $name($what, (string) $language));
                }
            }
            array_push($parts, $links, $banner['proof'] === 'id' && $t['proofId'] !== '' ? "$t[proofId]: ..." : '', "[X: $t[close]] [$t[reject]] [$t[accept]] [$t[save]]");
            array_push($parts, $labels['placeholder'], "($labels[fill])", $t['placeholderTitle'], $t['placeholderText'], "[$t[once]] [$t[always]]", trim("$t[privacyPolicy] [$t[settings]]"));
            if ($banner['design']['reopen'] === 'icon') {
                array_push($parts, $labels['reopen'], "[$t[reopen]]");
            }
            if (($t['gpcDone'] ?? '') !== '') {
                $parts[] = "($labels[gpcOnly])\n[$t[gpcDone]]";
            }
            $result[$language] = implode("\n\n", array_filter($parts, static fn(string $part): bool => trim($part) !== '')) . "\n";
        }

        return $result;
    }

    private static function facts(array $service, array $t, callable $name): string
    {
        $own = $t['services'][$service['id']];
        $stored = array_map(static function (array $entry) use ($t, $name): string {
            $duration = ['session' => $t['session'], 'persistent' => $t['persistent'], '' => ''][$entry['duration']] ?? $name($entry['duration']);

            return $entry['name'] . ($duration === '' ? '' : " ($duration)");
        }, $service['storage']);

        return self::lines([
            [$t['purpose'], $own['purpose']],
            [$t['provider'], implode(', ', array_filter([$service['provider'], $service['address']]))],
            [$t['recipients'], $own['recipients']],
            [$t['country'], implode(', ', array_map($name, $service['countries']))],
            [$t['transfer'], $own['transfer']],
            [$t['retention'], $own['retention']],
            [$t['storage'], implode(', ', $stored)],
            [$t['privacyPolicy'], $service['privacyUrl']],
        ]);
    }

    /** @param array<array{string, string}> $rows label and value; the banner shows none without both */
    private static function lines(array $rows): string
    {
        $rows = array_filter($rows, static fn(array $row): bool => $row[0] !== '' && $row[1] !== '');

        return implode("\n", array_map(static fn(array $row): string => "$row[0]: $row[1]", $rows));
    }

    /** Where the note on France stands: before the second paragraph, as in the banner. A text of one's own may be no paragraph or go on in a list. */
    private static function secondParagraph(array $nodes): int
    {
        foreach ($nodes as $i => $node) {
            if ($i > 0 && is_array($node) && $node[0] === 'p') {
                return $i;
            }
        }

        return count($nodes);
    }

    /** @param list<string|array> $nodes a tree of RichText */
    private static function text(array $nodes): string
    {
        $text = '';
        foreach ($nodes as $node) {
            $text .= is_string($node) ? $node : match ($node[0]) {
                'br' => "\n",
                'a' => self::text($node[2]) . ($node[1] === RichText::OPEN_SETTINGS ? '' : " ($node[1])"),
                'li' => '- ' . trim(self::text($node[1])) . "\n",
                'p', 'ul' => "\n\n" . trim(self::text($node[1])) . "\n\n",
                default => self::text($node[1]),
            };
        }

        return trim((string) preg_replace('/\n{3,}/', "\n\n", $text));
    }
}

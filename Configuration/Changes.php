<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Configuration;

/**
 * What differs between two versions of a banner, and whether visitors should be asked again: when something they could not have
 * agreed to is new (a service, a purpose, a provider, a recipient or a country).
 */
final class Changes
{
    /**
     * @return array{changes: list<array{code: string, name: string}>, askAgain: bool}
     */
    public static function between(array $old, array $new): array
    {
        $changes = [];
        $askAgain = false;
        $add = static function (string $code, string $name = '') use (&$changes): void {
            $changes[] = ['code' => $code, 'name' => $name];
        };
        $language = $new['defaultLanguage'];
        $before = array_column($old['services'], null, 'id');
        $after = array_column($new['services'], null, 'id');
        $optional = array_flip(array_column(Compiler::optionalServices($new), 'id'));
        foreach ($after as $id => $service) {
            $name = $service['texts'][$language]['name'] ?: $id;
            if (!isset($before[$id])) {
                $add('serviceAdded', $name);
                $askAgain = $askAgain || isset($optional[$id]);
            } elseif (self::isMore($before[$id], $service)) {
                $add('serviceFacts', $name);
                $askAgain = $askAgain || isset($optional[$id]);
            } elseif ($before[$id] !== $service) {
                $add('service', $name);
            }
        }
        foreach (array_diff_key($before, $after) as $id => $service) {
            $add('serviceRemoved', ($service['texts'][$language]['name'] ?? '') ?: $id);
        }
        $before = array_column($old['categories'], null, 'id');
        $after = array_column($new['categories'], null, 'id');
        foreach ($after as $id => $category) {
            $name = $category['texts'][$language]['title'] ?: $id;
            if (!isset($before[$id])) {
                $add('categoryAdded', $name);
                $askAgain = $askAgain || !$category['required'];
            } elseif ($before[$id] !== $category) {
                $add('category', $name);
                $askAgain = $askAgain || ($before[$id]['required'] && !$category['required']);
            }
        }
        foreach (array_diff_key($before, $after) as $id => $category) {
            $add('categoryRemoved', ($category['texts'][$language]['title'] ?? '') ?: $id);
        }
        foreach ($new['texts'] as $code => $texts) {
            if (($old['texts'][$code] ?? null) !== $texts) {
                $add(isset($old['texts'][$code]) ? 'texts' : 'languageAdded', (string) $code);
            }
        }
        foreach (array_diff_key($old['texts'], $new['texts']) as $code => $texts) {
            $add('languageRemoved', (string) $code);
        }
        foreach (['operator', 'defaultLanguage', 'design', 'behaviour', 'regions', 'google', 'matomo', 'proof', 'code'] as $part) {
            if ($old[$part] !== $new[$part]) {
                $add($part);
            }
        }

        return ['changes' => $changes, 'askAgain' => $askAgain];
    }

    private static function isMore(array $old, array $new): bool
    {
        if ($old['category'] !== $new['category'] || $old['provider'] !== $new['provider'] || (!$old['profiles'] && $new['profiles']) || array_diff($new['countries'], $old['countries']) !== []) {
            return true;
        }
        foreach ($new['texts'] as $language => $texts) {
            if (isset($old['texts'][$language]) && ($old['texts'][$language]['purpose'] !== $texts['purpose'] || $old['texts'][$language]['recipients'] !== $texts['recipients'])) {
                return true;
            }
        }

        return false;
    }
}

<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Access;

use Piwik\Config;
use Piwik\Container\StaticContainer;
use Piwik\Piwik;
use Piwik\Plugin\Manager;
use Piwik\Settings\Storage\Backend\PluginSettingsTable;

/**
 * Own code and script addresses run on the website of the customer. They need the permission that Matomo Tag Manager asks for custom
 * HTML and JavaScript tags, including its switch that turns them off. Without the Tag Manager only super users have it.
 */
class CodeAccess
{
    private const TAG_MANAGER = 'TagManager';
    private const SETTING = 'restrictCustomTemplates';
    private const PARTS = ['categories', 'services'];
    /** a configuration without anything, to compare with */
    public const NOTHING = ['code' => [], 'categories' => [], 'services' => []];

    /** false: the Tag Manager's setting switched custom templates off, so no banner delivers own code. This stays so while the Tag Manager is not active. */
    public function isDelivered(): bool
    {
        try {
            if (!Manager::getInstance()->isPluginActivated(self::TAG_MANAGER)) {
                $fromFile = Config::getInstance()->{self::TAG_MANAGER};

                return ($fromFile[self::SETTING] ?? (new PluginSettingsTable(self::TAG_MANAGER, ''))->load()[self::SETTING] ?? '') !== 'disabled';
            }
            $settings = StaticContainer::get(\Piwik\Plugins\TagManager\SystemSettings::class);

            return $settings->restrictCustomTemplates->getValue() !== \Piwik\Plugins\TagManager\SystemSettings::CUSTOM_TEMPLATES_DISABLED;
        } catch (\Throwable $e) {
            return false;
        }
    }

    public function mayEdit(int $idSite): bool
    {
        return $this->isDelivered() && $this->hasPermission($idSite);
    }

    /** Without the switch: whoever has the permission may also remove code while it is switched off. */
    public function hasPermission(int $idSite): bool
    {
        if (Piwik::hasUserSuperUserAccess()) {
            return true;
        }
        if (!Manager::getInstance()->isPluginActivated(self::TAG_MANAGER)) {
            return false;
        }
        try {
            return StaticContainer::get(\Piwik\Plugins\TagManager\Input\AccessValidator::class)->hasUseCustomTemplatesCapability($idSite);
        } catch (\Throwable $e) {
            return false;
        }
    }

    /** Whether $new holds own code or a script address that $old does not hold at the same place. */
    public static function adds(array $old, array $new): bool
    {
        if (self::isMore($old['code'], $new['code'])) {
            return true;
        }
        foreach (self::PARTS as $part) {
            $before = array_column($old[$part], null, 'id');
            foreach ($new[$part] as $item) {
                $former = $before[$item['id']] ?? ['code' => [], 'scripts' => []];
                if (self::isMore($former['code'], $item['code']) || self::isMore($former['scripts'] ?? [], $item['scripts'] ?? [])) {
                    return true;
                }
            }
        }

        return false;
    }

    /**
     * Whether own code of $old no longer runs in $new as before: it can hold a check before a service starts. So that code is gone, or its service or category is
     * gone, has moved or no longer waits for a consent. Or a service has left the category whose code watches it, or no longer waits for a service with code, be it
     * directly or over others. The same for such a service or category that is gone: with the next change it could be back without the check. A service with script addresses must not lose its consent either. Which consent the signals for Google and Matomo follow is no
     * question of code: every admin decides that.
     *
     * @param array|null $published the last version that websites got; what is not in it and has no own code may go again. null: everything counts
     */
    public static function loses(array $old, array $new, ?array $published = null): bool
    {
        if (self::isMore($new['code'], $old['code'])) {
            return true;
        }
        $required = array_column($new['categories'], 'required', 'id');
        $wasRequired = array_column($old['categories'], 'required', 'id');
        $watched = array_column($old['categories'], 'code', 'id');
        $withCode = array_column(array_filter($old['services'], static fn(array $s): bool => $s['code'] !== [] || $watched[$s['category']] !== []), 'id');
        $needed = self::needed($old);
        $stillNeeded = self::needed($new);
        foreach (self::PARTS as $part) {
            $after = array_column($new[$part], null, 'id');
            foreach ($old[$part] as $item) {
                $now = $after[$item['id']] ?? null;
                if ($now !== null && (self::isMore($now['code'], $item['code']) || self::isMore($now['scripts'] ?? [], $item['scripts'] ?? []))) {
                    return true;
                }
                $category = $item['category'] ?? $item['id'];
                if ($now === null) {
                    $isChecked = ($old['code'] !== [] && !$wasRequired[$category]) || ($part === 'services' && ($watched[$category] !== [] || array_intersect($needed[$item['id']], $withCode) !== []));
                    $isKnown = $published === null || in_array($item['id'], array_column($published[$part], 'id'), true);
                    if ($item['code'] !== [] || ($isChecked && $isKnown)) {
                        return true;
                    }
                    continue;
                }
                $next = $now['category'] ?? $now['id'];
                $moved = $next !== $category;
                $opened = $required[$next] && !$wasRequired[$category];
                if (($moved && ($item['code'] !== [] || $watched[$category] !== [])) || ($opened && ($item['code'] !== [] || ($item['scripts'] ?? []) !== [] || $old['code'] !== []))) {
                    return true;
                }
                if ($part === 'services' && array_intersect(array_diff($needed[$item['id']], $stillNeeded[$item['id']]), $withCode) !== []) {
                    return true;
                }
            }
        }

        return false;
    }

    /** @return array<string, string[]> for every service all services it waits for, over any number of steps */
    private static function needed(array $config): array
    {
        $direct = array_column($config['services'], 'dependsOn', 'id');
        $all = [];
        foreach ($direct as $id => $next) {
            $found = [];
            while ($next !== []) {
                $one = array_pop($next);
                if (!isset($found[$one])) {
                    $found[$one] = true;
                    $next = array_merge($next, $direct[$one] ?? []);
                }
            }
            $all[$id] = array_keys($found);
        }

        return $all;
    }

    /** Whether $b holds an entry that $a does not hold. */
    private static function isMore(array $a, array $b): bool
    {
        foreach ($b as $key => $value) {
            if (is_int($key) ? !in_array($value, $a, true) : ($a[$key] ?? null) !== $value) {
                return true;
            }
        }

        return false;
    }
}

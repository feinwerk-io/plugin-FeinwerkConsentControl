<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Region;

use Piwik\Container\StaticContainer;
use Piwik\Plugin\Manager;
use Piwik\Plugins\FeatureFlags\FeatureFlagManager;
use Piwik\Policy\CnilPolicy;
use Piwik\Policy\PolicyManager;
use Piwik\Settings\Interfaces\PolicyComparisonInterface;

/** How Matomo itself is set up to measure a website: under the conditions of the CNIL or not, and with "hybrid tracking" (Matomo 6.1) or not. */
class Measuring
{
    // Matomo 6.1 and later
    private const HYBRID = 'Piwik\\Plugins\\PrivacyManager\\Settings\\ConsentAwareAnalytics';
    private const HYBRID_FEATURE = 'Piwik\\Plugins\\PrivacyManager\\FeatureFlags\\HybridTracking';

    /**
     * Every setting the CNIL asks for is in force for this website. Matomo has one switch for all of them, but newer versions can also enforce each one or leave it out,
     * and then the switch says nothing. Whatever cannot be told: no.
     */
    public function isExempt(int $idSite): bool
    {
        try {
            $settings = self::settings($idSite);
            foreach ($settings as $setting) {
                if (!$setting::isCompliant(CnilPolicy::class, $idSite)) {
                    return false;
                }
            }

            return $settings !== [];
        } catch (\Throwable $e) {
            return false;
        }
    }

    /**
     * The settings of Matomo and its plugins that the CNIL asks for. While it tracks, Matomo loads only some of its plugins and would miss the settings of the others.
     *
     * @return array<class-string<PolicyComparisonInterface<mixed>>>
     */
    public static function settings(int $idSite): array
    {
        $found = PolicyManager::getAllControlledSettings(CnilPolicy::class, $idSite);
        foreach (Manager::getInstance()->getActivatedPluginsFromConfig() as $plugin) {
            foreach (glob(Manager::getPluginDirectory($plugin) . '/Settings/*.php') ?: [] as $file) {
                $class = "Piwik\\Plugins\\$plugin\\Settings\\" . basename($file, '.php');
                if (is_a($class, PolicyComparisonInterface::class, true) && !(new \ReflectionClass($class))->isAbstract() && $class::isControlledBySpecificPolicy(CnilPolicy::class, $idSite)) {
                    $found[] = $class;
                }
            }
        }

        return array_values(array_unique($found));
    }

    /** Matomo measures visitors who have agreed without the limits that the CNIL sets for the others. Read from the cache of the tracker. */
    public function isHybrid(int $idSite): bool
    {
        $isMeasured = [self::HYBRID, 'isMeasuredForSite'];

        return is_callable($isMeasured) && $isMeasured($idSite);
    }

    /** A superuser can switch hybrid tracking on. Matomo 6.1 has it, but offers it only once this feature is released there. */
    public function offersHybrid(): bool
    {
        return class_exists(self::HYBRID)
            && (!class_exists(self::HYBRID_FEATURE) || StaticContainer::get(FeatureFlagManager::class)->isFeatureActive(self::HYBRID_FEATURE));
    }
}

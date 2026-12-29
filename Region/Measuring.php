<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Region;

use Piwik\Container\StaticContainer;
use Piwik\Log\LoggerInterface;
use Piwik\Piwik;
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

    /** Another plugin wants to know what each visitor of this website has allowed: then the banner says so with the requests that Matomo gets anyway. */
    public function wantsChoices(int $idSite): bool
    {
        /** @var mixed $isWanted */
        $isWanted = false;
        /**
         * Triggered when a banner is published or written again, and for the text for the privacy policy. Whoever sets $isWanted to true gets the parameter "fwccv" in the
         * requests of Matomo's tracker on this website: BANNER~VERSION~KIND~SERVICES~NOW. BANNER: its public ID. KIND: "a" (all allowed), "s" (a selection) or "0"
         * (nothing allowed: refused and undecided look the same). SERVICES: those of a selection, separated by commas. NOW: 1 when the visitor decided at this visit.
         * After a decision comes a request of its own with "ping=1". It can carry the page performance values of Matomo ("pf_..."), which the tracker sends only once:
         * whoever ends that request early hands them on first. An empty "fwccv" takes back what was said at this visit, because the visitor is now measured without consent.
         * Call Publisher::writeAll() when the answer changes.
         *
         * @param bool &$isWanted
         * @param int $idSite
         */
        return self::ask('FeinwerkConsentControl.wantsChoices', [&$isWanted, $idSite]) && $isWanted;
    }

    /**
     * Another plugin wants Feinwerk Conversions API to hear for which advertising networks a visitor has agreed.
     *
     * @param array<array{id: string, template: string}> $services of a banner
     * @return array<string, string>|null the name of the network by service; null: nobody wants it
     */
    public function conversionNames(int $idSite, array $services): ?array
    {
        /** @var mixed $names */
        $names = null;
        /**
         * Triggered when a banner is published or written again, and when somebody looks up what the banners report. Whoever makes $names an array makes the banner push {event: "fwcapi_consent", fwcapi_consent: {NAME: true or
         * false}} to window._mtm after each decision, and at the start of a page when there is one. NAME is true when all its services are allowed, no callback of the website has stopped one of them, and
         * Matomo measures this visitor for more than the count under the exemption for France. When the visitor takes back the consent to Matomo and Matomo then sends nothing more, the banner calls
         * Matomo.FeinwerkConversionsApi.setConsent() instead, before that. A service that is always on gets no name. Where the banner tells Google Consent Mode, it says
         * "google" even if no service has this name, and only true when Consent Mode hears it for ad_storage and ad_user_data too. Call Publisher::writeAll() when the answer changes.
         *
         * @param array<string, string>|null &$names null: nobody wants it. Otherwise the name in Conversions API ("google", "meta", ...: small letters, digits and "_") by the ID of the service; the banner takes the first 20
         * @param int $idSite
         * @param array<string, string> $templates the ID of the template of each service without its version ("google-ads"), "" for one without; by the ID of the service
         */
        $isAnswered = self::ask('FeinwerkConsentControl.conversionNames', [&$names, $idSite, array_map(static fn(string $t): string => explode(':', $t)[0], array_column($services, 'template', 'id'))]);

        return $isAnswered && is_array($names) ? $names : null; // half an answer could say yes for a network without one of its services
    }

    /** Another plugin that fails must not keep a banner from being checked, published or written again. false: it has failed */
    private static function ask(string $event, array $parameters): bool
    {
        try {
            Piwik::postEvent($event, $parameters);

            return true;
        } catch (\Throwable $e) {
            StaticContainer::get(LoggerInterface::class)->error('Consent Control: a plugin has failed to answer {event}: {message}', ['event' => $event, 'message' => $e->getMessage()]);

            return false;
        }
    }

    /** A superuser can switch hybrid tracking on. Matomo 6.1 has it, but offers it only once this feature is released there. */
    public function offersHybrid(): bool
    {
        return class_exists(self::HYBRID)
            && (!class_exists(self::HYBRID_FEATURE) || StaticContainer::get(FeatureFlagManager::class)->isFeatureActive(self::HYBRID_FEATURE));
    }
}

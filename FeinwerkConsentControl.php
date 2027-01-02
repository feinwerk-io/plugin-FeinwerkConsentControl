<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl;

use Piwik\Container\StaticContainer;
use Piwik\Option;
use Piwik\Piwik;
use Piwik\Plugins\FeinwerkConsentControl\Feedback\PluginFeedback;
use Piwik\Plugins\FeinwerkConsentControl\Publish\Files;
use Piwik\Plugins\FeinwerkConsentControl\Publish\Publisher;
use Piwik\Plugins\FeinwerkConsentControl\Region\Measuring;
use Piwik\Plugins\FeinwerkConsentControl\Store\BannerStore;
use Piwik\Plugins\FeinwerkConsentControl\Store\Schema;
use Piwik\Plugins\FeinwerkConsentControl\Tracker\CheckHandler;
use Piwik\Plugins\FeinwerkConsentControl\Tracker\DecisionProcessor;
use Piwik\Plugins\FeinwerkConsentControl\Tracker\RegionHandler;
use Piwik\Plugins\FeinwerkConsentControl\Ui\ClientTexts;
use Piwik\Settings\Plugin\SystemSettings;

class FeinwerkConsentControl extends \Piwik\Plugin
{
    public function registerEvents()
    {
        // Matomo leaves the plugin out with an older PHP, but one of its daily tasks loads it all the same. Then a later task would call what is listed here, and this PHP cannot read it.
        if (version_compare(PHP_VERSION, '8.1.0', '<')) {
            return [];
        }

        return [
            'AssetManager.getJavaScriptFiles' => 'getJavaScriptFiles',
            'AssetManager.getStylesheetFiles' => 'getStylesheetFiles',
            'Translate.getClientSideTranslationKeys' => 'getClientSideTranslationKeys',
            'Db.getTablesInstalled' => 'getTablesInstalled',
            'UsersManager.deleteUser' => 'onUserDeleted',
            'SitesManager.deleteSite.end' => 'onSiteDeleted',
            'Updater.componentUpdated' => 'onComponentUpdated',
            'SystemSettings.updated' => 'onSettingsSaved',
            'PluginManager.pluginActivated' => 'onPluginSwitched',
            'PluginManager.pluginDeactivated' => 'onPluginSwitched',
            // also makes Matomo load the plugin in tracking requests
            'Tracker.Cache.getSiteAttributes' => 'addToTrackerCache',
            // after the plugins that handle sets of requests and queues
            'Tracker.newHandler' => ['function' => 'answerBanner', 'after' => true],
            'PrivacyManager.consentAwareAnalyticsUpdated' => 'onHybridSwitched',
        ];
    }

    public function isTrackerPlugin()
    {
        return true;
    }

    public function install()
    {
        Schema::create();
    }

    public function uninstall()
    {
        try {
            foreach (Schema::publicIds() as $publicId) {
                $this->deleteFile(Files::name($publicId));
                $this->deleteFile(Files::name($publicId, true));
            }
        } catch (\Throwable $e) {
            // the tables go in any case
        }
        Schema::drop();
        Option::deleteLike(PluginFeedback::THROTTLE_OPTION_PREFIX . '%');
    }

    private function deleteFile(string $name): void
    {
        try {
            (new Files())->delete($name);
        } catch (\Throwable $e) {
            // it is gone, only somebody who wanted to hear of it has failed: the next one
        }
    }

    public function getJavaScriptFiles(&$files): void
    {
        $files[] = 'plugins/FeinwerkConsentControl/javascripts/connectorinstaller.js';
    }

    public function getStylesheetFiles(&$files): void
    {
        foreach (['connectorinstaller.css', 'feedback.less', 'ui.css', 'editor.css'] as $file) {
            $files[] = "plugins/FeinwerkConsentControl/stylesheets/$file";
        }
    }

    public function getClientSideTranslationKeys(&$keys): void
    {
        foreach (ClientTexts::keys((string) Piwik::getModule()) as $key) {
            $keys[] = $key;
        }
    }

    /** The times of a user's feedback votes go with the user. */
    public function onUserDeleted($login): void
    {
        Option::deleteLike(PluginFeedback::userOptionPattern((string) $login));
    }

    public function getTablesInstalled(&$allTablesInstalled)
    {
        foreach (Schema::tables() as $table) {
            $allTablesInstalled[] = Schema::table($table);
        }
    }

    public function onSiteDeleted($idSite): void
    {
        StaticContainer::get(Banners::class)->deleteSite((int) $idSite);
    }

    /** Matomo reports every new version of a plugin here, also one without an update file. */
    public function onComponentUpdated($name): void
    {
        if ($name === 'FeinwerkConsentControl') {
            $this->writeFiles();
        }
    }

    /** A new release can bring a new banner script. The published texts and settings stay as they are. */
    private function writeFiles(): void
    {
        try {
            StaticContainer::get(Publisher::class)->writeAll();
        } catch (\Throwable $e) {
            // Matomo's own work must never fail because of a banner; the daily task writes the files again
        }
    }

    /** The Tag Manager's switch for custom templates also counts for own code of banners, and at once. */
    public function onSettingsSaved($settings): void
    {
        if ($settings instanceof SystemSettings) {
            $this->onPluginSwitched($settings->getPluginName());
        }
    }

    public function onPluginSwitched($plugin): void
    {
        if ($plugin === 'TagManager') {
            $this->writeFiles();
        }
    }

    public function addToTrackerCache(&$content, $idSite): void
    {
        try {
            $content[DecisionProcessor::CACHE_KEY] = StaticContainer::get(BannerStore::class)->forTracker((int) $idSite);
            $content[DecisionProcessor::CACHE_KEY_READ] = time();
        } catch (\Throwable $e) {
            $content[DecisionProcessor::CACHE_KEY] = [];
        }
        // without a live banner nobody asks
        $content[RegionHandler::CACHE_KEY] = $content[DecisionProcessor::CACHE_KEY] !== [] && StaticContainer::get(Measuring::class)->isExempt((int) $idSite);
    }

    /** A banner asks which of its exceptions count for this visitor, or for the script that checks the website. */
    public function answerBanner(&$handler): void
    {
        if (RegionHandler::isAsked()) {
            $handler = new RegionHandler();
        } elseif (CheckHandler::isAsked()) {
            $handler = new CheckHandler();
        }
    }

    /** The banner tells Matomo of a consent only where that changes what Matomo measures, so the files know it. */
    public function onHybridSwitched(): void
    {
        $this->writeFiles();
    }
}

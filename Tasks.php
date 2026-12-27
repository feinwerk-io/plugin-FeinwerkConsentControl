<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl;

use Piwik\Container\StaticContainer;
use Piwik\Plugins\FeinwerkConsentControl\Publish\Publisher;
use Piwik\Plugins\FeinwerkConsentControl\Store\BannerStore;
use Piwik\Plugins\FeinwerkConsentControl\Store\DecisionStore;

class Tasks extends \Piwik\Plugin\Tasks
{
    private const SECONDS = 120;

    public function schedule()
    {
        $this->daily('deleteOldDecisions', null, self::LOWEST_PRIORITY);
        $this->daily('writeFiles', null, self::LOWEST_PRIORITY);
    }

    /** Repairs what an update of the plugin, a move to another server or a lost file has left behind. Files that are right stay untouched. */
    public function writeFiles(): void
    {
        StaticContainer::get(Publisher::class)->writeAll();
    }

    /** Deletes the records whose retention period is over, and deleted banners after the last of them. */
    public function deleteOldDecisions(): void
    {
        StaticContainer::get(DecisionStore::class)->deleteOld(self::SECONDS);
        StaticContainer::get(BannerStore::class)->purge();
    }
}

<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Template\Trigger;

use Piwik\Plugins\FeinwerkConsentControl\TagManager\Choices;
use Piwik\Plugins\TagManager\Template\Trigger\BaseTrigger;
use Piwik\Settings\FieldConfig;

class FwConsentRevokedTrigger extends BaseTrigger
{
    public function getCategory()
    {
        return self::CATEGORY_USER_ENGAGEMENT;
    }

    public function getIcon()
    {
        return 'plugins/FeinwerkConsentControl/images/tag.svg';
    }

    public function getParameters()
    {
        return [$this->makeSetting('target', '', FieldConfig::TYPE_STRING, [Choices::class, 'target'](...))];
    }
}

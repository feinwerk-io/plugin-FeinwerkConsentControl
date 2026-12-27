<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Template\Variable;

use Piwik\Plugins\FeinwerkConsentControl\TagManager\Choices;
use Piwik\Plugins\TagManager\Template\Variable\BaseVariable;
use Piwik\Settings\FieldConfig;

class FwConsentStateVariable extends BaseVariable
{
    public function getCategory()
    {
        return self::CATEGORY_UTILITIES;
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

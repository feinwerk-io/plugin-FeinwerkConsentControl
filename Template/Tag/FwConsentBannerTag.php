<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Template\Tag;

use Piwik\Container\StaticContainer;
use Piwik\Piwik;
use Piwik\Plugins\FeinwerkConsentControl\Publish\EmbedCode;
use Piwik\Plugins\FeinwerkConsentControl\TagManager\Choices;
use Piwik\Plugins\FeinwerkConsentControl\TagManager\Containers;
use Piwik\Plugins\TagManager\Template\Tag\BaseTag;
use Piwik\Settings\FieldConfig;

class FwConsentBannerTag extends BaseTag
{
    private const BANNERS = "'fwConsentBanners'";
    private const LOCK = "'fwConsentLock'";

    public function getCategory()
    {
        return Piwik::translate('TagManager_ConsentManagement');
    }

    public function getIcon()
    {
        return 'plugins/FeinwerkConsentControl/images/tag.svg';
    }

    /**
     * A date range or a limit would leave the website locked without a banner that could ask. This hides the fields. Through the API a tag can still get them: then the
     * locks stay on, and the banner is missing.
     */
    public function hasAdvancedSettings()
    {
        return false;
    }

    public function getParameters()
    {
        return [$this->makeSetting('banner', '', FieldConfig::TYPE_STRING, [Choices::class, 'banner'](...))];
    }

    public function loadTemplate($context, $entity)
    {
        $template = parent::loadTemplate($context, $entity);
        if (!$template) {
            return $template;
        }
        $banners = empty($entity['id']) ? [] : StaticContainer::get(Containers::class)->banners((int) $entity['id']);

        return strtr($template, [
            self::BANNERS => json_encode($banners ?: new \stdClass(), JSON_HEX_TAG | JSON_HEX_AMP | JSON_UNESCAPED_SLASHES),
            self::LOCK => EmbedCode::matomoLock(),
        ]);
    }
}

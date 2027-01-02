<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Check;

use Piwik\Plugins\FeinwerkConsentControl\Configuration\ConfigValidator;
use Piwik\Plugins\FeinwerkConsentControl\Publish\FileContent;
use Piwik\Plugins\FeinwerkConsentControl\Store\BannerStore;

/** The script that checks a page, with what it compares the page with. */
class CheckScript
{
    public function __construct(private readonly BannerStore $store)
    {
    }

    /**
     * @param array{idSite: int, idBanner: int, language: string, openedFrom: string, seconds: int} $asked from Mark::read()
     * @return string empty while the banner is not published
     */
    public function of(array $asked): string
    {
        $banner = $this->store->find($asked['idSite'], $asked['idBanner']);
        $version = $banner === null || $banner['liveVersion'] === 0 ? null : $this->store->findVersion($asked['idBanner'], $banner['liveVersion']);
        if ($version === null) {
            return '';
        }
        $script = (string) @file_get_contents(dirname(__DIR__) . '/javascripts/dist/check.js');
        if ($script === '') {
            throw new \RuntimeException('javascripts/dist/check.js of the plugin is missing or cannot be read');
        }

        $language = $asked['language'];

        return FileContent::check($script, Comparison::of($banner, $version['version'], ConfigValidator::normalize($version['config']), $language)
            + ['language' => $language, 'openedFrom' => $asked['openedFrom'], 'seconds' => $asked['seconds'], 'texts' => CheckTexts::in($language)]);
    }
}

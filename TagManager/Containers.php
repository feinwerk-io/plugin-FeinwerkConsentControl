<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\TagManager;

use Piwik\Access;
use Piwik\Common;
use Piwik\Container\StaticContainer;
use Piwik\Context;
use Piwik\Db;
use Piwik\Log\LoggerInterface;
use Piwik\Plugin\Manager;
use Piwik\Plugins\FeinwerkConsentControl\Configuration\ConfigValidator;
use Piwik\Plugins\FeinwerkConsentControl\Configuration\InvalidConfig;
use Piwik\Plugins\FeinwerkConsentControl\Publish\EmbedCode;
use Piwik\Plugins\FeinwerkConsentControl\Publish\Files;
use Piwik\Plugins\FeinwerkConsentControl\Store\BannerStore;

/** What the containers of Matomo Tag Manager hold about the banners. */
class Containers
{
    public function __construct(private readonly BannerStore $store, private readonly Files $files, private readonly LoggerInterface $logger)
    {
    }

    /**
     * Writes the released containers of a website again: they hold the address of the live banners and what is locked before a banner
     * has loaded. One that fails does not stop the others.
     *
     * @return string[] names of the containers that could not be written
     */
    public function regenerate(int $idSite): array
    {
        if (!Manager::getInstance()->isPluginActivated('TagManager')) {
            return [];
        }
        $failed = [];
        try {
            Access::doAsSuperUser(function () use ($idSite, &$failed): void {
                $model = StaticContainer::get(\Piwik\Plugins\TagManager\Model\Container::class);
                foreach ($model->getActiveContainersInfo() as $container) {
                    if ((int) $container['idsite'] !== $idSite) {
                        continue;
                    }
                    try {
                        Context::changeIdSite($idSite, static fn() => $model->generateContainer($idSite, $container['idcontainer']));
                    } catch (\Throwable $e) {
                        $failed[] = (string) ($model->getContainer($idSite, $container['idcontainer'])['name'] ?? $container['idcontainer']);
                        $this->warn($idSite, $e);
                    }
                }
            });
        } catch (\Throwable $e) {
            $failed[] = 'Matomo Tag Manager';
            $this->warn($idSite, $e);
        }

        return $failed;
    }

    private function warn(int $idSite, \Throwable $e): void
    {
        $this->logger->warning('Consent Control: a container of website {id} could not be written: {message}', ['id' => $idSite, 'message' => $e->getMessage()]);
    }

    /**
     * For the banner tag: the banners of the website the tag belongs to, because one container can have several banner tags but holds
     * the template only once. Never those of another website: its banner may bring own code that nobody has allowed for this one.
     * A banner that is not live has no address, but it still locks what it locked last or is going to lock.
     *
     * @return array<string, array{url: string, google: ?array, matomo: ?string}> by public id
     */
    public function banners(int $idTag): array
    {
        $idSite = (int) Db::fetchOne('SELECT idsite FROM ' . Common::prefixTable('tagmanager_tag') . ' WHERE idtag = ?', [$idTag]);
        $result = [];
        foreach ($idSite > 0 ? $this->store->forSite($idSite) : [] as $banner) {
            $config = $banner['newest']['config'] ?? $banner['draft'];
            if ($config === null) {
                continue;
            }
            try {
                $result[$banner['publicId']] = ['url' => $banner['liveVersion'] > 0 ? $this->files->url($banner['matomoUrl'], $banner['publicId']) : ''] + EmbedCode::locks(ConfigValidator::normalize($config));
            } catch (InvalidConfig $e) {
                // the tag locks everything for a banner it does not know, and the other banners still work
                $this->warn($idSite, $e);
            }
        }

        return $result;
    }
}

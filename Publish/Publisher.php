<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Publish;

use Piwik\Log\LoggerInterface;
use Piwik\Plugins\FeinwerkConsentControl\Access\CodeAccess;
use Piwik\Plugins\FeinwerkConsentControl\Configuration\Compiler;
use Piwik\Plugins\FeinwerkConsentControl\Configuration\ConfigValidator;
use Piwik\Plugins\FeinwerkConsentControl\Region\Measuring;
use Piwik\Plugins\FeinwerkConsentControl\Store\BannerStore;

/** Writes the files of published banners. */
class Publisher
{
    public function __construct(
        private readonly BannerStore $store,
        private readonly Files $files,
        private readonly CodeAccess $code,
        private readonly Measuring $measuring,
        private readonly LoggerInterface $logger
    ) {
    }

    /**
     * The configuration for the banner script, also for the preview (version 0).
     *
     * @param array $banner with matomoUrl, the address its files are loaded from
     */
    public function compile(array $banner, int $version, int $askRevision, array $config): array
    {
        return Compiler::compile($config, [
            'id' => $banner['publicId'],
            'version' => $version,
            'askRevision' => $askRevision,
            'idSite' => $banner['idSite'],
            'endpoint' => $banner['matomoUrl'] . 'matomo.php',
            // the number keeps browsers from using the code of an older version
            'codeUrl' => $this->files->url($banner['matomoUrl'], $banner['publicId'], true) . '?v=' . $version,
            'hybrid' => $this->measuring->isHybrid($banner['idSite']),
            'visits' => $this->measuring->wantsChoices($banner['idSite']),
            'conversions' => $version === 0 ? null : $this->measuring->conversionNames($banner['idSite'], $config['services']), // the preview tells nobody
        ], $this->code->isDelivered());
    }

    /**
     * What the banners that are online tell Feinwerk Conversions API about a visitor, see the event FeinwerkConsentControl.conversionNames.
     *
     * @return array<int, array{name: string, needed: array<string, string[]>, hasGoogleConsentMode: bool}> by the ID of the banner. needed: the services and categories that a visitor has to allow,
     *         by the name in Conversions API. An empty one among them: the banner always says no. hasGoogleConsentMode: Google Consent Mode also hears whether advertising is allowed
     */
    public function conversions(int $idSite): array
    {
        $result = [];
        foreach ($this->store->forSite($idSite) as $banner) {
            if ($banner['liveVersion'] > 0 && is_array($banner['newest']['config'] ?? null)) {
                $config = ConfigValidator::normalize($banner['newest']['config']); // the version that is online is always the newest one
                $result[$banner['idBanner']] = [
                    'name' => $banner['name'],
                    'needed' => $needed = Compiler::conversions($config, $this->measuring->conversionNames($idSite, $config['services'])),
                    'hasGoogleConsentMode' => $config['google']['enabled'] && !in_array('', $needed['google'] ?? [''], true),
                ];
            }
        }

        return $result;
    }

    /** Writes the files of the live version. The banner itself comes last: it refers to the code. */
    public function write(array $banner): void
    {
        $version = $this->store->findVersion($banner['idBanner'], $banner['liveVersion']);
        if ($version === null) {
            throw new \RuntimeException("Banner {$banner['idBanner']} has no version {$banner['liveVersion']}");
        }
        // a version of an older release gets the parts that are new since then
        $config = ConfigValidator::normalize($version['config']);
        $code = $this->code->isDelivered() ? FileContent::code($banner['publicId'], $version['version'], $config) : '';
        $runtime = (string) @file_get_contents(dirname(__DIR__) . '/javascripts/dist/fwcc.js');
        if ($runtime === '') {
            throw new \RuntimeException('javascripts/dist/fwcc.js of the plugin is missing or cannot be read');
        }
        $content = FileContent::banner($runtime, $this->compile($banner, $version['version'], $version['askRevision'], $config));
        if ($code !== '') {
            $this->files->write(Files::name($banner['publicId'], true), $code);
        }
        $this->files->write(Files::name($banner['publicId']), $content);
        if ($code === '') {
            $this->files->delete(Files::name($banner['publicId'], true));
        }
    }

    /**
     * Brings the files in line with what the database says now: somebody may have published the banner or taken it offline meanwhile.
     *
     * @return bool whether the banner is live
     */
    public function refresh(int $idSite, int $idBanner, string $publicId): bool
    {
        return $this->store->exclusively($idBanner, function () use ($idSite, $idBanner, $publicId): bool {
            $banner = $this->store->find($idSite, $idBanner);
            if ($banner === null || $banner['liveVersion'] === 0) {
                $this->remove($publicId);

                return false;
            }
            $this->write($banner);

            return true;
        });
    }

    public function remove(string $publicId): void
    {
        $this->files->delete(Files::name($publicId));
        $this->files->delete(Files::name($publicId, true));
    }

    /**
     * Writes all published banners again: after an update of the plugin (a new banner script), after a change of the setting for own
     * code or on a new server. The address of Matomo in them changes only when somebody publishes the banner again.
     *
     * @param int|null $idSite only those of this website
     * @return array{written: int, failed: int}
     */
    public function writeAll(?int $idSite = null): array
    {
        $result = ['written' => 0, 'failed' => 0];
        foreach ($this->store->published() as $entry) {
            if ($idSite !== null && $entry['idSite'] !== $idSite) {
                continue;
            }
            try {
                $result['written'] += (int) $this->refresh($entry['idSite'], $entry['idBanner'], $entry['publicId']);
            } catch (\Throwable $e) {
                $result['failed']++;
                $this->logger->error('Consent Control: the file of banner {id} could not be written: {message}', ['id' => $entry['idBanner'], 'message' => $e->getMessage()]);
            }
        }

        return $result;
    }
}

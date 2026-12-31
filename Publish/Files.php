<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Publish;

use Piwik\Container\StaticContainer;
use Piwik\Filesystem;
use Piwik\Piwik;
use Piwik\SettingsPiwik;

/**
 * Where the files of the banners are and how they get there. While the plugin is switched off or being removed, Matomo does not know its
 * configuration: then the entries it would fall back to count, so the files are still found. An uninstall uses this class, also with a version of PHP that is too old for the plugin, so PHP 7.2
 * can read it.
 */
class Files
{
    private const STORAGE = 'TagManagerContainerStorageDir';
    private const WEB = 'TagManagerContainerWebDir';
    public const DIR = 'FeinwerkConsentControl.storageDir';
    public const WEB_DIR = 'FeinwerkConsentControl.webDir';
    public const PREFIX = 'fwcc_';

    /** @var object|null */
    private $container;

    /** @param object|null $container with has() and get(); null: Matomo's */
    public function __construct($container = null)
    {
        $this->container = $container;
    }

    private function folder(string ...$entries): string
    {
        $container = $this->container ?? StaticContainer::getContainer();
        foreach ($entries as $entry) {
            if ($container->has($entry)) {
                return trim($container->get($entry), '/');
            }
        }

        return 'js';
    }

    public static function name(string $publicId, bool $code = false): string
    {
        return self::PREFIX . $publicId . ($code ? '_code' : '') . '.js';
    }

    public function directory(): string
    {
        return PIWIK_DOCUMENT_ROOT . '/' . $this->folder(self::DIR, self::STORAGE);
    }

    public function isWritable(): bool
    {
        return is_writable($this->directory());
    }

    /** The address of a file for websites. */
    public function url(string $matomoUrl, string $publicId, bool $code = false): string
    {
        return $matomoUrl . $this->folder(self::WEB_DIR, self::WEB, self::DIR, self::STORAGE) . '/' . self::name($publicId, $code);
    }

    /**
     * The address under which somebody has opened Matomo right now. Only for what this person sees or publishes: every request, also one without login, sets the
     * address that scheduled tasks and the console would get here, and who may choose it could bring a foreign script to the websites. What is live
     * uses the address its publisher had.
     */
    public static function matomoUrl(): string
    {
        return rtrim((string) SettingsPiwik::getPiwikUrl(), '/') . '/';
    }

    /** Writes a file beside the old one and swaps them, so nobody ever gets half a file. */
    public function write(string $name, string $content): void
    {
        $path = $this->directory() . '/' . $name;
        if (is_file($path) && @file_get_contents($path) === $content) {
            return;
        }
        Filesystem::mkdir($this->directory());
        $temporary = $path . '.' . bin2hex(random_bytes(6)) . '.tmp';
        if (@file_put_contents($temporary, $content) !== strlen($content) || !@rename($temporary, $path)) {
            @unlink($temporary);
            throw new \RuntimeException(Piwik::translate('FeinwerkConsentControl_ErrorFileNotWritten', [$path]));
        }

        /**
         * A file of a banner has changed or is gone: for installations that copy the files to other servers.
         *
         * @param string $path the full path of the file
         */
        Piwik::postEvent('FeinwerkConsentControl.fileChanged', [$path]);
    }

    public function delete(string $name): void
    {
        $path = $this->directory() . '/' . $name;
        if (is_file($path)) {
            Filesystem::deleteFileIfExists($path);
            Piwik::postEvent('FeinwerkConsentControl.fileChanged', [$path]);
        }
    }
}

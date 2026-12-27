<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Commands;

use Piwik\Container\StaticContainer;
use Piwik\Plugin\ConsoleCommand;
use Piwik\Plugins\FeinwerkConsentControl\Publish\Publisher;

/** Writes the files of all published banners again, for example on a new server. */
class Regenerate extends ConsoleCommand
{
    protected function configure()
    {
        $this->setName('feinwerkconsentcontrol:regenerate');
        $this->setDescription('Writes the JavaScript files of all published consent banners again. The published texts and settings stay as they are.');
    }

    protected function doExecute(): int
    {
        $result = StaticContainer::get(Publisher::class)->writeAll();
        $this->getOutput()->writeln(sprintf('%d banner(s) written, %d failed.', $result['written'], $result['failed']));

        return $result['failed'] === 0 ? self::SUCCESS : self::FAILURE;
    }
}

<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Diagnostic;

use Piwik\Piwik;
use Piwik\Plugins\Diagnostics\Diagnostic\Diagnostic;
use Piwik\Plugins\Diagnostics\Diagnostic\DiagnosticResult;
use Piwik\Plugins\FeinwerkConsentControl\Publish\Files;

/** Administration > Diagnostic > System Check: whether Matomo can write the files of the banners. */
class FileCheck implements Diagnostic
{
    public function __construct(private readonly Files $files)
    {
    }

    /** @return DiagnosticResult[] */
    public function execute()
    {
        $label = Piwik::translate('FeinwerkConsentControl_DiagnosticFiles');
        if ($this->files->isWritable()) {
            return [DiagnosticResult::singleResult($label, DiagnosticResult::STATUS_OK)];
        }
        $directory = htmlspecialchars($this->files->directory(), ENT_QUOTES, 'UTF-8');

        return [DiagnosticResult::singleResult($label, DiagnosticResult::STATUS_WARNING, Piwik::translate('FeinwerkConsentControl_DiagnosticFilesHelp', ["<code>$directory</code>"]))];
    }
}

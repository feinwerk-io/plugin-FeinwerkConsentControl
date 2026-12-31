<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Feedback;

use Piwik\Piwik;
use Piwik\Plugins\FeinwerkConsentControl\ConnectorInstaller\ConnectorInstaller;
use Piwik\Plugins\FeinwerkConsentControl\Ui\ClientTexts;

/**
 * The form for a report on pages of another Feinwerk plugin, such as the reports of Consent Control Pro. That plugin gives the texts to Matomo's page
 * (textKeys() in the event Translate.getClientSideTranslationKeys) and data() to window.FeinwerkConsentControl.openReport(). Everything else is the same as
 * in the editor: sendReport() checks, limits and sends.
 */
final class ReportForm
{
    /**
     * @param string $supportUrl the contact page the form names for help
     * @param bool|null $isOn null: as set in config.ini.php
     * @return array{along: array<string, ?string>, names: array<string, string>, privacyUrl: string, supportUrl: string}|null null: nobody can send a report
     *                                                                                                    from this page, so only the contact page is left
     */
    public static function data(string $supportUrl, ?bool $isOn = null): ?array
    {
        if (!self::isOffered($isOn)) {
            return null;
        }
        $along = PluginReport::here();
        $code = (string) $along['language'];
        $name = Piwik::translate("Intl_Language_$code");

        return [
            'along' => $along,
            'names' => $name === "Intl_Language_$code" ? [] : [$code => $name],
            'privacyUrl' => PluginReport::privacyUrl(ConnectorInstaller::pageLanguage()),
            'supportUrl' => $supportUrl,
        ];
    }

    /** @return string[] translation keys the form needs in the browser; none where it is not offered */
    public static function textKeys(?bool $isOn = null): array
    {
        return self::isOffered($isOn) ? ClientTexts::ofReportForm() : [];
    }

    private static function isOffered(?bool $isOn): bool
    {
        return ($isOn ?? PluginFeedback::enabled()) && !Piwik::isUserIsAnonymous();
    }
}

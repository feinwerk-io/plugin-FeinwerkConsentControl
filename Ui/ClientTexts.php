<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
namespace Piwik\Plugins\FeinwerkConsentControl\Ui;

/**
 * The texts the browser needs. Matomo writes every client-side text into each page it renders, so they go only to the plugin's own page, and those of the form for a report also to pages
 * of another plugin that offers it.
 */
final class ClientTexts
{
    public const MODULE = 'FeinwerkConsentControl';

    private const FAMILIES = '/^(Change_|Check_|ConfirmationText$|ErrorCodeNotAllowed$|ErrorConflict$|Feedback|Hint_|MenuTitle$|Report|Rule_|Support|Ui)/';
    private const REPORT_FORM = '/^(Report(?!Link_|Place_|[A-Za-z]+_(region|service)$)|Rule_length$|Ui(Cancel|Close|Copied|CopyFailed|Failed)$)/';

    /** @return string[] translation keys with the plugin prefix */
    public static function keys(string $module): array
    {
        return $module === self::MODULE ? self::matching(self::FAMILIES) : [];
    }

    /** @return string[] translation keys with the plugin prefix, for the form below reports: without topics and links that only the editor has */
    public static function ofReportForm(): array
    {
        return self::matching(self::REPORT_FORM);
    }

    /** @return string[] */
    private static function matching(string $pattern): array
    {
        $texts = json_decode((string) file_get_contents(dirname(__DIR__) . '/lang/en.json'), true)[self::MODULE] ?? [];

        return array_values(array_map(static fn(string $key): string => self::MODULE . '_' . $key, preg_grep($pattern, array_keys($texts))));
    }
}

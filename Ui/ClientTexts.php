<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
namespace Piwik\Plugins\FeinwerkConsentControl\Ui;

/**
 * The texts the browser needs. Matomo writes every client-side text into each page it renders, so they go only to the plugin's own page.
 */
final class ClientTexts
{
    public const MODULE = 'FeinwerkConsentControl';

    private const FAMILIES = '/^(Change_|ConfirmationText$|ErrorCodeNotAllowed$|ErrorConflict$|Feedback|Hint_|MenuTitle$|Report|Rule_|Support|Ui)/';

    /** @return string[] translation keys with the plugin prefix */
    public static function keys(string $module): array
    {
        if ($module !== self::MODULE) {
            return [];
        }
        $texts = json_decode((string) file_get_contents(dirname(__DIR__) . '/lang/en.json'), true)[self::MODULE] ?? [];

        return array_map(static fn(string $key): string => self::MODULE . '_' . $key, preg_grep(self::FAMILIES, array_keys($texts)));
    }
}

<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
namespace Piwik\Plugins\FeinwerkConsentControl\Ui;

/**
 * The page inside the preview frame: a sketch of a website with the real banner script. It gets its configuration from the editor by
 * message. The rules sent with it keep it closed: an origin of its own, no requests, no forms, no other scripts.
 */
final class PreviewPage
{
    /** @return array<string, string> */
    public static function headers(string $nonce): array
    {
        return [
            'Content-Type' => 'text/html; charset=utf-8',
            'Content-Security-Policy' => "sandbox allow-scripts; default-src 'none'; script-src 'nonce-$nonce'; style-src 'nonce-$nonce'; img-src data:; base-uri 'none'; form-action 'none'; frame-ancestors 'self'",
            'X-Frame-Options' => 'SAMEORIGIN',
            'Referrer-Policy' => 'no-referrer',
            'Cache-Control' => 'no-store',
        ];
    }

    public static function html(string $nonce, string $version): string
    {
        $html = (string) file_get_contents(dirname(__DIR__) . '/templates/preview.html');

        return strtr($html, ['{nonce}' => $nonce, '{version}' => rawurlencode($version)]);
    }
}

<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

// Matomo 5 reads this file before it looks which version of PHP the plugin needs, and goes on using it when it leaves the plugin out. So it can be read by PHP 7.2 and names nothing for a version that is too old.
return version_compare(PHP_VERSION, '8.1.0', '<') ? [] : [
    // Where the files of the banners are stored, below Matomo's folder. The same place as the containers of Matomo Tag Manager, so an
    // installation that moved those (several servers, a separate web path) needs nothing more.
    'FeinwerkConsentControl.storageDir' => static function (\Piwik\Container\Container $c): string {
        return $c->has('TagManagerContainerStorageDir') ? $c->get('TagManagerContainerStorageDir') : '/js';
    },
    // The path of that folder on the web, if it differs
    'FeinwerkConsentControl.webDir' => static function (\Piwik\Container\Container $c): string {
        return $c->has('TagManagerContainerWebDir') ? $c->get('TagManagerContainerWebDir') : $c->get('FeinwerkConsentControl.storageDir');
    },
    'fileintegrity.ignore' => Piwik\DI::add([
        Piwik\DI::get('fileintegrityIgnoreFeinwerkConsentControl'),
    ]),
    'fileintegrityIgnoreFeinwerkConsentControl' => static function (\Piwik\Container\Container $c): string {
        return trim($c->get('FeinwerkConsentControl.storageDir'), '/') . '/fwcc_*.js';
    },
    'diagnostics.optional' => Piwik\DI::add([
        Piwik\DI::get(\Piwik\Plugins\FeinwerkConsentControl\Diagnostic\FileCheck::class),
    ]),
];

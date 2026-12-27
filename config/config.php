<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

return [
    // Where the files of the banners are stored, below Matomo's folder. The same place as the containers of Matomo Tag Manager, so an
    // installation that moved those (several servers, a separate web path) needs nothing more.
    'FeinwerkConsentControl.storageDir' => static fn(\Piwik\Container\Container $c): string => $c->has('TagManagerContainerStorageDir') ? $c->get('TagManagerContainerStorageDir') : '/js',
    // The path of that folder on the web, if it differs
    'FeinwerkConsentControl.webDir' => static fn(\Piwik\Container\Container $c): string => $c->has('TagManagerContainerWebDir') ? $c->get('TagManagerContainerWebDir') : $c->get('FeinwerkConsentControl.storageDir'),
    'fileintegrity.ignore' => Piwik\DI::add([
        Piwik\DI::get('fileintegrityIgnoreFeinwerkConsentControl'),
    ]),
    'fileintegrityIgnoreFeinwerkConsentControl' => static fn(\Piwik\Container\Container $c): string => trim($c->get('FeinwerkConsentControl.storageDir'), '/') . '/fwcc_*.js',
    'diagnostics.optional' => Piwik\DI::add([
        Piwik\DI::get(\Piwik\Plugins\FeinwerkConsentControl\Diagnostic\FileCheck::class),
    ]),
];

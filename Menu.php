<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl;

use Piwik\Menu\MenuAdmin;
use Piwik\Piwik;
use Piwik\Plugins\FeinwerkConsentControl\ConnectorInstaller\ConnectorInstaller;

class Menu extends \Piwik\Plugin\Menu
{
    public function configureAdminMenu(MenuAdmin $menu)
    {
        if (Piwik::isUserHasSomeAdminAccess()) {
            // a section of its own, beside Matomo's Privacy and Websites. Matomo applies the icon only when the section itself is added
            // as an entry, and shows a section only with an entry in it.
            $menu->registerMenuIcon('FeinwerkConsentControl_MenuTitle', 'icon-success');
            $menu->addItem('FeinwerkConsentControl_MenuTitle', null, [], 4);
            $menu->addItem('FeinwerkConsentControl_MenuTitle', 'FeinwerkConsentControl_MenuBanners', $this->urlForAction('index'), 1);
        }
        $this->addConnectorInstaller($menu);
    }

    /**
     * "Feinwerk Plugins" > "Install Feinwerk Connector" (or "Activate Feinwerk Connector") for super users while the connector
     * is not active, once across all Feinwerk plugins, for the newest page (ConnectorInstaller::claim()). The connector's own entries take the
     * same section once it is active. Never breaks the menu.
     */
    private function addConnectorInstaller(MenuAdmin $menu): void
    {
        try {
            $env = ConnectorInstaller::environment();
            $state = ConnectorInstaller::decide($env);
            if ($state === ConnectorInstaller::HIDDEN) {
                return;
            }
            $older = ConnectorInstaller::claim();
            if ($older === null) {
                return;
            }
            if ($older !== '') {
                $menu->remove($older . '_ConnectorInstallerSection');
            }
            // the icon of the connector's own section. Matomo applies a section icon only when the section itself is
            // added as an entry (as PrivacyManager does): without it the left menu shows its default arrow.
            $menu->registerMenuIcon('FeinwerkConsentControl_ConnectorInstallerSection', 'icon-marketplace');
            $menu->addItem('FeinwerkConsentControl_ConnectorInstallerSection', null, [], 1);
            // for a linked folder the page offers no installation
            $name = $state === ConnectorInstaller::MANUAL && !empty($env['checkout'])
                ? 'FeinwerkConsentControl_ConnectorInstallerTitle'
                : 'FeinwerkConsentControl_ConnectorInstallerMenu';
            $menu->addItem(
                'FeinwerkConsentControl_ConnectorInstallerSection',
                ConnectorInstaller::usableFiles($env) ? 'FeinwerkConsentControl_ConnectorInstallerMenuActivate' : $name,
                $this->urlForAction('connectorInstaller'),
                1
            );
        } catch (\Throwable $e) {
            // an installer entry never breaks Matomo's menu
        }
    }
}

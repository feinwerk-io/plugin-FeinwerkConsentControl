<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Store;

use Piwik\Common;
use Piwik\Db;
use Piwik\DbHelper;

/** The plugin's own tables. Times are UTC. */
final class Schema
{
    public const BANNER = 'fw_consentcontrol_banner';
    public const VERSION = 'fw_consentcontrol_version';
    public const DECISION = 'fw_consentcontrol_decision';
    public const DAY = 'fw_consentcontrol_day';

    /** @return string[] unprefixed table names */
    public static function tables(): array
    {
        return [self::BANNER, self::VERSION, self::DECISION, self::DAY];
    }

    public static function table(string $name): string
    {
        return Common::prefixTable($name);
    }

    /** @return string[] of all banners of this Matomo, also of those that are offline or deleted */
    public static function publicIds(): array
    {
        return array_column(Db::fetchAll('SELECT public_id FROM ' . self::table(self::BANNER)), 'public_id');
    }

    public static function create(): void
    {
        // live_version 0: not published. matomo_url: where the last publisher had opened Matomo. code_version: since this version the code for the website is as it is now. A deleted banner keeps its row until the last record of a decision is gone.
        DbHelper::createTable(self::BANNER, '
            idbanner INT UNSIGNED NOT NULL AUTO_INCREMENT,
            idsite INT UNSIGNED NOT NULL,
            public_id VARCHAR(12) NOT NULL,
            name VARCHAR(120) NOT NULL,
            draft MEDIUMTEXT NOT NULL,
            draft_revision INT UNSIGNED NOT NULL DEFAULT 1,
            live_version INT UNSIGNED NOT NULL DEFAULT 0,
            ask_revision INT UNSIGNED NOT NULL DEFAULT 1,
            matomo_url VARCHAR(500) NOT NULL DEFAULT \'\',
            code_version INT UNSIGNED NOT NULL DEFAULT 0,
            retention_months SMALLINT UNSIGNED NOT NULL DEFAULT 24,
            created_at DATETIME NOT NULL,
            created_by VARCHAR(100) NOT NULL,
            updated_at DATETIME NOT NULL,
            updated_by VARCHAR(100) NOT NULL,
            deleted_at DATETIME NULL,
            PRIMARY KEY (idbanner),
            UNIQUE KEY public_id (public_id),
            KEY site (idsite)');
        DbHelper::createTable(self::VERSION, '
            idbanner INT UNSIGNED NOT NULL,
            version INT UNSIGNED NOT NULL,
            config MEDIUMTEXT NOT NULL,
            optional_services TEXT NOT NULL,
            proof_mode VARCHAR(10) NOT NULL,
            ask_revision INT UNSIGNED NOT NULL,
            asked_again TINYINT UNSIGNED NOT NULL DEFAULT 0,
            published_at DATETIME NOT NULL,
            published_by VARCHAR(100) NOT NULL,
            confirmation TEXT NOT NULL,
            note VARCHAR(500) NOT NULL,
            plugin_version VARCHAR(40) NOT NULL,
            PRIMARY KEY (idbanner, version)');
        DbHelper::createTable(self::DECISION, '
            iddecision BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            idbanner INT UNSIGNED NOT NULL,
            server_time DATETIME NOT NULL,
            version INT UNSIGNED NOT NULL,
            kind CHAR(1) NOT NULL,
            services TEXT NOT NULL,
            language VARCHAR(12) NOT NULL,
            source VARCHAR(12) NOT NULL,
            proof_id VARCHAR(22) NULL,
            PRIMARY KEY (iddecision),
            KEY banner_time (idbanner, server_time),
            KEY proof (proof_id)');
        // unlisted: consents above a limit, which have no row in the table of decisions
        DbHelper::createTable(self::DAY, '
            idbanner INT UNSIGNED NOT NULL,
            day DATE NOT NULL,
            version INT UNSIGNED NOT NULL,
            kind CHAR(1) NOT NULL,
            source VARCHAR(12) NOT NULL,
            decisions INT UNSIGNED NOT NULL,
            unlisted INT UNSIGNED NOT NULL DEFAULT 0,
            PRIMARY KEY (idbanner, day, version, kind, source)');
        // Other plugins can have rows about banners of an earlier installation. Matomo makes the table anew then, and the numbers would start at 1 again.
        if (!Db::fetchOne('SELECT 1 FROM ' . self::table(self::BANNER) . ' LIMIT 1')) {
            Db::exec('ALTER TABLE ' . self::table(self::BANNER) . ' AUTO_INCREMENT = ' . time());
        }
    }

    public static function drop(): void
    {
        Db::dropTables(array_map([self::class, 'table'], self::tables()));
    }
}

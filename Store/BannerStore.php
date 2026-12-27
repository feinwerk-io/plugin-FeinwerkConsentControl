<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Store;

use Piwik\Cache;
use Piwik\Common;
use Piwik\Date;
use Piwik\Db;
use Piwik\Plugins\FeinwerkConsentControl\Configuration\ConfigValidator;
use Piwik\Plugins\FeinwerkConsentControl\Configuration\InvalidConfig;
use Piwik\Plugins\FeinwerkConsentControl\Publish\EmbedCode;

/** Banners, their drafts and their published versions. */
class BannerStore
{
    /** what a request remembers of the banners, see TagManager\Choices */
    public const MEMORY = 'FeinwerkConsentControl.banners';
    private const COLUMNS = 'idbanner, idsite, public_id, name, draft, draft_revision, live_version, ask_revision, matomo_url, code_version, retention_months, created_at, created_by, updated_at, updated_by';

    private static function now(): string
    {
        return Date::now()->getDatetime();
    }

    /** Only ASCII: a database without 4-byte characters would cut the text at an emoji. */
    public static function encode(array $config): string
    {
        return json_encode($config, JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
    }

    /** For plain columns: such a database gets a replacement character, as Matomo does it with tracked values. */
    private static function plain(string $text): string
    {
        return (new Db\Settings())->getUsedCharset() === 'utf8mb4' ? $text : (string) preg_replace('/[\x{10000}-\x{10FFFF}]/u', "\u{FFFD}", $text);
    }

    private static function changed(): void
    {
        Cache::getTransientCache()->delete(self::MEMORY);
    }

    /**
     * While $work runs, nobody else can publish this banner, take it offline or write its files. All or nothing: what $work has changed
     * in the database is taken back when it fails. Never inside another transaction: the start of this one would end that one.
     *
     * @return mixed what $work returns
     */
    public function exclusively(int $idBanner, callable $work)
    {
        // as statements, not with the functions of the adapter: Matomo for WordPress 5.13 has none, there they open a connection of their own
        Db::exec('START TRANSACTION');
        try {
            // the lock comes first: only then does this transaction see what the one before it has written
            Db::fetchOne('SELECT idbanner FROM ' . Schema::table(Schema::BANNER) . ' WHERE idbanner = ? FOR UPDATE', [$idBanner]);
            $result = $work();
            Db::exec('COMMIT');
        } catch (\Throwable $e) {
            try {
                Db::exec('ROLLBACK');
            } catch (\Throwable $ignored) {
                // the reason of the failure itself is reported
            }
            throw $e;
        } finally {
            self::changed();
        }

        return $result;
    }

    public function create(int $idSite, string $name, array $draft, string $login): int
    {
        $now = self::now();
        Db::query('INSERT INTO ' . Schema::table(Schema::BANNER) . ' (idsite, public_id, name, draft, created_at, created_by, updated_at, updated_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [$idSite, $this->newPublicId(), self::plain($name), self::encode($draft), $now, $login, $now, $login]);
        self::changed();

        return (int) Db::get()->lastInsertId();
    }

    private function newPublicId(): string
    {
        do {
            $id = Common::getRandomString(12, 'abcdefghijklmnopqrstuvwxyz0123456789');
        } while (Db::fetchOne('SELECT 1 FROM ' . Schema::table(Schema::BANNER) . ' WHERE public_id = ?', [$id]));

        return $id;
    }

    /**
     * @return array|null the banner with its draft as an array (null when the database holds something unreadable); null when it does not
     *         exist, is deleted or belongs to another website
     */
    public function find(int $idSite, int $idBanner): ?array
    {
        $row = Db::fetchRow('SELECT ' . self::COLUMNS . ' FROM ' . Schema::table(Schema::BANNER) . ' WHERE idbanner = ? AND idsite = ? AND deleted_at IS NULL', [$idBanner, $idSite]);

        return $row ? self::banner($row) : null;
    }

    /**
     * The banners of a website, each with "newest": its last published version, live or not (null: never published). The live version is always
     * the newest one.
     *
     * @return array[]
     */
    public function forSite(int $idSite): array
    {
        $versions = Schema::table(Schema::VERSION);
        $rows = Db::fetchAll('SELECT b.*, v.version, v.config, v.published_at, v.published_by FROM ' . Schema::table(Schema::BANNER) . " b LEFT JOIN $versions v ON v.idbanner = b.idbanner"
            . " AND v.version = (SELECT MAX(version) FROM $versions WHERE idbanner = b.idbanner) WHERE b.idsite = ? AND b.deleted_at IS NULL ORDER BY b.name, b.idbanner", [$idSite]);

        return array_map(static fn(array $row): array => self::banner($row) + ['newest' => $row['version'] === null ? null
            : ['version' => (int) $row['version'], 'publishedAt' => $row['published_at'], 'publishedBy' => $row['published_by'], 'config' => json_decode($row['config'], true)]], $rows);
    }

    /** @return array<array{idBanner: int, idSite: int, publicId: string}> every banner that is published now */
    public function published(): array
    {
        return array_map(static fn(array $row): array => ['idBanner' => (int) $row['idbanner'], 'idSite' => (int) $row['idsite'], 'publicId' => $row['public_id']],
            Db::fetchAll('SELECT idbanner, idsite, public_id FROM ' . Schema::table(Schema::BANNER) . ' WHERE live_version > 0 AND deleted_at IS NULL ORDER BY idbanner'));
    }

    /** @return string[] public ids of all banners of a website, deleted ones included */
    public function publicIds(int $idSite): array
    {
        return array_column(Db::fetchAll('SELECT idbanner, public_id FROM ' . Schema::table(Schema::BANNER) . ' WHERE idsite = ?', [$idSite]), 'public_id', 'idbanner');
    }

    /** Saves only when nobody else has saved since $revision was read. */
    public function saveDraft(int $idBanner, int $revision, string $name, array $draft, string $login): bool
    {
        $saved = Db::query('UPDATE ' . Schema::table(Schema::BANNER) . ' SET name = ?, draft = ?, draft_revision = draft_revision + 1, updated_at = ?, updated_by = ? WHERE idbanner = ? AND draft_revision = ? AND deleted_at IS NULL',
            [self::plain($name), self::encode($draft), self::now(), $login, $idBanner, $revision]);
        self::changed();

        return Db::get()->rowCount($saved) === 1;
    }

    /**
     * Stores the draft as the next version and makes it the live one.
     *
     * @param array{config: array, services: string[], askAgain: bool, login: string, confirmation: string, note: string, pluginVersion: string, matomoUrl: string, codeChanged: bool} $version codeChanged: the code for the website is another one than before
     * @return int|null the new version; null when somebody else has saved or published since $revision was read (a second click on the button too)
     */
    public function publish(int $idBanner, int $revision, array $version): ?int
    {
        $row = Db::fetchRow('SELECT draft_revision, ask_revision FROM ' . Schema::table(Schema::BANNER) . ' WHERE idbanner = ? AND deleted_at IS NULL', [$idBanner]);
        if (!$row || (int) $row['draft_revision'] !== $revision) {
            return null;
        }
        $number = 1 + (int) Db::fetchOne('SELECT MAX(version) FROM ' . Schema::table(Schema::VERSION) . ' WHERE idbanner = ?', [$idBanner]);
        $askRevision = (int) $row['ask_revision'] + ($version['askAgain'] && $number > 1 ? 1 : 0);
        $now = self::now();
        Db::query('INSERT INTO ' . Schema::table(Schema::VERSION) . ' (idbanner, version, config, optional_services, proof_mode, ask_revision, asked_again, published_at, published_by, confirmation, note, plugin_version)'
            . ' VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [$idBanner, $number, self::encode($version['config']), implode(',', $version['services']), $version['config']['proof']['mode'], $askRevision,
            $askRevision > (int) $row['ask_revision'] ? 1 : 0, $now, $version['login'], $version['confirmation'], self::plain($version['note']), $version['pluginVersion']]);
        Db::query('UPDATE ' . Schema::table(Schema::BANNER) . ' SET live_version = ?, draft_revision = draft_revision + 1, ask_revision = ?, matomo_url = ?, code_version = IF(?, ?, code_version), retention_months = ?, updated_at = ?, updated_by = ? WHERE idbanner = ?',
            [$number, $askRevision, $version['matomoUrl'], $version['codeChanged'] || $number === 1 ? 1 : 0, $number, $version['config']['proof']['retentionMonths'], $now, $version['login'], $idBanner]);
        self::changed();

        return $number;
    }

    public function unpublish(int $idBanner, string $login): void
    {
        Db::query('UPDATE ' . Schema::table(Schema::BANNER) . ' SET live_version = 0, updated_at = ?, updated_by = ? WHERE idbanner = ?', [self::now(), $login, $idBanner]);
        self::changed();
    }

    /** The versions and the records of decisions stay for the retention period: they are the proof. */
    public function markDeleted(int $idBanner, string $login): void
    {
        $now = self::now();
        Db::query('UPDATE ' . Schema::table(Schema::BANNER) . ' SET live_version = 0, deleted_at = ?, updated_at = ?, updated_by = ? WHERE idbanner = ?', [$now, $now, $login, $idBanner]);
        self::changed();
    }

    /** @return array[] newest first, without the configuration */
    public function versions(int $idBanner): array
    {
        return array_map([self::class, 'version'], Db::fetchAll('SELECT version, ask_revision, asked_again, published_at, published_by, confirmation, note, plugin_version FROM ' . Schema::table(Schema::VERSION)
            . ' WHERE idbanner = ? ORDER BY version DESC', [$idBanner]));
    }

    public function findVersion(int $idBanner, int $version): ?array
    {
        $row = Db::fetchRow('SELECT version, ask_revision, asked_again, published_at, published_by, confirmation, note, plugin_version, config FROM ' . Schema::table(Schema::VERSION) . ' WHERE idbanner = ? AND version = ?', [$idBanner, $version]);

        return $row ? self::version($row) + ['config' => json_decode($row['config'], true)] : null;
    }

    /** The last published version, live or not. */
    public function newest(int $idBanner): ?array
    {
        return $this->findVersion($idBanner, (int) Db::fetchOne('SELECT MAX(version) FROM ' . Schema::table(Schema::VERSION) . ' WHERE idbanner = ?', [$idBanner]));
    }

    /**
     * What the tracker needs to check a reported decision: per public id the banner, the optional services of its last versions, and the mark of the code for the
     * website as it is now.
     *
     * @return array<string, array{idbanner: int, proof: string, mark: ?string, versions: array<int, string[]>}>
     */
    public function forTracker(int $idSite, int $versionsPerBanner = 10): array
    {
        $rows = Db::fetchAll('SELECT b.public_id, b.idbanner, b.live_version, b.matomo_url, v.version, v.optional_services, v.proof_mode, IF(v.version = b.live_version, v.config, NULL) AS config FROM ' . Schema::table(Schema::BANNER) . ' b JOIN ' . Schema::table(Schema::VERSION)
            . ' v ON v.idbanner = b.idbanner WHERE b.idsite = ? AND b.live_version > 0 AND b.deleted_at IS NULL AND v.version > b.live_version - ? ORDER BY v.version', [$idSite, $versionsPerBanner]);
        $result = [];
        foreach ($rows as $row) {
            $result[$row['public_id']]['idbanner'] = (int) $row['idbanner'];
            $result[$row['public_id']]['proof'] = $row['proof_mode']; // the newest one counts
            $result[$row['public_id']]['mark'] = self::mark($row['matomo_url'], $row['config']);
            $result[$row['public_id']]['versions'][(int) $row['version']] = $row['optional_services'] === '' ? [] : explode(',', $row['optional_services']);
        }

        return $result;
    }

    private static function mark(string $matomoUrl, ?string $config): ?string
    {
        try {
            return $config === null ? null : EmbedCode::mark($matomoUrl, ConfigValidator::normalize((array) json_decode($config, true)));
        } catch (InvalidConfig $e) {
            return null; // a damaged version: its decisions still count
        }
    }

    /** Removes everything of a website. If this stops half-way, nothing is live any more and the daily task does the rest. */
    public function deleteSite(int $idSite): void
    {
        Db::query('UPDATE ' . Schema::table(Schema::BANNER) . ' SET live_version = 0, retention_months = 0, deleted_at = ? WHERE idsite = ?', [self::now(), $idSite]);
        self::changed();
        $this->deleteBanners(array_column(Db::fetchAll('SELECT idbanner FROM ' . Schema::table(Schema::BANNER) . ' WHERE idsite = ?', [$idSite]), 'idbanner'));
    }

    /** Removes deleted banners whose retention period is over. */
    public function purge(): void
    {
        $this->deleteBanners(array_column(Db::fetchAll('SELECT idbanner FROM ' . Schema::table(Schema::BANNER) . ' WHERE deleted_at IS NOT NULL AND deleted_at < DATE_SUB(?, INTERVAL retention_months MONTH)', [self::now()]), 'idbanner'));
    }

    protected function deleteBanners(array $ids): void
    {
        foreach ($ids as $id) {
            foreach ([Schema::DECISION, Schema::DAY, Schema::VERSION, Schema::BANNER] as $table) {
                Db::deleteAllRows(Schema::table($table), 'WHERE idbanner = ?', 'idbanner', 100000, [$id]);
            }
        }
    }

    private static function banner(array $row): array
    {
        return [
            'idBanner' => (int) $row['idbanner'], 'idSite' => (int) $row['idsite'], 'publicId' => $row['public_id'], 'name' => $row['name'], 'draft' => json_decode($row['draft'], true), 'draftRevision' => (int) $row['draft_revision'],
            'liveVersion' => (int) $row['live_version'], 'askRevision' => (int) $row['ask_revision'], 'matomoUrl' => $row['matomo_url'], 'codeVersion' => (int) $row['code_version'], 'createdAt' => $row['created_at'], 'createdBy' => $row['created_by'], 'updatedAt' => $row['updated_at'], 'updatedBy' => $row['updated_by'],
        ];
    }

    private static function version(array $row): array
    {
        return ['version' => (int) $row['version'], 'askRevision' => (int) $row['ask_revision'], 'askedAgain' => (int) $row['asked_again'] === 1, 'publishedAt' => $row['published_at'], 'publishedBy' => $row['published_by'],
            'confirmation' => $row['confirmation'], 'note' => $row['note'], 'pluginVersion' => $row['plugin_version']];
    }
}

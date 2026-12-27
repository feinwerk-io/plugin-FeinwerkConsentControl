<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Store;

use Piwik\Date;
use Piwik\Db;
use Piwik\Plugins\FeinwerkConsentControl\Proof\Decision;

/**
 * The record of decisions: one row per consent (all or a selection), without IP address, browser or page. Refusals are only counted
 * per day.
 */
class DecisionStore
{
    private const CHUNK = 10000;
    /** a kind of its own in the table of days: how many of the decisions came from a page with older code */
    private const OLD_CODE = 'c';

    /**
     * Called by the tracker. Every decision is counted. A consent gets a row of its own as long as its banner is below both limits.
     *
     * @param $db the connection of the tracker
     * @return bool false: only counted
     */
    public function add($db, Decision $decision, int $time, int $perMinute, int $perDay): bool
    {
        $at = Date::factory($time)->getDatetime();
        $isConsent = $decision->kind !== 'r';
        $isListed = $isConsent && $this->hasRoom($db, $decision->idBanner, $time, $perMinute, $perDay);
        if ($isListed) {
            $db->query('INSERT INTO ' . Schema::table(Schema::DECISION) . ' (idbanner, server_time, version, kind, services, language, source, proof_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
                [$decision->idBanner, $at, $decision->version, $decision->kind, implode(',', $decision->services), $decision->language, $decision->source, $decision->id === '' ? null : $decision->id]);
        }
        $unlisted = $isConsent && !$isListed ? 1 : 0;
        $db->query('INSERT INTO ' . Schema::table(Schema::DAY) . ' (idbanner, day, version, kind, source, decisions, unlisted) VALUES (?, ?, ?, ?, ?, 1, ?) ON DUPLICATE KEY UPDATE decisions = decisions + 1, unlisted = unlisted + ' . $unlisted,
            [$decision->idBanner, substr($at, 0, 10), $decision->version, $decision->kind, $decision->source, $unlisted]);
        if ($decision->isOldCode) {
            $db->query('INSERT INTO ' . Schema::table(Schema::DAY) . ' (idbanner, day, version, kind, source, decisions) VALUES (?, ?, ?, ?, ?, 1) ON DUPLICATE KEY UPDATE decisions = decisions + 1',
                [$decision->idBanner, substr($at, 0, 10), $decision->version, self::OLD_CODE, $decision->source]);
        }

        return $isListed;
    }

    private function hasRoom($db, int $idBanner, int $time, int $perMinute, int $perDay): bool
    {
        $recent = $db->fetchOne('SELECT COUNT(*) FROM (SELECT 1 FROM ' . Schema::table(Schema::DECISION) . ' WHERE idbanner = ? AND server_time > ? AND server_time <= ? LIMIT ' . $perMinute . ') r',
            [$idBanner, Date::factory($time - 60)->getDatetime(), Date::factory($time)->getDatetime()]);
        if ((int) $recent >= $perMinute) {
            return false;
        }

        return (int) $db->fetchOne('SELECT SUM(decisions) - SUM(unlisted) FROM ' . Schema::table(Schema::DAY) . " WHERE idbanner = ? AND day = ? AND kind IN ('a', 's')", [$idBanner, gmdate('Y-m-d', $time)]) < $perDay;
    }

    /** @return array[] newest first */
    public function find(int $idBanner, string $from, string $to, string $proofId, int $limit, int $offset): array
    {
        [$where, $bind] = self::where($idBanner, $from, $to, $proofId);

        return array_map(static fn(array $r): array => ['decision' => (int) $r['iddecision'], 'time' => $r['server_time'], 'version' => (int) $r['version'], 'kind' => ['a' => 'all', 's' => 'selection'][$r['kind']] ?? $r['kind'],
            'services' => $r['services'] === '' ? [] : explode(',', $r['services']), 'language' => $r['language'], 'source' => $r['source'], 'id' => (string) $r['proof_id']],
            Db::fetchAll('SELECT * FROM ' . Schema::table(Schema::DECISION) . " WHERE $where ORDER BY server_time DESC, iddecision DESC LIMIT " . $limit . ' OFFSET ' . $offset, $bind));
    }

    public function count(int $idBanner, string $from, string $to, string $proofId): int
    {
        [$where, $bind] = self::where($idBanner, $from, $to, $proofId);

        return (int) Db::fetchOne('SELECT COUNT(*) FROM ' . Schema::table(Schema::DECISION) . " WHERE $where", $bind);
    }

    private static function where(int $idBanner, string $from, string $to, string $proofId): array
    {
        $where = 'idbanner = ? AND server_time >= ? AND server_time < DATE_ADD(?, INTERVAL 1 DAY)';

        return $proofId === '' ? [$where, [$idBanner, $from, $to]] : [$where . ' AND proof_id = ?', [$idBanner, $from, $to, $proofId]];
    }

    /** @return array[] per day and version: all, selection, refused, unlisted (consents without a row of their own) */
    public function days(int $idBanner, string $from, string $to): array
    {
        $rows = Db::fetchAll("SELECT day, version, SUM(IF(kind = 'a', decisions, 0)) AS a, SUM(IF(kind = 's', decisions, 0)) AS s, SUM(IF(kind = 'r', decisions, 0)) AS r, SUM(unlisted) AS unlisted FROM " . Schema::table(Schema::DAY)
            . ' WHERE idbanner = ? AND day >= ? AND day <= ? GROUP BY day, version ORDER BY day DESC, version DESC', [$idBanner, $from, $to]);

        return array_map(static fn(array $r): array => ['date' => $r['day'], 'version' => (int) $r['version'], 'all' => (int) $r['a'], 'selection' => (int) $r['s'], 'refused' => (int) $r['r'], 'unlisted' => (int) $r['unlisted']], $rows);
    }

    /**
     * The day (UTC) of the newest decision of each banner, and of the newest one of its live version from a page with older code (empty: none).
     * A banner without decisions is missing.
     *
     * @param int[] $idBanners
     * @return array<int, array{day: string, oldCode: string}>
     */
    public function lastDays(array $idBanners): array
    {
        if ($idBanners === []) {
            return [];
        }
        $rows = Db::fetchAll('SELECT d.idbanner, MAX(d.day) AS day, MAX(IF(d.kind = ? AND d.version = b.live_version, d.day, NULL)) AS old_code FROM ' . Schema::table(Schema::DAY) . ' d JOIN ' . Schema::table(Schema::BANNER)
            . ' b ON b.idbanner = d.idbanner WHERE d.idbanner IN (' . implode(',', array_fill(0, count($idBanners), '?')) . ') GROUP BY d.idbanner', array_merge([self::OLD_CODE], array_values($idBanners)));

        return array_map(static fn(array $r): array => ['day' => (string) $r['day'], 'oldCode' => (string) $r['old_code']], array_column($rows, null, 'idbanner'));
    }

    public function deleteById(int $idBanner, string $proofId): int
    {
        $statement = Db::query('DELETE FROM ' . Schema::table(Schema::DECISION) . ' WHERE proof_id = ? AND idbanner = ?', [$proofId, $idBanner]);

        return (int) Db::get()->rowCount($statement);
    }

    /** Deletes what is older than the retention period of its banner, in small steps and at most for $seconds. */
    public function deleteOld(int $seconds): void
    {
        $end = time() + $seconds;
        $now = Date::now()->getDatetime();
        foreach (Db::fetchAll('SELECT idbanner, DATE_SUB(?, INTERVAL retention_months MONTH) AS until FROM ' . Schema::table(Schema::BANNER), [$now]) as $banner) {
            do {
                $statement = Db::query('DELETE FROM ' . Schema::table(Schema::DECISION) . ' WHERE idbanner = ? AND server_time < ? ORDER BY server_time LIMIT ' . self::CHUNK, [$banner['idbanner'], $banner['until']]);
                $more = Db::get()->rowCount($statement) >= self::CHUNK;
            } while ($more && time() < $end);
            Db::query('DELETE FROM ' . Schema::table(Schema::DAY) . ' WHERE idbanner = ? AND day < ?', [$banner['idbanner'], substr($banner['until'], 0, 10)]);
            if (time() >= $end) {
                return;
            }
        }
    }
}

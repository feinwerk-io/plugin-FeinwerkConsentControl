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
 *
 * A consent without an ID gets the full hour only. In the second of a consent Matomo starts the visit or makes it longer, so the exact time would tell which visit it belongs to. The numbers
 * of the records are random within the hour for the same reason: a running one would tell the order, and next to records with an ID also the time.
 */
class DecisionStore
{
    private const CHUNK = 10000;
    /** As many numbers as an hour has. Until the year 2089 they stay below 2^53, up to where browsers read whole numbers without rounding. */
    private const NUMBERS_PER_HOUR = 2 ** 33;
    private const DRAWS = 3;
    /** a kind of its own in the table of days: how many of the decisions came from a page with older code */
    private const OLD_CODE = 'c';
    /** another one: how many of the refusals took back a consent */
    private const WITHDRAWN = 'w';
    /** and one that is no decision: how many consents (decisions) wanted a row in the last minute (unlisted: minutes since midnight) */
    public const MINUTE = 'm';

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
        $isAnonymous = $decision->id === '';
        $isListed = $isConsent && $this->hasRoom($db, $decision->idBanner, $time, $perMinute, $perDay);
        if ($isListed) {
            $this->insert($db, $time, [$decision->idBanner, $isAnonymous ? self::hour($time) : $at, $decision->version, $decision->kind, implode(',', $decision->services), $decision->language, $decision->source, $isAnonymous ? null : $decision->id]);
        }
        $unlisted = $isConsent && !$isListed ? 1 : 0;
        $db->query('INSERT INTO ' . Schema::table(Schema::DAY) . ' (idbanner, day, version, kind, source, decisions, unlisted) VALUES (?, ?, ?, ?, ?, 1, ?) ON DUPLICATE KEY UPDATE decisions = decisions + 1, unlisted = unlisted + ' . $unlisted,
            [$decision->idBanner, substr($at, 0, 10), $decision->version, $decision->kind, $decision->source, $unlisted]);
        foreach (array_keys(array_filter([self::OLD_CODE => $decision->isOldCode, self::WITHDRAWN => $decision->isWithdrawal])) as $kind) {
            $db->query('INSERT INTO ' . Schema::table(Schema::DAY) . ' (idbanner, day, version, kind, source, decisions) VALUES (?, ?, ?, ?, ?, 1) ON DUPLICATE KEY UPDATE decisions = decisions + 1',
                [$decision->idBanner, substr($at, 0, 10), $decision->version, $kind, $decision->source]);
        }

        return $isListed;
    }

    /** In an hour with very many consents two can draw the same number. */
    private function insert($db, int $time, array $values): void
    {
        for ($draw = 1; ; $draw++) {
            try {
                $db->query('INSERT INTO ' . Schema::table(Schema::DECISION) . ' (iddecision, idbanner, server_time, version, kind, services, language, source, proof_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
                    [$this->number($time), ...$values]);

                return;
            } catch (\Exception $e) {
                // with the adapter mysqli the connection has forgotten the number by now, only the error has it
                if ($draw === self::DRAWS || ((int) $e->getCode() !== 1062 && !$db->isErrNo($e, '1062'))) {
                    throw $e;
                }
            }
        }
    }

    /** The rows of an hour lie together in the table, so that reading many of them stays fast. */
    protected function number(int $time): int
    {
        return intdiv($time, 3600) * self::NUMBERS_PER_HOUR + random_int(0, self::NUMBERS_PER_HOUR - 1);
    }

    private static function hour(int $time): string
    {
        return gmdate('Y-m-d H:00:00', $time);
    }

    /**
     * As long as the hour has fewer rows than one minute may have, there is room. Only from then on a counter tells one minute from the next. It keeps the
     * minute of the last consent, but among so many rows of the hour nothing says which one that is.
     */
    private function hasRoom($db, int $idBanner, int $time, int $perMinute, int $perDay): bool
    {
        $today = $db->fetchOne('SELECT SUM(decisions) - SUM(unlisted) FROM ' . Schema::table(Schema::DAY) . " WHERE idbanner = ? AND day = ? AND kind IN ('a', 's')", [$idBanner, gmdate('Y-m-d', $time)]);
        if ((int) $today >= $perDay) {
            return false;
        }
        $inHour = $db->fetchOne('SELECT COUNT(*) FROM (SELECT 1 FROM ' . Schema::table(Schema::DECISION) . ' WHERE idbanner = ? AND server_time >= ? AND server_time < DATE_ADD(?, INTERVAL 1 HOUR) LIMIT ' . $perMinute . ') r',
            [$idBanner, self::hour($time), self::hour($time)]);

        return (int) $inHour < $perMinute || $this->countInMinute($db, $idBanner, $time) <= $perMinute;
    }

    /** One row per banner and day, which only knows the last minute. */
    private function countInMinute($db, int $idBanner, int $time): int
    {
        $minute = intdiv($time % 86400, 60);
        $db->query('INSERT INTO ' . Schema::table(Schema::DAY) . " (idbanner, day, version, kind, source, decisions, unlisted) VALUES (?, ?, 0, ?, '', 1, ?) ON DUPLICATE KEY UPDATE decisions = IF(unlisted = ?, decisions + 1, 1), unlisted = ?",
            [$idBanner, gmdate('Y-m-d', $time), self::MINUTE, $minute, $minute, $minute]);

        return (int) $db->fetchOne('SELECT decisions FROM ' . Schema::table(Schema::DAY) . " WHERE idbanner = ? AND day = ? AND version = 0 AND kind = ? AND source = ''", [$idBanner, gmdate('Y-m-d', $time), self::MINUTE]);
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

    /** @return array[] per day and version: all, selection, refused, withdrawn (those of the refusals that took back a consent), unlisted (consents without a row of their own) */
    public function days(int $idBanner, string $from, string $to): array
    {
        $rows = Db::fetchAll("SELECT day, version, SUM(IF(kind = 'a', decisions, 0)) AS a, SUM(IF(kind = 's', decisions, 0)) AS s, SUM(IF(kind = 'r', decisions, 0)) AS r, SUM(IF(kind = 'w', decisions, 0)) AS w, SUM(unlisted) AS unlisted FROM " . Schema::table(Schema::DAY)
            . ' WHERE idbanner = ? AND day >= ? AND day <= ? AND kind <> ? GROUP BY day, version ORDER BY day DESC, version DESC', [$idBanner, $from, $to, self::MINUTE]);

        return array_map(static fn(array $r): array => ['date' => $r['day'], 'version' => (int) $r['version'], 'all' => (int) $r['a'], 'selection' => (int) $r['s'], 'refused' => (int) $r['r'], 'withdrawn' => (int) $r['w'], 'unlisted' => (int) $r['unlisted']], $rows);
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
            Db::query('DELETE FROM ' . Schema::table(Schema::DAY) . ' WHERE idbanner = ? AND (day < ? OR (kind = ? AND day < ?))', [$banner['idbanner'], substr($banner['until'], 0, 10), self::MINUTE, substr($now, 0, 10)]);
            if (time() >= $end) {
                return;
            }
        }
    }
}

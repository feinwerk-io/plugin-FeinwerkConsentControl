<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Proof;

use Piwik\Common;
use Piwik\Db;
use Piwik\Plugins\FeinwerkConsentControl\Store\DecisionStore;
use Piwik\Plugins\FeinwerkConsentControl\Store\Schema;

/**
 * What other plugins may read of banners and decisions. They use nothing else of this plugin's storage, so the tables can change. Days are UTC. Deleted
 * banners are included as long as their records are kept. Who calls it checks the access to the websites.
 */
class Statistics
{
    private const CONFIGURATIONS_AT_ONCE = 50;

    /**
     * Counts per day and version. A withdrawal is one of the refusals as well. unlisted: that many of the selections were counted without a record, because too many came
     * in one minute or on one day; selections() does not have them.
     *
     * @param int[] $idSites
     * @param string $from first day, YYYY-MM-DD
     * @param string $to last day, YYYY-MM-DD
     * @return list<array{idSite: int, idBanner: int, day: string, version: int, all: int, selection: int, refused: int, withdrawn: int, unlisted: int}> by website, banner, day and version
     */
    public function days(array $idSites, string $from, string $to): array
    {
        if ($idSites === []) {
            return [];
        }
        $sum = static fn(string $kind): string => "SUM(IF(d.kind = '$kind', d.decisions, 0))";
        $rows = Db::fetchAll('SELECT b.idsite, d.idbanner, d.day, d.version, ' . $sum('a') . ' AS a, ' . $sum('s') . ' AS s, ' . $sum('r') . ' AS r, ' . $sum('w') . " AS w, SUM(IF(d.kind = 's', d.unlisted, 0)) AS unlisted FROM "
            . Schema::table(Schema::BANNER) . ' b JOIN ' . Schema::table(Schema::DAY) . ' d ON d.idbanner = b.idbanner WHERE b.idsite IN (' . Common::getSqlStringFieldsArray($idSites) . ') AND d.day >= ? AND d.day <= ? AND d.kind <> ?'
            . ' GROUP BY b.idsite, d.idbanner, d.day, d.version ORDER BY b.idsite, d.idbanner, d.day, d.version', [...array_values($idSites), $from, $to, DecisionStore::MINUTE]);

        return array_map(static fn(array $r): array => ['idSite' => (int) $r['idsite'], 'idBanner' => (int) $r['idbanner'], 'day' => (string) $r['day'], 'version' => (int) $r['version'],
            'all' => (int) $r['a'], 'selection' => (int) $r['s'], 'refused' => (int) $r['r'], 'withdrawn' => (int) $r['w'], 'unlisted' => (int) $r['unlisted']], $rows);
    }

    /** The first day of a banner with a counted decision, YYYY-MM-DD; null: there is none. */
    public function firstDay(int $idBanner): ?string
    {
        $day = Db::fetchOne('SELECT MIN(day) FROM ' . Schema::table(Schema::DAY) . ' WHERE idbanner = ?', [$idBanner]);

        return is_string($day) && $day !== '' ? $day : null;
    }

    /**
     * The recorded selections, each combination of services once per banner and day. Who allowed all is not among them: the counts have them, and the version tells its services.
     * One query, but it reads every consent of these days: ask for whole years in parts and keep the result.
     *
     * @param int[] $idBanners
     * @param string $from first day, YYYY-MM-DD
     * @param string $to last day, YYYY-MM-DD
     * @return list<array{idBanner: int, day: string, version: int, services: string[], decisions: int}> by banner, day and version
     */
    public function selections(array $idBanners, string $from, string $to): array
    {
        if ($idBanners === []) {
            return [];
        }
        $rows = Db::fetchAll('SELECT idbanner, DATE(server_time) AS day, version, services, COUNT(*) AS decisions FROM ' . Schema::table(Schema::DECISION) . ' WHERE idbanner IN ('
            . Common::getSqlStringFieldsArray($idBanners) . ") AND server_time >= ? AND server_time < DATE_ADD(?, INTERVAL 1 DAY) AND kind = 's' GROUP BY idbanner, DATE(server_time), version, services"
            . ' ORDER BY idbanner, day, version, services', [...array_values($idBanners), $from, $to]);

        return array_map(static fn(array $r): array => ['idBanner' => (int) $r['idbanner'], 'day' => (string) $r['day'], 'version' => (int) $r['version'], 'services' => explode(',', $r['services']),
            'decisions' => (int) $r['decisions']], $rows);
    }

    /**
     * The banners of these websites with their published versions.
     *
     * @param int[] $idSites
     * @return array<int, array{idSite: int, name: string, liveVersion: int, isRecording: bool, matomoMode: string, versions: array<int, array{publishedAt: string, services: string[]}>}> by the
     *         ID of the banner. liveVersion: 0 when it is not published now. isRecording: the published version counts decisions. matomoMode of the newest version: "off" (the banner does
     *         not control Matomo), "always" (Matomo is in a category that is always on, so nobody is asked about it), "cookieless" (Matomo measures without cookies until the consent) or
     *         "consent" (Matomo measures only after it); empty: never published. services: the optional services of the version and its optional categories without one. publishedAt: UTC
     */
    public function banners(array $idSites): array
    {
        if ($idSites === []) {
            return [];
        }
        $rows = Db::fetchAll('SELECT b.idsite, b.idbanner, b.name, b.live_version, v.version, v.published_at, v.optional_services, v.proof_mode,'
            . ' IF(v.version = (SELECT MAX(version) FROM ' . Schema::table(Schema::VERSION) . ' WHERE idbanner = b.idbanner), v.config, NULL) AS config FROM ' . Schema::table(Schema::BANNER) . ' b LEFT JOIN '
            . Schema::table(Schema::VERSION) . ' v ON v.idbanner = b.idbanner WHERE b.idsite IN (' . Common::getSqlStringFieldsArray($idSites) . ') ORDER BY b.idsite, b.idbanner, v.version', array_values($idSites));
        $result = [];
        foreach ($rows as $row) {
            $id = (int) $row['idbanner'];
            $live = (int) $row['live_version'];
            $result[$id] ??= ['idSite' => (int) $row['idsite'], 'name' => (string) $row['name'], 'liveVersion' => $live, 'isRecording' => false, 'matomoMode' => '', 'versions' => []];
            if ($row['version'] === null) {
                continue;
            }
            $version = (int) $row['version'];
            $result[$id]['versions'][$version] = ['publishedAt' => (string) $row['published_at'], 'services' => self::ids((string) $row['optional_services'])];
            if ($version === $live) {
                $result[$id]['isRecording'] = $row['proof_mode'] !== 'off';
            }
            if ($row['config'] !== null) {
                $matomo = json_decode((string) $row['config'], true)['matomo'] ?? [];
                $mode = is_string($matomo['mode'] ?? null) ? $matomo['mode'] : 'off';
                $isAsked = in_array($matomo['service'] ?? null, $result[$id]['versions'][$version]['services'], true);
                $result[$id]['matomoMode'] = $mode === 'off' || $isAsked ? $mode : 'always';
            }
        }

        return $result;
    }

    /**
     * The names of services and categories as visitors read them in the banner, from the newest version that has them.
     * Meant for the IDs in banners() and selections(): a category that has services of its own is known only while the newest version has it.
     *
     * @param array<int, string[]> $idsByBanner the IDs, by the ID of the banner
     * @param string $language a code such as "de"; when a banner does not speak it: its default language
     * @return array<int, array<string, string>> by banner and ID, in the order of $idsByBanner; an unknown one keeps its ID as the name
     */
    public function names(array $idsByBanner, string $language): array
    {
        $names = array_fill_keys(array_keys($idsByBanner), []);
        foreach (array_chunk($this->versionsWithNames(array_filter($idsByBanner)), self::CONFIGURATIONS_AT_ONCE) as $versions) {
            $rows = Db::fetchAll('SELECT idbanner, config FROM ' . Schema::table(Schema::VERSION) . ' WHERE ' . implode(' OR ', array_fill(0, count($versions), '(idbanner = ? AND version = ?)'))
                . ' ORDER BY idbanner, version DESC', array_merge(...$versions));
            foreach ($rows as $row) {
                $names[(int) $row['idbanner']] += self::namesIn((string) $row['config'], $language);
            }
        }
        $result = [];
        foreach ($idsByBanner as $idBanner => $ids) {
            $result[$idBanner] = array_combine($ids, array_map(static fn(string $id): string => $names[$idBanner][$id] ?? $id, $ids));
        }

        return $result;
    }

    /**
     * A configuration is large, so only the newest version is read and those that had something else.
     *
     * @param array<int, string[]> $idsByBanner
     * @return list<array{int, int}> banner and version, the newest first
     */
    private function versionsWithNames(array $idsByBanner): array
    {
        if ($idsByBanner === []) {
            return [];
        }
        $rows = Db::fetchAll('SELECT idbanner, version, optional_services FROM ' . Schema::table(Schema::VERSION) . ' WHERE idbanner IN (' . Common::getSqlStringFieldsArray($idsByBanner)
            . ') ORDER BY idbanner, version DESC', array_keys($idsByBanner));
        $needed = $known = [];
        foreach ($rows as $row) {
            $idBanner = (int) $row['idbanner'];
            $new = array_diff(self::ids((string) $row['optional_services']), $known[$idBanner] ?? []);
            if (!isset($known[$idBanner]) || array_intersect($new, $idsByBanner[$idBanner]) !== []) {
                $needed[] = [$idBanner, (int) $row['version']];
            }
            $known[$idBanner] = [...($known[$idBanner] ?? []), ...$new];
        }

        return $needed;
    }

    /** @return array<string, string> by ID */
    private static function namesIn(string $json, string $language): array
    {
        $config = json_decode($json, true);
        $names = [];
        foreach (is_array($config) ? [...($config['categories'] ?? []), ...($config['services'] ?? [])] : [] as $item) {
            $texts = $item['texts'][$language] ?? $item['texts'][$config['defaultLanguage'] ?? ''] ?? [];
            $name = $texts['name'] ?? $texts['title'] ?? '';
            if (is_string($name) && $name !== '' && isset($item['id'])) {
                $names[$item['id']] ??= $name;
            }
        }

        return $names;
    }

    /** @return string[] */
    private static function ids(string $list): array
    {
        return $list === '' ? [] : explode(',', $list);
    }
}

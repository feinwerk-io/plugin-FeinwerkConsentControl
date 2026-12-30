<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Proof;

use Piwik\Common;
use Piwik\Date;
use Piwik\Db;
use Piwik\Plugins\FeinwerkConsentControl\Region\Rules;
use Piwik\Plugins\FeinwerkConsentControl\Store\DecisionStore;
use Piwik\Plugins\FeinwerkConsentControl\Store\Schema;

/**
 * What other plugins may read of banners and decisions. They use nothing else of this plugin's storage, so the tables can change. Days are UTC. Deleted
 * banners are included as long as their records are kept. Who calls it checks the access to the websites.
 */
class Statistics
{
    private const CONFIGURATIONS_AT_ONCE = 50;
    private const SITES_AT_ONCE = 200;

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
     * @return array<int, array{idSite: int, name: string, liveVersion: int, publishedBy: string, isRecording: bool, matomoMode: string, hasExemption: bool, isQuiet: bool, keptSince: string,
     *         versions: array<int, array{publishedAt: string, isRecording: bool, services: string[]}>}> by the ID of the banner.
     *         liveVersion: 0 when it is not published now. publishedBy: the login of the user who published it, empty when it is not published. isRecording: the published version counts decisions, or, within versions, this one.
     *         matomoMode of the newest version: "off" (the banner does not control Matomo), "always" (nobody is asked about Matomo: it is in a category that is always on, or it measures without cookies for good), "cookieless" (Matomo
     *         measures without cookies until the consent) or "consent" (Matomo measures only after it); empty: never published.
     *         hasExemption: the newest version lets Matomo measure visitors in France without a consent, under the exemption of the CNIL. The banner tells other plugins nothing of these visitors,
     *         but counts their refusals.
     *         isQuiet: the newest version never opens by itself. Visitors decide at a placeholder or in the settings, so there are few decisions, and hardly any refusal.
     *         keptSince: YYYY-MM-DD. The counts of earlier days are deleted, because the retention period of the banner is over.
     *         publishedAt: UTC. services: the optional services of the version and its optional categories without one.
     */
    public function banners(array $idSites): array
    {
        $result = [];
        // the query brings a whole configuration for each banner, so a Matomo with very many websites reads them bit by bit
        foreach (array_chunk($idSites, self::SITES_AT_ONCE) as $some) {
            $result += $this->bannersOf($some);
        }

        return $result;
    }

    /**
     * Whether one of these websites has or had a banner. Costs much less than banners().
     *
     * @param int[] $idSites
     */
    public function hasBanners(array $idSites): bool
    {
        return $idSites !== [] && (bool) Db::fetchOne('SELECT 1 FROM ' . Schema::table(Schema::BANNER) . ' WHERE idsite IN (' . Common::getSqlStringFieldsArray($idSites) . ') LIMIT 1', array_values($idSites));
    }

    /**
     * @param int[] $idSites
     * @return array<int, array{idSite: int, name: string, liveVersion: int, publishedBy: string, isRecording: bool, matomoMode: string, hasExemption: bool, isQuiet: bool, keptSince: string,
     *         versions: array<int, array{publishedAt: string, isRecording: bool, services: string[]}>}>
     */
    private function bannersOf(array $idSites): array
    {
        $rows = Db::fetchAll('SELECT b.idsite, b.idbanner, b.name, b.live_version, DATE(DATE_SUB(?, INTERVAL b.retention_months MONTH)) AS kept_since, v.version, v.published_at, v.published_by, v.optional_services, v.proof_mode,'
            . ' IF(v.version = (SELECT MAX(version) FROM ' . Schema::table(Schema::VERSION) . ' WHERE idbanner = b.idbanner), v.config, NULL) AS config FROM ' . Schema::table(Schema::BANNER) . ' b LEFT JOIN '
            . Schema::table(Schema::VERSION) . ' v ON v.idbanner = b.idbanner WHERE b.idsite IN (' . Common::getSqlStringFieldsArray($idSites) . ') ORDER BY b.idsite, b.idbanner, v.version', [Date::now()->getDatetime(), ...array_values($idSites)]);
        $result = [];
        foreach ($rows as $row) {
            $id = (int) $row['idbanner'];
            $live = (int) $row['live_version'];
            $result[$id] ??= ['idSite' => (int) $row['idsite'], 'name' => (string) $row['name'], 'liveVersion' => $live, 'publishedBy' => '', 'isRecording' => false, 'matomoMode' => '',
                'hasExemption' => false, 'isQuiet' => false, 'keptSince' => (string) $row['kept_since'], 'versions' => []];
            if ($row['version'] === null) {
                continue;
            }
            $version = (int) $row['version'];
            $result[$id]['versions'][$version] = ['publishedAt' => (string) $row['published_at'], 'isRecording' => $row['proof_mode'] !== 'off', 'services' => self::ids((string) $row['optional_services'])];
            if ($version === $live) {
                $result[$id]['isRecording'] = $result[$id]['versions'][$version]['isRecording'];
                $result[$id]['publishedBy'] = (string) $row['published_by'];
            }
            if ($row['config'] !== null) {
                $result[$id] = array_replace($result[$id], self::measuringIn((string) $row['config'], $result[$id]['versions'][$version]['services']));
            }
        }

        return $result;
    }

    /**
     * How Matomo measures in these versions. banners() tells it of the newest version only, because it takes the whole configuration of a version to know: ask for the versions you need.
     *
     * @param array<int, int[]> $versionsByBanner the versions, by the ID of the banner
     * @return array<int, array<int, array{isRecording: bool, matomoMode: string, hasExemption: bool, isQuiet: bool}>> by banner and version, as in banners(); an unknown version is missing
     */
    public function measuring(array $versionsByBanner): array
    {
        $versions = [];
        foreach ($versionsByBanner as $idBanner => $some) {
            foreach (array_unique($some) as $version) {
                $versions[] = [$idBanner, $version];
            }
        }
        $result = [];
        foreach (array_chunk($versions, self::CONFIGURATIONS_AT_ONCE) as $some) {
            $rows = Db::fetchAll('SELECT idbanner, version, proof_mode, optional_services, config FROM ' . Schema::table(Schema::VERSION) . ' WHERE '
                . implode(' OR ', array_fill(0, count($some), '(idbanner = ? AND version = ?)')) . ' ORDER BY idbanner, version', array_merge(...$some));
            foreach ($rows as $row) {
                $result[(int) $row['idbanner']][(int) $row['version']] = ['isRecording' => $row['proof_mode'] !== 'off'] + self::measuringIn((string) $row['config'], self::ids((string) $row['optional_services']));
            }
        }

        return $result;
    }

    /**
     * @param string[] $optional the optional services of the version
     * @return array{matomoMode: string, hasExemption: bool, isQuiet: bool}
     */
    private static function measuringIn(string $config, array $optional): array
    {
        $config = json_decode($config, true);
        $matomo = $config['matomo'] ?? [];
        $mode = is_string($matomo['mode'] ?? null) ? $matomo['mode'] : 'off';
        $isAsked = in_array($matomo['service'] ?? null, $optional, true);

        return ['matomoMode' => $mode === 'off' || $isAsked ? $mode : 'always', 'hasExemption' => $mode !== 'off' && $isAsked && in_array(Rules::FR_CNIL, $config['regions'] ?? [], true),
            'isQuiet' => ($config['behaviour']['opens'] ?? '') === 'never'];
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
        $names = $this->fromConfigurations($idsByBanner, static fn(string $config): array => self::namesIn($config, $language));
        $result = [];
        foreach ($idsByBanner as $idBanner => $ids) {
            $result[$idBanner] = array_combine($ids, array_map(static fn(string $id): string => $names[$idBanner][$id] ?? $id, $ids));
        }

        return $result;
    }

    /**
     * What services are for, from the newest version that has them. Meant for the IDs in banners() and selections(), as names() is.
     *
     * @param array<int, string[]> $idsByBanner the IDs, by the ID of the banner
     * @return array<int, array<string, array{category: string, isMatomo: bool}>> by banner and ID, in the order of $idsByBanner.
     *         category: the ID of its category; those of the templates are "statistics", "marketing" and "media", customers can have others. A category without a service is its own. Empty: unknown.
     *         isMatomo: with this service visitors allow Matomo itself
     */
    public function services(array $idsByBanner): array
    {
        $known = $this->fromConfigurations($idsByBanner, self::servicesIn(...));
        $result = [];
        foreach ($idsByBanner as $idBanner => $ids) {
            $result[$idBanner] = array_combine($ids, array_map(static fn(string $id): array => $known[$idBanner][$id] ?? ['category' => '', 'isMatomo' => false], $ids));
        }

        return $result;
    }

    /**
     * @param array<int, string[]> $idsByBanner
     * @param callable(string): array<string, mixed> $read what a configuration says, by ID
     * @return array<int, array<string, mixed>> by banner and ID; what a newer version says comes before what an older one says
     */
    private function fromConfigurations(array $idsByBanner, callable $read): array
    {
        $result = array_fill_keys(array_keys($idsByBanner), []);
        foreach (array_chunk($this->versionsThatTell(array_filter($idsByBanner)), self::CONFIGURATIONS_AT_ONCE) as $versions) {
            $rows = Db::fetchAll('SELECT idbanner, config FROM ' . Schema::table(Schema::VERSION) . ' WHERE ' . implode(' OR ', array_fill(0, count($versions), '(idbanner = ? AND version = ?)'))
                . ' ORDER BY idbanner, version DESC', array_merge(...$versions));
            foreach ($rows as $row) {
                $result[(int) $row['idbanner']] += $read((string) $row['config']);
            }
        }

        return $result;
    }

    /**
     * A configuration is large, so only the newest version is read and those that had something else.
     *
     * @param array<int, string[]> $idsByBanner
     * @return list<array{int, int}> banner and version, the newest first
     */
    private function versionsThatTell(array $idsByBanner): array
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

    /** @return array<string, array{category: string, isMatomo: bool}> by ID */
    private static function servicesIn(string $json): array
    {
        $config = json_decode($json, true);
        $services = [];
        foreach (is_array($config) ? $config['services'] ?? [] : [] as $service) {
            $services[$service['id']] = ['category' => (string) ($service['category'] ?? ''), 'isMatomo' => $service['id'] === ($config['matomo']['service'] ?? null)];
        }
        $used = array_column($services, 'category', 'category');
        foreach (is_array($config) ? $config['categories'] ?? [] : [] as ['id' => $id]) {
            if (!isset($used[$id])) {
                $services[$id] ??= ['category' => $id, 'isMatomo' => false];
            }
        }

        return $services;
    }

    /** @return string[] */
    private static function ids(string $list): array
    {
        return $list === '' ? [] : explode(',', $list);
    }
}

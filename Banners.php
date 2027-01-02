<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl;

use Piwik\Common;
use Piwik\Container\StaticContainer;
use Piwik\Date;
use Piwik\Exception\UnexpectedWebsiteFoundException;
use Piwik\Piwik;
use Piwik\Plugin\Manager;
use Piwik\Plugins\FeinwerkConsentControl\Access\CodeAccess;
use Piwik\Plugins\FeinwerkConsentControl\Check\Mark;
use Piwik\Plugins\FeinwerkConsentControl\Configuration\Changes;
use Piwik\Plugins\FeinwerkConsentControl\Configuration\Compiler;
use Piwik\Plugins\FeinwerkConsentControl\Configuration\ConfigValidator;
use Piwik\Plugins\FeinwerkConsentControl\Configuration\InvalidConfig;
use Piwik\Plugins\FeinwerkConsentControl\Configuration\Review;
use Piwik\Plugins\FeinwerkConsentControl\Configuration\Wording;
use Piwik\Plugins\FeinwerkConsentControl\Input\BadRequest;
use Piwik\Plugins\FeinwerkConsentControl\Publish\EmbedCode;
use Piwik\Plugins\FeinwerkConsentControl\Publish\Files;
use Piwik\Plugins\FeinwerkConsentControl\Publish\Publisher;
use Piwik\Plugins\FeinwerkConsentControl\Region\Measuring;
use Piwik\Plugins\FeinwerkConsentControl\Region\Place;
use Piwik\Plugins\FeinwerkConsentControl\Region\Rules;
use Piwik\Plugins\FeinwerkConsentControl\Store\BannerStore;
use Piwik\Plugins\FeinwerkConsentControl\Store\DecisionStore;
use Piwik\Plugins\FeinwerkConsentControl\TagManager\Containers;
use Piwik\Plugins\FeinwerkConsentControl\Presets\PrivacyText;
use Piwik\Plugins\FeinwerkConsentControl\Presets\Templates;
use Piwik\Plugins\LanguagesManager\API as Languages;
use Piwik\Plugins\SitesManager\API as SitesManager;
use Piwik\Site;
use Piwik\Tracker\Cache;
use Piwik\Translation\Translator;
use Piwik\Url;

/** What can be done with banners. The callers check the access to the website. */
class Banners
{
    private const MAX_NAME = 120;
    private const MAX_NOTE = 500;
    private const PERIODS = ['y' => 'Year', 'mo' => 'Month', 'w' => 'Week', 'd' => 'Day'];

    public function __construct(
        private readonly BannerStore $store,
        private readonly Publisher $publisher,
        private readonly Files $files,
        private readonly CodeAccess $code,
        private readonly Containers $containers,
        private readonly DecisionStore $decisions,
        private readonly Place $place,
        private readonly Measuring $measuring
    ) {
    }

    /** @return array[] */
    public function all(int $idSite): array
    {
        $banners = $this->store->forSite($idSite);
        $lastDays = $this->decisions->lastDays(array_column($banners, 'idBanner'));

        return array_map(fn(array $banner): array => $this->summary(self::readable($banner, $banner['newest']), $banner['newest'], $lastDays), $banners);
    }

    public function get(int $idSite, int $idBanner): array
    {
        $banner = $this->find($idSite, $idBanner);
        $newest = $this->store->newest($idBanner);
        $config = ConfigValidator::normalize($banner['draft']);

        return $this->summary($banner, $newest, $this->decisions->lastDays([$idBanner])) + ['config' => $config] + $this->review($banner, $config, $newest) + [
            'mayEditCode' => $this->code->mayEdit($idSite),
            'mayRemoveCode' => $this->code->hasPermission($idSite),
            'codeDelivered' => $this->code->isDelivered(),
        ];
    }

    /** A draft the database has damaged must not make the banner unusable: the last version takes its place, without one the template. */
    private static function readable(array $banner, ?array $newest): array
    {
        return ['draft' => $banner['draft'] ?? $newest['config'] ?? Templates::banner(['en'], '')] + $banner;
    }

    /**
     * @param array|null $newest the last published version, live or not
     * @param array<int, array{day: string, oldCode: string}> $lastDays by banner, see DecisionStore::lastDays()
     */
    private function summary(array $banner, ?array $newest, array $lastDays): array
    {
        $live = $banner['liveVersion'] > 0 ? $newest : null;

        return [
            'idBanner' => $banner['idBanner'],
            'idSite' => $banner['idSite'],
            'publicId' => $banner['publicId'],
            'name' => $banner['name'],
            'liveVersion' => $banner['liveVersion'],
            'lastVersion' => (int) ($newest['version'] ?? 0),
            'publishedAt' => $live['publishedAt'] ?? '',
            'publishedBy' => $live['publishedBy'] ?? '',
            'hasChanges' => $live === null || self::movedTo($banner) !== '' || self::isOther($live['config'], $banner['draft']),
            'draftRevision' => $banner['draftRevision'],
            'updatedAt' => $banner['updatedAt'],
            'updatedBy' => $banner['updatedBy'],
            'fileUrl' => $this->fileUrl($banner),
            'matomoUrl' => $live === null ? '' : $banner['matomoUrl'],
            'newMatomoUrl' => self::movedTo($banner),
            'codeVersion' => $banner['codeVersion'],
            'recordsDecisions' => $live !== null && ($live['config']['proof']['mode'] ?? '') !== 'off',
            'quiet' => ($live['config']['behaviour']['opens'] ?? '') === 'never',
            'lastDecisionDate' => $lastDays[$banner['idBanner']]['day'] ?? '',
            'lastOldCodeDate' => $live === null ? '' : $lastDays[$banner['idBanner']]['oldCode'] ?? '',
        ];
    }

    /** A version that cannot be read any more counts as different: the list still shows its banner, and publishing again repairs it. */
    private static function isOther($published, array $draft): bool
    {
        try {
            return Changes::between(ConfigValidator::normalize($published), ConfigValidator::normalize($draft))['changes'] !== [];
        } catch (\Throwable $e) {
            return true;
        }
    }

    private function fileUrl(array $banner): string
    {
        return $this->files->url(self::liveAddress($banner), $banner['publicId']);
    }

    /** The address of Matomo when it is another one than at the time a live banner was published, else ''. Publishing again brings it to the websites. */
    private static function movedTo(array $banner): string
    {
        return $banner['liveVersion'] > 0 && $banner['matomoUrl'] !== self::address($banner) ? self::address($banner) : '';
    }

    /** The address the websites load the banner from; of a banner that is not live, the one it would get. */
    private static function liveAddress(array $banner): string
    {
        return $banner['liveVersion'] > 0 ? $banner['matomoUrl'] : self::address($banner);
    }

    /** The address for the files of a banner. A script on the server may open Matomo as localhost, where no visitor gets: then a banner keeps the address it has. */
    private static function address(array $banner): string
    {
        $now = Files::matomoUrl();

        return $banner['matomoUrl'] !== '' && Url::isLocalHost((string) parse_url($now, PHP_URL_HOST)) ? $banner['matomoUrl'] : $now;
    }

    /** Consents to the last version still count when the banner was offline meanwhile, so it is compared with that one. */
    private function review(array $banner, array $config, ?array $newest): array
    {
        $changes = $newest === null ? ['changes' => [], 'askAgain' => false] : Changes::between(ConfigValidator::normalize($newest['config']), $config);
        $movedTo = self::movedTo($banner);
        if ($movedTo !== '') {
            $changes['changes'][] = ['code' => 'address', 'name' => $movedTo];
        }

        return ['hints' => Review::hints($config, $this->conditions($banner['idSite'])), 'changes' => $changes['changes'], 'recommendAskAgain' => $changes['askAgain'], 'replaceCode' => self::isCodeOther($banner, $config, $newest)];
    }

    /**
     * The exceptions a banner can have, and whether Matomo is ready for them.
     *
     * @return array{rules: list<array>, matomo: array{place: string, exempt: bool, hybridAvailable: bool, hybrid: bool}}
     */
    public function regions(int $idSite): array
    {
        $rules = Rules::all();

        return ['rules' => array_map(static fn(string $id): array => ['id' => $id] + $rules[$id], Rules::ALL), 'matomo' => $this->hybrid($this->conditions($idSite))];
    }

    /** What is on is there, whatever Matomo offers today. */
    private function hybrid(array $conditions): array
    {
        return $conditions + ['hybridAvailable' => $conditions['hybrid'] || $this->measuring->offersHybrid()];
    }

    /** @return array{place: string, exempt: bool, hybrid: bool} see Review::hints() */
    private function conditions(int $idSite): array
    {
        return ['place' => $this->place->precision(), 'exempt' => $this->measuring->isExempt($idSite), 'hybrid' => $this->measuring->isHybrid($idSite)];
    }

    /** Publishing $config changes the code for the website: who has built it in must replace it there. */
    private static function isCodeOther(array $banner, array $config, ?array $newest): bool
    {
        return $newest !== null && EmbedCode::mark($banner['matomoUrl'], ConfigValidator::normalize($newest['config'])) !== EmbedCode::mark(self::address($banner), $config);
    }

    /** @param string[] $languages */
    public function create(int $idSite, string $name, array $languages, string $operator, array $links = []): int
    {
        try {
            new Site($idSite);
        } catch (UnexpectedWebsiteFoundException $e) {
            throw new BadRequest("idSite: there is no website $idSite", 400, $e);
        }
        $config = $this->normalize(Templates::banner($languages, $operator, $links));

        return $this->store->create($idSite, self::name($name), $config, Piwik::getCurrentUserLogin());
    }

    /** @param mixed $config decoded JSON */
    public function update(int $idSite, int $idBanner, int $revision, $config, string $name): void
    {
        $banner = $this->find($idSite, $idBanner);
        $config = $this->normalize($config);
        $name = trim($name) === '' ? $banner['name'] : self::name($name);
        if ($banner['draftRevision'] !== $revision) {
            // the draft is saved, only the answer got lost on the way to the browser, which sends the same once more
            if ($name === $banner['name'] && $config === $this->normalize($banner['draft'])) {
                return;
            }
            throw self::conflict();
        }
        $this->checkCode($idSite, $banner, $config);
        if (!$this->store->saveDraft($idBanner, $revision, $name, $config, Piwik::getCurrentUserLogin())) {
            throw self::conflict();
        }
    }

    /**
     * Checks a configuration without saving it.
     *
     * @param mixed $config decoded JSON
     */
    public function check(int $idSite, int $idBanner, $config): array
    {
        $banner = $this->find($idSite, $idBanner);
        try {
            $config = ConfigValidator::normalize($config);
        } catch (InvalidConfig $e) {
            return ['valid' => false, 'errors' => $e->errors, 'hints' => [], 'changes' => [], 'recommendAskAgain' => false, 'replaceCode' => false, 'preview' => null];
        }

        return ['valid' => true, 'errors' => []] + $this->review($banner, $config, $this->store->newest($idBanner)) + ['preview' => $this->publisher->compile(['matomoUrl' => Files::matomoUrl()] + $banner, 0, 1, $config)];
    }

    /** @return string[] the containers of the Tag Manager that could not be written again */
    public function publish(int $idSite, int $idBanner, int $revision, bool $askAgain, string $note): array
    {
        $banner = $this->findRevision($idSite, $idBanner, $revision);
        $config = $this->normalize($banner['draft']);
        $this->checkCodeToPublish($idSite, $banner, $config);
        $stops = array_filter(Review::hints($config), static fn(array $h): bool => $h['level'] === Review::STOP);
        if ($stops !== []) {
            throw new BadRequest('The banner is not complete: ' . implode(', ', array_map(static fn(array $h): string => "{$h['path']} ({$h['code']})", array_slice($stops, 0, 10))));
        }
        if (mb_strlen($note, 'UTF-8') > self::MAX_NOTE) {
            throw new BadRequest('note: must have at most ' . self::MAX_NOTE . ' characters');
        }
        $published = false;
        try {
            $this->store->exclusively($idBanner, function () use ($idSite, $idBanner, $banner, $revision, $config, $askAgain, $note, &$published): void {
                $version = $this->store->publish($idBanner, $revision, [
                    'config' => $config,
                    'services' => Compiler::choices($config),
                    'askAgain' => $askAgain,
                    'login' => Piwik::getCurrentUserLogin(),
                    'confirmation' => Piwik::translate('FeinwerkConsentControl_ConfirmationText'),
                    'note' => trim($note),
                    'pluginVersion' => self::pluginVersion(),
                    'matomoUrl' => self::address($banner),
                    'codeChanged' => self::isCodeOther($banner, $config, $this->store->newest($idBanner)),
                ]);
                if ($version === null) {
                    throw self::conflict();
                }
                $published = true;
                $this->publisher->write($this->find($idSite, $idBanner));
            });
        } catch (\Throwable $e) {
            if ($published) {
                $this->writeOldFiles($banner);
            }
            throw $e;
        }

        return $this->tellOthers($idSite);
    }

    /**
     * The tracker and the containers of the Tag Manager know the banners of a website.
     *
     * @return string[] the containers that could not be written again
     */
    private function tellOthers(int $idSite): array
    {
        Cache::deleteCacheWebsiteAttributes($idSite);

        return $this->containers->regenerate($idSite);
    }

    /** Publishing failed half-way: the files must fit the version that is still the live one. */
    private function writeOldFiles(array $banner): void
    {
        try {
            $this->publisher->refresh($banner['idSite'], $banner['idBanner'], $banner['publicId']);
        } catch (\Throwable $e) {
            // the reason of the failure itself is reported
        }
    }

    public function unpublish(int $idSite, int $idBanner): array
    {
        $banner = $this->find($idSite, $idBanner);
        $this->store->exclusively($idBanner, function () use ($banner): void {
            $this->store->unpublish($banner['idBanner'], Piwik::getCurrentUserLogin());
            $this->publisher->remove($banner['publicId']);
        });

        return $this->tellOthers($idSite);
    }

    public function delete(int $idSite, int $idBanner): array
    {
        $banner = $this->find($idSite, $idBanner);
        $this->store->exclusively($idBanner, function () use ($banner): void {
            $this->store->markDeleted($banner['idBanner'], Piwik::getCurrentUserLogin());
            $this->publisher->remove($banner['publicId']);
        });

        return $this->tellOthers($idSite);
    }

    /** Matomo has deleted the website. */
    public function deleteSite(int $idSite): void
    {
        foreach ($this->store->publicIds($idSite) as $idBanner => $publicId) {
            $this->store->exclusively($idBanner, function () use ($idBanner, $publicId): void {
                $this->store->markDeleted($idBanner, Piwik::getCurrentUserLogin());
                $this->publisher->remove($publicId);
            });
        }
        $this->store->deleteSite($idSite);
    }

    public function versions(int $idSite, int $idBanner): array
    {
        $banner = $this->find($idSite, $idBanner);

        return array_map(static fn(array $v): array => $v + ['live' => $v['version'] === $banner['liveVersion']], $this->store->versions($idBanner));
    }

    public function version(int $idSite, int $idBanner, int $version): array
    {
        $this->find($idSite, $idBanner);
        $found = $this->store->findVersion($idBanner, $version);
        if ($found === null) {
            throw new BadRequest("version: banner $idBanner has no version $version", 404);
        }

        return $found;
    }

    public function wording(int $idSite, int $idBanner, int $version): array
    {
        $found = $this->version($idSite, $idBanner, $version);
        $texts = Wording::of($this->normalize($found['config']), [
            'first' => Piwik::translate('FeinwerkConsentControl_UiTexts_first'),
            'settings' => Piwik::translate('FeinwerkConsentControl_UiTexts_settings'),
            'placeholder' => Piwik::translate('FeinwerkConsentControl_UiTexts_placeholder'),
            'reopen' => Piwik::translate('FeinwerkConsentControl_UiText_reopen'),
            'gpcOnly' => Piwik::translate('FeinwerkConsentControl_UiWordingGpc'),
            'exemptOnly' => Piwik::translate('FeinwerkConsentControl_UiWordingExempt'),
            'fill' => Piwik::translate('FeinwerkConsentControl_UiWordingFill'),
            'spoken' => Piwik::translate('FeinwerkConsentControl_UiWordingSpoken'),
        ], [self::class, 'nameIn']);

        return [
            'website' => Common::unsanitizeInputValue(Site::getNameFor($idSite)),
            'websiteUrl' => Common::unsanitizeInputValue(Site::getMainUrlFor($idSite)),
            'version' => $version,
            'publishedAt' => $found['publishedAt'],
            'publishedBy' => $found['publishedBy'],
            'publishedWith' => $found['pluginVersion'],
            'createdAt' => Date::now()->getDatetime(),
            'createdWith' => self::pluginVersion(),
            'texts' => array_map(static fn($language, string $text): array => ['language' => (string) $language, 'text' => $text], array_keys($texts), $texts),
        ];
    }

    private static function pluginVersion(): string
    {
        return (string) Manager::getInstance()->getLoadedPlugin('FeinwerkConsentControl')->getVersion();
    }

    /** A country ("US") or a duration ("13mo") in the words of a language; one that Matomo cannot name stays as it is. */
    public static function nameIn(string $what, string $language): string
    {
        // Matomo speaks "de", not "de-at"
        $language = Languages::getInstance()->isLanguageAvailable($language, true) ? $language : explode('-', $language)[0];
        if (!preg_match('/^(\d+)(y|mo|w|d|h|min)$/', $what, $m)) {
            $name = Piwik::translate("Intl_Country_$what", [], $language);

            return $name === "Intl_Country_$what" ? $what : $name;
        }
        if (isset(self::PERIODS[$m[2]])) {
            return "$m[1] " . Piwik::translate('Intl_Period' . self::PERIODS[$m[2]] . ((int) $m[1] === 1 ? '' : 's'), [], $language);
        }

        return Piwik::translate($m[2] === 'h' ? 'Intl_NHoursShort' : 'Intl_NMinutesShort', [$m[1]], $language);
    }

    public function restore(int $idSite, int $idBanner, int $version, int $revision): void
    {
        $this->update($idSite, $idBanner, $revision, $this->version($idSite, $idBanner, $version)['config'], '');
    }

    public function embedCode(int $idSite, int $idBanner): array
    {
        $banner = $this->find($idSite, $idBanner);
        $config = $banner['liveVersion'] > 0 ? $this->version($idSite, $idBanner, $banner['liveVersion'])['config'] : $banner['draft'];
        $url = $this->fileUrl($banner);

        return ['published' => $banner['liveVersion'] > 0, 'inline' => EmbedCode::inline($url, self::liveAddress($banner), ConfigValidator::normalize($config)), 'script' => EmbedCode::script($url), 'fileUrl' => $url, 'publicId' => $banner['publicId'], 'sinceVersion' => $banner['codeVersion']];
    }

    /** What the page needs to open the website for a check. */
    public function websiteCheck(int $idSite, int $idBanner, string $openedFrom = ''): array
    {
        $banner = $this->find($idSite, $idBanner);
        if ($banner['liveVersion'] === 0) {
            throw new BadRequest('idBanner: this banner is not published, so the website does not have it yet. Publish it first');
        }
        if ($openedFrom !== '' && !self::isOwnOrigin($openedFrom, $banner['matomoUrl'])) {
            throw new BadRequest('openedFrom: must be the origin of a page of this Matomo, such as https://matomo.example.org, with a host from trusted_hosts in its configuration; or empty');
        }
        $urls = array_map([Common::class, 'unsanitizeInputValue'], SitesManager::getInstance()->getSiteUrlsFromId($idSite));

        return ['mark' => Mark::issue($idSite, $idBanner, StaticContainer::get(Translator::class)->getCurrentLanguage(), $openedFrom, time()), 'validSeconds' => Mark::SECONDS,
            'urls' => array_values(preg_grep('~^https?://[^/]~i', $urls))];
    }

    /**
     * What a check finds goes only to Matomo itself. Compared with what is stored, never with the host of the request: who sends it chooses that one. Url::isValidHost() is no help here either, it agrees to every host
     * when the check of hosts is off, and without trusted hosts it writes the one it is asked about into the configuration.
     */
    private static function isOwnOrigin(string $origin, string $matomoUrl): bool
    {
        if (strlen($origin) > 255 || !preg_match('~^https?://(([a-z0-9._-]+|\[[0-9a-f:.]+\])(?::\d{1,5})?)$~Di', $origin, $m)) {
            return false;
        }
        $published = (string) parse_url($matomoUrl, PHP_URL_HOST);
        $trusted = array_filter(Url::getTrustedHosts(), static fn($host): bool => is_string($host) && $host !== '');
        foreach ([strtolower($m[1]), strtolower($m[2])] as $host) { // behind a proxy the configuration often does not have the port the browser sees
            if ($host === strtolower($published) || in_array($host, Url::getLocalHostnames(), true)) {
                return true;
            }
            foreach ($trusted as $own) { // with its subdomains, as Matomo does
                if (str_ends_with(".$host", '.' . strtolower($own))) {
                    return true;
                }
            }
        }

        return false;
    }

    /** From the draft: text and banner can go live together. $language: empty for the default one of the banner. */
    public function privacyText(int $idSite, int $idBanner, string $language): array
    {
        $banner = $this->find($idSite, $idBanner);
        $config = ConfigValidator::normalize($banner['draft']);
        $result = PrivacyText::of($config, $banner['publicId'], $language === '' ? $config['defaultLanguage'] : $language, $this->conditions($idSite) + ['visits' => $this->measuring->wantsChoices($idSite)]);
        $result['notes'] = array_map(static fn(string $note): string => Piwik::translate("FeinwerkConsentControl_PrivacyNote_$note"), $result['notes']);

        return $result;
    }

    public function find(int $idSite, int $idBanner): array
    {
        $banner = $this->store->find($idSite, $idBanner);
        if ($banner === null) {
            throw new BadRequest("idBanner: website $idSite has no banner $idBanner", 404);
        }

        return $banner['draft'] === null ? self::readable($banner, $this->store->newest($idBanner)) : $banner;
    }

    /** What is checked must be what is saved or published. */
    private function findRevision(int $idSite, int $idBanner, int $revision): array
    {
        $banner = $this->find($idSite, $idBanner);
        if ($banner['draftRevision'] !== $revision) {
            throw self::conflict();
        }

        return $banner;
    }

    private function checkCode(int $idSite, array $banner, array $new): void
    {
        $old = ConfigValidator::normalize($banner['draft']);
        if (CodeAccess::adds($old, $new) && !$this->code->mayEdit($idSite)) {
            throw new BadRequest(Piwik::translate('FeinwerkConsentControl_ErrorCodeNotAllowed'), 403);
        }
        if (!CodeAccess::loses($old, $new) || $this->code->hasPermission($idSite)) {
            return;
        }
        // whoever has just added a service may also take it away again
        $newest = $this->store->newest($banner['idBanner']);
        if (CodeAccess::loses($old, $new, $newest === null ? CodeAccess::NOTHING : ConfigValidator::normalize($newest['config']))) {
            throw new BadRequest(Piwik::translate('FeinwerkConsentControl_ErrorCodeNotAllowed'), 403);
        }
    }

    /**
     * Whoever saved the code may have lost the permission since, or it is the unfinished work of somebody else. Code that is live already may stay. While own code is
     * switched off, none is delivered, but it would be as soon as the switch is on again.
     */
    private function checkCodeToPublish(int $idSite, array $banner, array $config): void
    {
        $live = $banner['liveVersion'] > 0 ? $this->store->findVersion($banner['idBanner'], $banner['liveVersion']) : null;
        $old = $live === null ? CodeAccess::NOTHING : ConfigValidator::normalize($live['config']);
        if ((CodeAccess::adds($old, $config) || CodeAccess::loses($old, $config)) && !$this->code->hasPermission($idSite)) {
            throw new BadRequest(Piwik::translate('FeinwerkConsentControl_ErrorCodeNotAllowed'), 403);
        }
    }

    private function normalize($config): array
    {
        try {
            return ConfigValidator::normalize($config);
        } catch (InvalidConfig $e) {
            throw new BadRequest($e->getMessage(), 400, $e);
        }
    }

    private static function name(string $name): string
    {
        $name = trim($name);
        if ($name === '' || mb_strlen($name, 'UTF-8') > self::MAX_NAME || preg_match('/[\x00-\x1f]/', $name)) {
            throw new BadRequest('name: must have 1 to ' . self::MAX_NAME . ' characters');
        }

        return $name;
    }

    private static function conflict(): BadRequest
    {
        return new BadRequest(Piwik::translate('FeinwerkConsentControl_ErrorConflict'), 409);
    }
}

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
use Piwik\Option;
use Piwik\Piwik;
use Piwik\Plugin\Manager as PluginManager;
use Piwik\Plugins\FeinwerkConsentControl\ConnectorInstaller\ConnectorInstaller;
use Piwik\Plugins\FeinwerkConsentControl\Feedback\PluginFeedback;
use Piwik\Plugins\FeinwerkConsentControl\Feedback\PluginReport;
use Piwik\Plugins\FeinwerkConsentControl\Input\BadRequest;
use Piwik\Plugins\FeinwerkConsentControl\Store\DecisionStore;
use Piwik\Plugins\FeinwerkConsentControl\Presets\Templates;
use Piwik\Version;

/**
 * Consent banners of a website: create a banner, change its draft, check and publish it, read the record of decisions.
 *
 * A banner has one draft and any number of published versions. Visitors see only the live version, a JavaScript file that the website loads
 * (getEmbedCode). A change of the draft reaches them with publishBanner. All methods need admin access to the website, only sendReport needs
 * no more than view access. Times are UTC (YYYY-MM-DD HH:MM:SS). The owner of the website is responsible for texts, services and settings: hints are no legal advice.
 *
 * The configuration (parameter config, field config) is a JSON object with schema 1:
 * defaultLanguage ("de"), operator (name of who runs the website), behaviour {storage: cookie|local, cookieDomain, acceptDays and rejectDays:
 * 1 to 400, gpc: reject|ask, callbackTimeout: ms, opens: visit|later|never (visit, the default: the banner opens at once until the
 * visitor has decided. later: when the first of openSeconds (1 to 600), openScroll (percent of the page, 1 to 100) and openInteraction (true: scrolling,
 * a click, a tap or a key) happens on a page; 0 and false switch one off, and one of them is needed. never: it never opens by itself, visitors decide
 * at the placeholder of a blocked video or map, or in the settings)}, regions [exceptions for visitors from certain
 * places, see getRegions: "us-gpc" (where a US state makes Global Privacy Control binding, it counts as a refusal although behaviour.gpc is "ask"),
 * "fr-cnil" (France: Matomo measures without consent while it enforces the settings of the CNIL)], design {layout: box|bar|dialog,
 * position: left|right|top|bottom, compact: true makes the bar as low as possible (only with layout bar: the title is there for screen readers alone, the settings are a
 * link beside the privacy policy), colorMode: auto|light|dark, closeButton, reopen: icon|link, reopenSide: left|right, radius, fontSize, light and dark: {background, text, button, buttonText, link} as #rrggbb},
 * google {enabled, waitForUpdate: ms, adsDataRedaction, urlPassthrough, map: {ad_storage: id of a category or service, ...}}, matomo {mode:
 * off|cookieless|consent, service: id of the service whose consent counts for Matomo (empty with cookieless: Matomo measures without cookies for
 * good and nobody is asked about it)}, proof {mode: off|anonymous|id, retentionMonths}, texts {language: {title, intro, accept, reject, ...}},
 * introCovers {language: [transferNote|profilesNote|closeNote]} (the notes your own intro already contains, so that their texts may stay empty: it only ends the hint that they
 * are missing), categories [{id, required, texts: {language: {title, description}}, code}], services [{id, category, provider, address, countries: ["IE"],
 * privacyUrl, profiles, priority: lower starts first, dependsOn: [ids], reloadOnRevoke, texts: {language: {name, purpose, retention, recipients,
 * transfer, intro}}, storage: [{type: cookie|local|session|indexeddb, match: exact|wildcard|regex, name, domain, path, duration: "13mo"}],
 * scripts: [https addresses], code}], code. "code" is JavaScript per event: active, beforeGrant, afterGrant, beforeRevoke, afterRevoke. The easiest way: read
 * a banner with getBanner, change config and send it back with updateDraft.
 *
 * @method static \Piwik\Plugins\FeinwerkConsentControl\API getInstance()
 */
class API extends \Piwik\Plugin\API
{
    private const MAX_CONFIG_BYTES = 2000000;
    private const MAX_ROWS = 1000;

    /** Values arrive as they were sent: every method checks them itself, and the pages escape what they show. */
    protected $autoSanitizeInputParams = false;

    private Banners $banners;
    private DecisionStore $decisions;

    public function __construct(Banners $banners, DecisionStore $decisions)
    {
        $this->banners = $banners;
        $this->decisions = $decisions;
    }

    /**
     * Lists the consent banners of a website, without their configuration. Use it to find the idBanner for the other methods.
     *
     * @param int $idSite ID of the website
     * @return array[] one per banner: idBanner, idSite, publicId (part of the file name), name, liveVersion (0: not published), lastVersion
     *         (number of the last published version, also when it is offline now; 0: never published), publishedAt, publishedBy, hasChanges (the draft differs from the live version, or Matomo has another address than when it was published), draftRevision, updatedAt, updatedBy, fileUrl,
     *         matomoUrl (address of Matomo the websites load the banner from, empty: not published), newMatomoUrl (the address Matomo is opened under now, when it is another one: the next publishing
     *         brings it to the websites; else empty), codeVersion (since this version the code of getEmbedCode is as it is now; 0: never published),
     *         recordsDecisions (the live version records decisions), quiet (the live version never opens by itself, so decisions are rare), lastDecisionDate (YYYY-MM-DD in UTC of the newest decision, empty: none yet; when a banner is live, records
     *         decisions, is not quiet and has none, its code is probably missing on the website), lastOldCodeDate (YYYY-MM-DD in UTC of the newest decision from a page of the website whose code is not
     *         the one of getEmbedCode any more: replace it there; done when lastDecisionDate is more than seven days later; counts since the live version was published, empty: none)
     */
    public function getBanners(int $idSite): array
    {
        return $this->run($idSite, fn(): array => $this->banners->all($idSite));
    }

    /**
     * Reads one banner with the configuration of its draft and everything to look at before publishing.
     *
     * @param int $idSite ID of the website
     * @param int $idBanner ID of the banner (getBanners)
     * @return array the fields of getBanners plus config (the draft), hints (list of {code, level: stop|warn, path, values}; "stop" keeps the banner
     *         from being published), changes (list of {code, name} against the last published version; code "address": Matomo has another address now, publish again to use it), recommendAskAgain (true when a service, purpose,
     *         provider or country is new), replaceCode (true: publishing this draft changes the code of getEmbedCode, and it has to be replaced on the website), mayEditCode (you may change own code and script addresses), mayRemoveCode (you may remove them, also while they are
     *         switched off), codeDelivered (false: switched off in Matomo)
     */
    public function getBanner(int $idSite, int $idBanner): array
    {
        return $this->run($idSite, fn(): array => $this->banners->get($idSite, $idBanner));
    }

    /**
     * Creates a banner with the template texts, the categories "necessary" and "statistics" and Matomo as its first service. Nothing is published.
     *
     * @param int $idSite ID of the website
     * @param string $name name of the banner in Matomo, 1 to 120 characters; visitors never see it
     * @param string $languages comma-separated language codes, the first one is the default, for example "de,en". Templates exist for de, en, fr, es and it,
     *        other languages start with the English texts
     * @param string $operator name of the company or person who runs the website, as the banner names it; can follow later
     * @param string $privacyUrl address of the privacy policy, https or an address on the same website such as "/privacy", for every language; can follow later
     * @param string $imprintUrl address of the legal notice, as privacyUrl; can follow later
     * @return array the new banner as getBanner returns it
     */
    public function createBanner(int $idSite, string $name, string $languages = 'en', string $operator = '', string $privacyUrl = '', string $imprintUrl = ''): array
    {
        return $this->run($idSite, function () use ($idSite, $name, $languages, $operator, $privacyUrl, $imprintUrl): array {
            $links = ['privacyUrl' => trim($privacyUrl), 'imprintUrl' => trim($imprintUrl)];

            return $this->banners->get($idSite, $this->banners->create($idSite, $name, self::languages($languages), trim($operator), $links));
        });
    }

    /**
     * Saves the draft of a banner. Visitors see the change only after publishBanner.
     *
     * @param int $idSite ID of the website
     * @param int $idBanner ID of the banner
     * @param string $config the whole configuration as JSON (see the description of this API); parts that are missing get their default
     * @param int $draftRevision the draftRevision that getBanner returned. When somebody has saved something else since then, nothing is saved (HTTP 409); the same draft sent once more is no error
     * @param string $name new name of the banner; empty: stays as it is
     * @return array the banner as getBanner returns it, with the new draftRevision
     */
    public function updateDraft(int $idSite, int $idBanner, string $config, int $draftRevision, string $name = ''): array
    {
        return $this->run($idSite, function () use ($idSite, $idBanner, $config, $draftRevision, $name): array {
            $this->banners->update($idSite, $idBanner, $draftRevision, self::decode($config), $name);

            return $this->banners->get($idSite, $idBanner);
        });
    }

    /**
     * Checks a configuration without saving it. Use it before updateDraft to see all mistakes at once.
     *
     * @param int $idSite ID of the website
     * @param int $idBanner ID of the banner the configuration is meant for
     * @param string $config the whole configuration as JSON
     * @return array valid (false: updateDraft would refuse it), errors (list of {path, rule, allowed, values: the numbers and words in the rule}), hints, changes, recommendAskAgain and replaceCode as in getBanner, preview
     *         (the configuration the banner script would get, null when not valid)
     */
    public function checkDraft(int $idSite, int $idBanner, string $config): array
    {
        return $this->run($idSite, fn(): array => $this->banners->check($idSite, $idBanner, self::decode($config)));
    }

    /**
     * Publishes the draft as the next version: visitors get it with their next page view. Read hints and changes of getBanner first. Your name, the time and the
     * confirmation are stored with the version.
     *
     * @param int $idSite ID of the website
     * @param int $idBanner ID of the banner
     * @param int $draftRevision the draftRevision of the draft you have checked. When it has changed since then, nothing is published (HTTP 409)
     * @param bool $confirmed must be 1: the owner of the website has checked the texts, services and settings and is responsible for them
     * @param bool $askAgain 1: earlier choices of visitors no longer count and everybody is asked again. Recommended when recommendAskAgain is true. 0: earlier choices
     *        stay valid, and a service that is new stays blocked for these visitors
     * @param string $note what has changed, for your own record, at most 500 characters
     * @return array the banner as getBanner returns it, with the new liveVersion and draftRevision (codeVersion is the same number: replace the code on the website), plus failedContainers (names of containers of Matomo Tag Manager that
     *         could not be written again; Matomo tries it again every hour, publishing the container there does it at once)
     */
    public function publishBanner(int $idSite, int $idBanner, int $draftRevision, bool $confirmed = false, bool $askAgain = false, string $note = ''): array
    {
        return $this->run($idSite, function () use ($idSite, $idBanner, $draftRevision, $confirmed, $askAgain, $note): array {
            if (!$confirmed) {
                throw new BadRequest('confirmed: must be 1. ' . Piwik::translate('FeinwerkConsentControl_ConfirmationText'));
            }
            $failed = $this->banners->publish($idSite, $idBanner, $draftRevision, $askAgain, $note);

            return $this->banners->get($idSite, $idBanner) + ['failedContainers' => $failed];
        });
    }

    /**
     * Takes a banner off the website: its file is removed. While its code or its tag is still on the website, nothing is allowed there, because the banner cannot ask: Matomo
     * and Google stay locked as the banner locked them. Remove the code or the tag to end that. Draft, versions and the record of decisions stay.
     *
     * @param int $idSite ID of the website
     * @param int $idBanner ID of the banner
     * @return array the banner as getBanner returns it, with liveVersion 0, plus failedContainers as in publishBanner
     */
    public function unpublishBanner(int $idSite, int $idBanner): array
    {
        return $this->run($idSite, function () use ($idSite, $idBanner): array {
            $failed = $this->banners->unpublish($idSite, $idBanner);

            return $this->banners->get($idSite, $idBanner) + ['failedContainers' => $failed];
        });
    }

    /**
     * Deletes a banner and its file. This cannot be undone. The published versions and the record of decisions stay in the database until the retention period is over,
     * then they are deleted too. Remove its code or its tag from the website as well: while a banner tag names a banner that is gone, it keeps Matomo and Google switched off.
     *
     * @param int $idSite ID of the website
     * @param int $idBanner ID of the banner
     * @return array{deleted: int, failedContainers: string[]} the ID of the deleted banner; failedContainers as in publishBanner
     */
    public function deleteBanner(int $idSite, int $idBanner): array
    {
        return $this->run($idSite, function () use ($idSite, $idBanner): array {
            return ['deleted' => $idBanner, 'failedContainers' => $this->banners->delete($idSite, $idBanner)];
        });
    }

    /**
     * Lists the published versions of a banner, newest first: who published what and when.
     *
     * @param int $idSite ID of the website
     * @param int $idBanner ID of the banner
     * @return array[] one per version: version, askRevision, askedAgain, publishedAt, publishedBy, confirmation (the confirmed sentence), note, pluginVersion, live
     */
    public function getVersions(int $idSite, int $idBanner): array
    {
        return $this->run($idSite, fn(): array => $this->banners->versions($idSite, $idBanner));
    }

    /**
     * Reads one published version with its texts, services and settings, for example to show what visitors saw at a certain time.
     *
     * @param int $idSite ID of the website
     * @param int $idBanner ID of the banner
     * @param int $version number of the version (getVersions)
     * @return array the fields of getVersions plus config
     */
    public function getVersion(int $idSite, int $idBanner, int $version): array
    {
        return $this->run($idSite, fn(): array => $this->banners->version($idSite, $idBanner, $version));
    }

    /**
     * Returns the texts a published version shows to visitors, as plain text: both views of the banner with every service, the placeholder for blocked content and the
     * button that opens the settings. It goes with the record of consents (getDecisions, field version). The text is made now, from the stored settings of the version:
     * when publishedWith and createdWith differ, details can differ from what visitors saw then.
     *
     * @param int $idSite ID of the website
     * @param int $idBanner ID of the banner
     * @param int $version number of the version (getVersions)
     * @return array website (name), websiteUrl, version, publishedAt and createdAt (UTC, YYYY-MM-DD hh:mm:ss), publishedBy (login), publishedWith and createdWith (version of
     *         this plugin then and now), texts (one per language of the banner: language, a code such as "de", and text, line ends "\n"; names of the views and remarks in
     *         round brackets are in the language of the user)
     */
    public function getVersionWording(int $idSite, int $idBanner, int $version): array
    {
        return $this->run($idSite, fn(): array => $this->banners->wording($idSite, $idBanner, $version));
    }

    /**
     * Copies a published version into the draft. The present draft is lost. Nothing is published.
     *
     * @param int $idSite ID of the website
     * @param int $idBanner ID of the banner
     * @param int $version number of the version to copy
     * @param int $draftRevision the draftRevision that getBanner returned
     * @return array the banner as getBanner returns it
     */
    public function restoreVersion(int $idSite, int $idBanner, int $version, int $draftRevision): array
    {
        return $this->run($idSite, function () use ($idSite, $idBanner, $version, $draftRevision): array {
            $this->banners->restore($idSite, $idBanner, $version, $draftRevision);

            return $this->banners->get($idSite, $idBanner);
        });
    }

    /**
     * Returns the code that puts a banner on the website. It belongs into the head, before all other scripts.
     *
     * @param int $idSite ID of the website
     * @param int $idBanner ID of the banner
     * @return array{published: bool, inline: string, script: string, fileUrl: string, publicId: string, sinceVersion: int} inline: the recommended block; script: one line for websites with a strict
     *         Content Security Policy; publicId: for the banner tag of Matomo Tag Manager; sinceVersion: the code is as it is now since this version of the banner, one copied before must be replaced
     *         on the website (0: never published)
     */
    public function getEmbedCode(int $idSite, int $idBanner): array
    {
        return $this->run($idSite, fn(): array => $this->banners->embedCode($idSite, $idBanner));
    }

    /**
     * Prepares a check of the website in a browser: whether its pages have this banner, which services load or store something before the consent, and which services and banners of other
     * providers the website has that are not in this banner. Open one of the urls in a browser, with "#" and the mark behind the address. The banner there recognises the mark, and a panel on the page
     * shows the findings. The choice in that browser is forgotten first, so the page is like new. Without a browser there is no result: Matomo does not open the website itself and stores nothing of a check.
     *
     * @param int $idSite ID of the website
     * @param int $idBanner ID of the banner, it has to be published
     * @param string $openedFrom only for a page of this Matomo that opens the website with window.open and wants to be told the findings: its origin, such as https://matomo.example.org. The host has to be
     *        one of trusted_hosts in the configuration of Matomo, or the one the banner is published under. Empty (default): the findings stand only in the panel on the website
     * @return array{mark: string, validSeconds: int, urls: string[]} mark: a sign for this banner, in the language of the user. validSeconds: how long it counts. urls: the addresses of the website in Matomo,
     *         the main one first; any other page with this banner works as well, also one of a test system
     */
    public function createWebsiteCheck(int $idSite, int $idBanner, string $openedFrom = ''): array
    {
        return $this->run($idSite, fn(): array => $this->banners->websiteCheck($idSite, $idBanner, Common::unsanitizeInputValue($openedFrom)));
    }

    /**
     * Writes a sample for the privacy policy of the website: what the banner stores in the browser and on the server, for how long and on which legal basis. It
     * follows the settings of the draft, and for legal regions also what Matomo is set up for (see getRegions), so read it again when they change. It is a suggestion, no legal advice, and covers only the banner, not Matomo or the
     * services in it: pass the notes on with the text, somebody has to check it and to fill in what stands in square brackets.
     *
     * @param int $idSite ID of the website
     * @param int $idBanner ID of the banner
     * @param string $textLanguage one language code of the text: "de", "en", "fr", "es" or "it", for others it is English. Empty: the default language of the banner
     * @return array{language: string, text: string, html: string, notes: string[]} language of the text, the text with an empty line between paragraphs (the first one is the
     *         heading), the same as HTML, and what the owner of the website has to know before using it, in the language of the user
     */
    public function getPrivacyText(int $idSite, int $idBanner, string $textLanguage = ''): array
    {
        // not "language": Matomo reads that one itself and would answer in it, the notes too
        return $this->run($idSite, function () use ($idSite, $idBanner, $textLanguage): array {
            $list = trim($textLanguage) === '' ? [''] : self::languages($textLanguage, 'textLanguage');
            if (count($list) > 1) {
                throw new BadRequest('textLanguage: must be one language code, for example: de');
            }

            return $this->banners->privacyText($idSite, $idBanner, $list[0]);
        });
    }

    /**
     * Lists the services with a template (Google Ads, YouTube and others). An entry can be added to services of a configuration as it is, as soon as its
     * category is in categories: getTextTemplates has the title and description of "marketing" and "media" for every language. The facts come from the providers' own
     * pages: check them, they change.
     *
     * @param int $idSite ID of the website
     * @param string $languages comma-separated language codes of the banner, for example "de,en"
     * @return array[] services as in the configuration
     */
    public function getServiceTemplates(int $idSite, string $languages = 'en'): array
    {
        return $this->run($idSite, static function () use ($languages): array {
            $list = self::languages($languages);

            return array_map(static fn(array $s): array => Templates::service($s, $list), Templates::services());
        });
    }

    /**
     * Lists the exceptions for visitors from certain places that a banner can have (regions in the configuration), and whether Matomo is ready for them. Use it before
     * you change regions. The place comes from the location database of Matomo when the banner opens; where it is not known, the rule for everybody counts.
     *
     * @param int $idSite ID of the website
     * @return array{rules: array[], matomo: array} rules, one per exception: id (for regions), places (list of {code: ISO 3166 such as "FR" or "US-CA", from: YYYY-MM-DD, first day the law counts,
     *         empty: no such day, law, source: address of the law}), unknown (countries where it also counts when the state is not known),
     *         checked (YYYY-MM-DD, when this list was compared with the laws). matomo: place (what Matomo can
     *         tell about visitors: "region" (also the state), "country" or "" (nothing: no exception ever counts; set up a location database in Matomo)), exempt (true: every
     *         setting the CNIL asks for is in force for this website, which "fr-cnil" needs), hybridAvailable (this Matomo offers "hybrid tracking", a feature of Matomo 6.1 and later), hybrid (Matomo measures visitors
     *         who have agreed without these limits; the banner tells Matomo of the consent by itself)
     */
    public function getRegions(int $idSite): array
    {
        return $this->run($idSite, fn(): array => $this->banners->regions($idSite));
    }

    /**
     * Returns the template texts, for adding a language to a banner or for comparing your texts with them.
     *
     * @param int $idSite ID of the website
     * @param string $languages comma-separated language codes, for example "de,en"; de, en, fr, es and it have texts of their own, other languages get the English ones
     * @return array<string, array> by language code: version (number of the template), texts, categories (by id: title, description)
     */
    public function getTextTemplates(int $idSite, string $languages = 'en'): array
    {
        return $this->run($idSite, static function () use ($languages): array {
            $list = self::languages($languages);

            return array_combine($list, array_map([Templates::class, 'texts'], $list));
        });
    }

    /**
     * Lists the recorded consents of a banner, newest first. Refusals are not listed, only counted (getDecisionCounts). A record holds no IP address, browser or page.
     * A consent without an ID has the full hour only, for example 14:00:00 for 14:37:21 (stored since version 5.2.0; older records keep their time). Those of one hour come in no
     * order.
     *
     * @param int $idSite ID of the website
     * @param int $idBanner ID of the banner
     * @param string $from first day, YYYY-MM-DD (UTC); empty: 30 days ago, with an id the whole time
     * @param string $to last day, YYYY-MM-DD (UTC); empty: today
     * @param string $id only the consents with this ID, as the visitor sees it in the settings of the banner; only for banners with proof mode "id"
     * @param int $limit rows, 1 to 1000. Matomo cuts lists after 100 rows unless the request also has filter_limit=-1
     * @param int $offset rows to skip
     * @return array[] one per consent: decision (its number, since version 5.2.0 random within the hour), time (UTC, YYYY-MM-DD HH:MM:SS), version (see getVersion for its texts), kind (all|selection), services (comma-separated ids), language, source
     *         (banner|settings|placeholder|api), id
     */
    public function getDecisions(int $idSite, int $idBanner, string $from = '', string $to = '', string $id = '', int $limit = 100, int $offset = 0): array
    {
        return $this->run($idSite, function () use ($idSite, $idBanner, $from, $to, $id, $limit, $offset): array {
            $this->banners->find($idSite, $idBanner);
            [$from, $to] = self::days(trim($from) === '' && trim($id) !== '' ? '2000-01-01' : $from, $to);
            if ($limit < 1 || $limit > self::MAX_ROWS || $offset < 0) {
                throw new BadRequest('limit: must be a number from 1 to ' . self::MAX_ROWS . ', offset: 0 or more');
            }

            return array_map(static fn(array $row): array => ['services' => implode(',', $row['services'])] + $row, $this->decisions->find($idBanner, $from, $to, trim($id), $limit, $offset));
        });
    }

    /**
     * Counts the decisions of a banner per day and version: accepted everything, chose a selection, refused.
     *
     * @param int $idSite ID of the website
     * @param int $idBanner ID of the banner
     * @param string $from first day, YYYY-MM-DD (UTC); empty: 30 days ago
     * @param string $to last day, YYYY-MM-DD (UTC); empty: today
     *        Matomo cuts lists after 100 rows (days times versions) unless the request also has filter_limit=-1
     * @return array[] newest first: date, version, all, selection, refused, withdrawn (those of the refusals that took back a consent, counted since version 5.2.0),
     *         unlisted (consents that getDecisions does not list one by one, because the limit per minute or per
     *         day was reached; all and selection include them)
     */
    public function getDecisionCounts(int $idSite, int $idBanner, string $from = '', string $to = ''): array
    {
        return $this->run($idSite, function () use ($idSite, $idBanner, $from, $to): array {
            $this->banners->find($idSite, $idBanner);

            return $this->decisions->days($idBanner, ...self::days($from, $to));
        });
    }

    /**
     * Deletes the recorded consents of one visitor by the ID the visitor names. Only banners with proof mode "id" have such records. This cannot be undone.
     *
     * @param int $idSite ID of the website
     * @param int $idBanner ID of the banner
     * @param string $id the ID, 22 characters
     * @return array{deleted: int} number of deleted records
     */
    public function deleteDecisions(int $idSite, int $idBanner, string $id): array
    {
        return $this->run($idSite, function () use ($idSite, $idBanner, $id): array {
            $this->banners->find($idSite, $idBanner);
            if (!preg_match('/^[A-Za-z0-9_-]{22}$/D', trim($id))) {
                throw new BadRequest('id: must be the 22 characters the visitor sees in the settings of the banner');
            }

            return ['deleted' => $this->decisions->deleteById($idBanner, trim($id))];
        });
    }

    /**
     * Sends one vote of the thumbs below the editor ("Does this page help you with your consent banner?") to Feinwerk. Only for these thumbs: an AI client must not call it
     * on its own, a vote is the opinion of a person. The Matomo server sends it, never the browser: plugin and Matomo version, question, vote, browser family with major
     * version and interface language, nothing about the user, the website or its visitors. feedback = 0 in the section [FeinwerkConsentControl] of config.ini.php switches it off.
     *
     * @param int $idSite ID of the website the page shows; it is not sent
     * @param string $topic the question: only "editor"
     * @param string $vote "up" or "down"
     * @return array{sent: bool} false: switched off, not delivered, less than 10 seconds after the last vote of this user, or more than 20 votes of this Matomo in this minute
     */
    public function sendFeedback(int $idSite, string $topic, string $vote): array
    {
        return $this->run($idSite, static function () use ($topic, $vote): array {
            $topic = trim($topic);
            $vote = trim($vote);
            if (!in_array($topic, PluginFeedback::TOPICS, true)) {
                throw new BadRequest('topic: must be ' . implode(' or ', PluginFeedback::TOPICS));
            }
            if (!in_array($vote, ['up', 'down'], true)) {
                throw new BadRequest('vote: must be up or down');
            }
            if (!PluginFeedback::enabled()) {
                return ['sent' => false];
            }
            $payload = PluginFeedback::payload(
                $topic,
                $vote,
                (string) PluginManager::getInstance()->getLoadedPlugin(PluginFeedback::PLUGIN)->getVersion(),
                Version::VERSION,
                (string) ($_SERVER['HTTP_USER_AGENT'] ?? ''),
                ConnectorInstaller::pageLanguage()
            );
            $key = PluginFeedback::throttleOption(Piwik::getCurrentUserLogin(), $topic);
            if (time() - (int) Option::get($key) < 10) {
                return ['sent' => false];
            }
            $server = PluginFeedback::countVote((string) Option::get(PluginFeedback::SERVER_OPTION), time());
            if ($server === null) {
                return ['sent' => false];
            }
            Option::set($key, (string) time());
            Option::set(PluginFeedback::SERVER_OPTION, $server);

            return ['sent' => (new PluginFeedback())->send($payload)];
        });
    }

    /**
     * Sends a report a person has written in the editor, or below a report of Consent Control Pro, to Feinwerk: a wrong wording, a country or a new rule that is missing, a missing or wrong
     * service template, a wrong number, something that does not work, an idea. Whoever may see the website may send one, but not the anonymous user. An AI client calls it only when a person has asked for it and has seen the text. The Matomo server sends it, never the browser.
     * Besides these parameters go along: versions of Consent Control, Consent Control Pro and Matomo, the PHP version when a super user sends, browser family with major
     * version and interface language. Not sent: address of this Matomo, website, settings of the banner, numbers of the reports, user name, visitor data. feedback = 0 in the section
     * [FeinwerkConsentControl] of config.ini.php switches it off.
     *
     * @param int $idSite ID of the website the page shows; it is not sent
     * @param string $topic "text" (wording or translation), "region" (country or new rule), "service" (missing or wrong service template), "numbers" (a number in a report), "fault" (something does not work) or "other"
     * @param string $message the report, 10 to 2000 characters, plain text; no passwords and no data of visitors
     * @param string $email address for questions back; empty: none
     * @param string $place where the form was opened: "texts", "regions", "services", "vote" or "support" in the editor, "report_" with the name of a report, such as "report_overview", or empty
     * @param string $detail what it is about: the language of the wording ("Deutsch (de)"), the country or state, or the name of the service, at most 60 characters; empty: none
     * @return array{sent: bool, reason: string} reason, when not sent: "off" (switched off), "wait" (less than a minute after the last report of this user), "full" (3 reports of this user or 5 reports
     *                                           of this Matomo in this hour, or the store takes no more for now), "email" (the store refuses the address), "failed" (not
     *                                           delivered); else empty
     */
    public function sendReport(int $idSite, string $topic, string $message, string $email = '', string $place = '', string $detail = ''): array
    {
        Piwik::checkUserHasViewAccess($idSite);
        Piwik::checkUserIsNotAnonymous();

        return self::answer(static function () use ($topic, $message, $email, $place, $detail): array {
            try {
                $payload = PluginReport::payload(PluginReport::here(), $topic, $message, $email, $place, $detail);
            } catch (\InvalidArgumentException $e) {
                throw new BadRequest($e->getMessage());
            }
            $reason = (new PluginReport())->deliver(Piwik::getCurrentUserLogin(), $payload, time());

            return ['sent' => $reason === '', 'reason' => $reason];
        });
    }

    /** @return mixed */
    private function run(int $idSite, callable $do)
    {
        Piwik::checkUserHasAdminAccess($idSite);

        return self::answer($do);
    }

    /** @return mixed */
    private static function answer(callable $do)
    {
        try {
            return $do();
        } catch (BadRequest $e) {
            // Matomo's own pages show the message of an error only with HTTP 200; everybody else gets the right status
            throw Common::getRequestVar('force_api_session', 0, 'int') === 1 ? new \Exception($e->getMessage(), 0, $e) : $e;
        }
    }

    /** @return mixed */
    private static function decode(string $json)
    {
        if (strlen($json) > self::MAX_CONFIG_BYTES) {
            throw new BadRequest('config: must have at most ' . self::MAX_CONFIG_BYTES . ' bytes');
        }
        $config = json_decode($json, true, 32);
        if (!is_array($config)) {
            throw new BadRequest('config: must be a JSON object');
        }

        return $config;
    }

    /** @return string[] */
    private static function languages(string $codes, string $parameter = 'languages'): array
    {
        $list = array_values(array_unique(array_filter(array_map('trim', explode(',', strtolower($codes))))));
        foreach ($list as $code) {
            if (!preg_match('/^[a-z]{2,3}(-[a-z0-9]{2,8})?$/D', $code)) {
                throw new BadRequest("$parameter: '$code' is no language code, for example: de,en");
            }
        }
        if ($list === []) {
            throw new BadRequest("$parameter: must name a language, for example: de,en");
        }

        return $list;
    }

    /** @return array{0: string, 1: string} */
    private static function days(string $from, string $to): array
    {
        $result = [];
        [$from, $to] = [trim($from), trim($to)];
        foreach (['from' => $from === '' ? Date::now()->subDay(30)->toString() : $from, 'to' => $to === '' ? Date::now()->toString() : $to] as $name => $day) {
            $time = \DateTimeImmutable::createFromFormat('!Y-m-d', $day);
            if ($time === false || $time->format('Y-m-d') !== $day) {
                throw new BadRequest("$name: must be a day such as 2026-01-31");
            }
            $result[] = $day;
        }

        return $result;
    }
}

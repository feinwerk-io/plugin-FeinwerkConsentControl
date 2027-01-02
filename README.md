# Feinwerk Consent Control

## Description

**Your own cookie and consent banner for Matomo and Matomo Tag Manager, on your own server and without third parties.**

You run Matomo yourself so that your visitors' data stays with you. The consent banner often still comes from an outside service, and that
server sees every page view. With Feinwerk Consent Control you set up the banner in Matomo, check it in a live preview and publish it. Your
website then loads one small script from your own Matomo server. No external consent service and no monthly fee, and the banner sends no visitor
data to anybody else.

- **Nothing starts without consent:** scripts, videos and maps stay blocked until your visitor agrees. If the banner cannot load, they stay blocked.
- **Refusing is as easy as accepting:** both buttons are on the first level and always look the same.
- **Services at the centre:** 17 templates for Matomo, Google Ads, YouTube and others, each with purpose, provider, storage period and the
  cookies it sets, in five languages. Add your own services, too.
- **Withdrawal that works:** the service stops, its cookies and local storage entries are deleted as far as a script of your website can reach
  them, and the choice can be changed at any time.
- **Matomo without cookies until consent,** or no measurement at all until then: your choice for each website.
- **No question at all, if you need none:** with Matomo without cookies and only a few videos or maps, the banner stays closed and visitors decide at the placeholder.
- **Legal regions:** a rule for everybody, and exceptions for the USA (Global Privacy Control) and France (audience measurement without consent).
- **Google Consent Mode v2** is built in: everything starts as "denied". Microsoft Advertising and Microsoft Clarity get their consent signals too.
- **Check of your website:** click through your pages, and the plugin shows which services load before the consent, which are missing in the banner and where the banner itself is missing.
- **Live preview** of the real banner for desktop and phone, light and dark, before your visitors see it.
- **Drafts, versions and a record of consents** without IP addresses, with search, export and a deletion period you set.
- **Works on websites built as an app,** for example with React, Vue or Angular.
- **Editor in English, German, French, Spanish and Italian,** in light and dark mode. The banner speaks as many languages as you give it, up to 40.

**Works with Matomo Tag Manager:** a banner tag, triggers for "consent given" and "consent withdrawn", and a variable with the current state, all in the category "Feinwerk Consent Control".

**Good to know:** texts, templates and default settings are a careful starting point, not legal advice. You are responsible for the content of
your banner. The plugin does not support IAB TCF: for websites that show ads through AdSense, Ad Manager or AdMob it is not suitable.

**Get started:** open **Administration > Consent Control > Banners**, choose your website and create a banner. Check it in the preview, publish
it and copy the code into your website, or use the banner tag in Matomo Tag Manager.

**More Plugins for Matomo by Feinwerk:** install [Feinwerk Connector](https://plugins.matomo.org/FeinwerkMarketplaceConnector)
from the Matomo Marketplace to discover, install and update all Feinwerk plugins, free and paid, right in your Matomo.
Documentation: [plugins.feinwerk.io](https://plugins.feinwerk.io/en/plugins/FeinwerkConsentControl).

## Your responsibility

The texts, service templates and default settings are a careful starting point, not legal advice. Which services your website uses,
what they do and which information your visitors need depends on your website and the law that applies to you. **You are responsible
for the content and the settings of your banner.** Check everything before you publish, and ask a lawyer if you are unsure. Before each
publication the plugin asks you to confirm that you have done this, and it stores name, time and version.

## Limits

- No IAB TCF. Google requires a certified consent platform for websites that show ads through AdSense, Ad Manager or AdMob: for such
  websites this plugin is not suitable.
- Google reCAPTCHA: customers billed in France, Italy or Poland have their contract with another company of Google Cloud than the one in
  the template (Google Cloud France, Google Cloud Italy S.r.l. or Google Cloud Poland Sp. z o.o.). Change the provider in the service then.
- A script on your website cannot delete cookies marked HttpOnly or cookies of other domains.
- Some browsers limit how long a website script may store a cookie (Safari: 7 days). Visitors with such a browser are asked again sooner.

## Requirements

- Matomo 5.12 or later or Matomo 6, PHP 8.1 or later
- Versions: Matomo 5 and Matomo 6: version 5.x of this plugin
- The folder `js/` of Matomo must be writable, as for Matomo Tag Manager
- Matomo Tag Manager is optional

## Installation

With one click through the Feinwerk connector (**Administration → Feinwerk Plugins → Discover**) or as a ZIP
file, see [Installing plugins](https://plugins.feinwerk.io/en/docs/installing-plugins). To install the ZIP
by hand, copy the folder to `plugins/FeinwerkConsentControl` and activate it under
**Administration → Plugins → Manage Plugins** or on the command line:

```
./console plugin:activate FeinwerkConsentControl
```

## Usage

1. Open **Administration → Consent Control → Banners** and create a banner for your website.
2. Choose your services from the templates or add your own. Check purpose, provider, storage period and the list of cookies.
3. Adjust texts and design. The preview shows desktop and phone, light and dark.
4. Publish the banner and add it to your website: copy the code into the head of your pages, before every other script, or use the
   banner tag in Matomo Tag Manager.
5. Check your website: see the next section.

If your website has a Content Security Policy, allow the address of your Matomo in `script-src` and `connect-src`: the banner loads from there, sends
the consents there and asks there about the legal regions. If the policy allows no code in the page, use the one line without inline code from the
tab "Installation".

### Check your website

In the tab **Installation**, **Check the website** opens your website in a new tab. First refuse everything in the banner and open your most important pages, then accept everything and open them once more: a box on the page leads you
through both steps. It shows what the check finds, and the same list stands in Matomo, with what to do about each finding. If no box appears, the code is probably missing on that page.

The check finds:

- a page on which no banner answers, or the banner of another provider,
- a service that loads or stores something before the consent,
- a service on the website that is not in the banner; if there is a template for it, one click puts it into your draft,
- code of the banner that is old, doubled or in the wrong place, and elements that are marked wrongly.

The check runs in your browser. It works on test systems and behind a login, your visitors see nothing of it, and nothing goes to Feinwerk. It reads addresses and the names of cookies, never what is in them, and Matomo does
not store the findings. What you choose in the banner while checking counts like the choice of a visitor. In your browser the check deletes your own choice in the banner and the cookies of the services it knows, because traces of earlier visits would look like mistakes.

It sees only the pages you open. Cookies marked HttpOnly and cookies of other domains stay hidden from it, and an ad blocker in your browser hides findings: switch it off for your website first. **No finding is no proof that
everything is right.** If your website has a Content Security Policy that allows only single files of your Matomo, allow `matomo.php` in `script-src` for the check.

### Matomo and the banner

Under **Legal regions** you decide what Matomo does before the decision of a visitor: it does not measure, it measures without cookies until the
consent, it measures without cookies for good, or the banner leaves Matomo alone. Without cookies also means: Matomo does not read the screen size, plugins or details of the browser before the
consent. The cookies start with the consent, the details of the browser with the next page, so that one visit stays one visit. Matomo still
sends the address and title of the page, the referrer and the loading times. You need a legal basis of your own for this measurement.
Taking back an opt-out in Matomo's own form is no consent: Matomo then measures without cookies and without details of the browser.

In the first three cases the banner locks every Matomo tracker of the page, those of the Tag Manager included.
A visitor who used Matomo's own opt-out after agreeing in the banner stays opted out.

Two things the banner cannot see: a tracker that a script creates with `Matomo.getTracker()` before the code of the banner runs, and an option
in your Matomo tag that itself gives the consent. Therefore the code of the banner comes first, and such options stay off.

New versions of the banner reach your website by themselves. The code you copied holds the setting for Matomo, the default of Google Consent
Mode and the address of Matomo: when one of them changes, replace the code on the website. The editor says so before and after you publish. Now and
then the code itself improves, then the changelog asks you to copy it again. While the banner records consents, the editor and the list of banners
also tell you when a page of your website still has older code. The banner tag of Matomo Tag Manager needs nothing.

### When the banner opens

Tab "Settings", "The banner opens":

- **Right away on the first visit** (default): it stays until the visitor has decided.
- **Later:** after 1 to 600 seconds, when a part of the page has been scrolled, or at the first interaction (scrolling, a click, a tap or a key).
  You can switch on several triggers, the first one counts. On pages that need no scrolling, the first interaction counts.
  The seconds count from the moment the visitor sees the page.
- **Not by itself:** visitors only see placeholders, see the next section.

Until the decision, everything that needs a consent stays blocked. Scrolling or clicking never counts as consent. A press in the first half second after
the banner or its settings have appeared chooses nothing either: it was meant for what lay below, as in a double click. Automated tests of your website have to
wait that long before they click. Every page that
loads starts anew, because the banner remembers nothing before the decision. In a single-page app the waiting goes on across the views. For triggers of your own, such as a click on "Add to cart", call `fwConsent.show()`.

### Only videos and maps, no question on the first visit

If Matomo measures without cookies and only embedded content needs a consent, the banner does not have to open on the first visit:

1. Tab "Services": add the services you embed, for example YouTube or Google Maps.
2. Tab "Settings": choose "not by itself, only show placeholders" under "The banner opens".
3. If Matomo still waits for a consent, the editor says so there: click "Always measure without cookies". Matomo then leaves the services, because nobody is
   asked about it any more. The same choice is in the tab "Legal regions".

Visitors then see a placeholder where the video or the map is, with "Load once" and "Always load". The button or the link `#fw-consent` still opens
the settings, where they take a consent back. Services without a placeholder, such as Google Ads or a chat, start only for visitors who allow them in
the settings: if you use those, let the banner ask. Whether you may measure without a consent is for you to check.

### Legal regions

The basic rule counts for every visitor: the banner asks before anything runs that needs consent. You can switch on two exceptions.

- **USA, Global Privacy Control:** in the states whose laws require it, the browser signal counts as a refusal. The banner does not ask, what
  needs consent stays off, and a short notice on the page confirms it. New banners have this exception. For everybody else the signal changes
  nothing, unless you want it to count everywhere.
- **France, audience measurement:** Matomo measures visitors from France without consent, within the limits of the CNIL. The banner tells
  them, and they can object in the settings. The objection counts on every subdomain on which the choice in the banner counts, and Matomo's own
  opt-out form shows it, too. If the banner is set to a domain for all subdomains, visitors take it back in the banner: the variant of
  that form without a connection to Matomo cannot do it. This needs all CNIL settings under **Administration → Privacy → Compliance**, which count for the whole website.
  If one of them is missing, the exception has no effect. The rule is meant for operators with an establishment in France or outside the EU. Hybrid tracking, a feature of Matomo
  6.1 and later, works together with "measures without cookies": Matomo then hears from the banner who has agreed.

For an exception the banner asks your Matomo whether it applies, on pages where the answer matters for this visitor. Matomo looks at the IP address,
answers with the name of the rule and stores nothing. This needs a location database (**Administration → System → Geolocation**), for the US states
one with regions. If the place is unknown or the answer takes longer than 1.5 seconds, the basic rule counts. An IP address tells the place of a
visitor only roughly.

### Several websites below one domain

If shop.example.com has this banner and www.example.com another solution, each keeps its own decisions. A consent that Matomo remembers for all of
example.com opens nothing on the website with the banner, and the banner leaves it alone. Only a remembered consent to hybrid tracking of Matomo 6.1 is
deleted, because Matomo would believe it. If the Matomo tracker of the page itself uses the whole domain for its cookies, a withdrawal in the banner
counts there, too.

An objection made in Matomo for all of example.com counts on the website with the banner as well. A consent in the banner does not take it back, unless
the choice in the banner or the Matomo tracker of the page also counts for the whole domain.

Matomo's cookies of another website stay, the banner recognises them by the ID of the website. Only where the choice in the banner counts for the
whole domain, a refusal deletes them, too. Other services do not name the website in their cookies. Google Analytics, for example, uses one cookie for
the whole domain: when a visitor refuses it in the banner, it is deleted for the other websites, too.

If the banner is on all of these websites and one decision should count everywhere, enter the domain in the tab "Settings".

### Websites built as an app

React, Vue, Angular and other single page apps need no special integration. Put the code into the base page once, not into a component. If your server
builds the pages first (Next.js, Nuxt), have blocked videos and maps created in the browser only. Otherwise the framework builds the page a
second time at the start, because the placeholder is already there.

### Record of consents

Consents are recorded without IP address, browser or page, refusals are only counted per day. With a decision the banner also reports a short mark of the
code on the page, the same for every visitor, so that Matomo can tell older code. The settings of the banner decide whether a
consent gets a random ID the visitor can name later, and after how many months the records are deleted.

Without an ID the time is stored without minutes, for example 14:00 for a consent at 14:37. Otherwise the exact time could tell which visit in Matomo a
consent belongs to. With an ID the record has the exact time. Choose the ID if you need it, for example because Google asks advertisers to
keep a record of the date and time of each consent.

Two limits keep a misuse of the public address from filling your database. Consents above them are still counted, but not listed one by one.
Change them in `config/config.ini.php`:

```ini
[FeinwerkConsentControl]
decisions_per_minute = 600
decisions_per_day = 100000
```

### Text for your privacy policy

Your privacy policy should say that you use the banner. The tab **Installation** writes a suggestion for it from the saved settings of your banner: what it
stores in the browser and on your server, for how long, on which legal basis, and how visitors change their choice. In German, English, French, Spanish
and Italian, as text or HTML. It is not legal advice: check it before you publish it, adapt it to your website and fill in what stands in square
brackets. You are responsible for your privacy policy. The text covers only the banner, not Matomo or the services you use. When you change
periods or the record of consents later, adapt your privacy policy as well.

### Files of the banners

The files of the banners are in `js/` of Matomo, their names start with `fwcc_`. After an update Matomo writes them again. To do that by
hand, for example on a new server:

```
./console feinwerkconsentcontrol:regenerate
```

The files hold the address under which Matomo was opened when the banner was published. When your Matomo gets another address, open it there and
publish each banner again. The editor names the new address in the list of changes. If your website loads the banner with the copied code, copy
the code once more.

## API

Every function of the screens is an API method. All need admin access to the website, only `sendReport` needs no more than view access (but
not as the anonymous user). Wrong input is answered with HTTP 400 and a message
that names the parameter and the allowed values. Times are UTC. Matomo cuts every list at 100 rows without saying so, unless the request
also has `filter_limit=-1`. The examples start after the address of your Matomo.

| Method | Example |
|---|---|
| `getBanners` | `?module=API&method=FeinwerkConsentControl.getBanners&idSite=1&filter_limit=-1&format=json` |
| `getBanner` | `?module=API&method=FeinwerkConsentControl.getBanner&idSite=1&idBanner=1&format=json` |
| `createBanner` | `?module=API&method=FeinwerkConsentControl.createBanner&idSite=1&name=Shop&languages=en,de&operator=Example&format=json` |
| `checkDraft` | `?module=API&method=FeinwerkConsentControl.checkDraft&idSite=1&idBanner=1&config={...}&format=json` (changes nothing) |
| `updateDraft` | `?module=API&method=FeinwerkConsentControl.updateDraft&idSite=1&idBanner=1&config={...}&draftRevision=3&format=json` |
| `publishBanner` | `?module=API&method=FeinwerkConsentControl.publishBanner&idSite=1&idBanner=1&draftRevision=4&confirmed=1&askAgain=0&format=json` |
| `unpublishBanner` | `?module=API&method=FeinwerkConsentControl.unpublishBanner&idSite=1&idBanner=1&format=json` |
| `deleteBanner` | `?module=API&method=FeinwerkConsentControl.deleteBanner&idSite=1&idBanner=1&format=json` |
| `getVersions` | `?module=API&method=FeinwerkConsentControl.getVersions&idSite=1&idBanner=1&filter_limit=-1&format=json` |
| `getVersion` | `?module=API&method=FeinwerkConsentControl.getVersion&idSite=1&idBanner=1&version=2&format=json` |
| `restoreVersion` | `?module=API&method=FeinwerkConsentControl.restoreVersion&idSite=1&idBanner=1&version=2&draftRevision=5&format=json` |
| `getEmbedCode` | `?module=API&method=FeinwerkConsentControl.getEmbedCode&idSite=1&idBanner=1&format=json` |
| `createWebsiteCheck` | `?module=API&method=FeinwerkConsentControl.createWebsiteCheck&idSite=1&idBanner=1&format=json` (a sign for a check in a browser, it counts for one hour; with `openedFrom`, a page of this Matomo that opens the website is told the findings) |
| `getPrivacyText` | `?module=API&method=FeinwerkConsentControl.getPrivacyText&idSite=1&idBanner=1&textLanguage=en&format=json` (a suggestion, to be checked by a person) |
| `getServiceTemplates` | `?module=API&method=FeinwerkConsentControl.getServiceTemplates&idSite=1&languages=en,de&filter_limit=-1&format=json` |
| `getTextTemplates` | `?module=API&method=FeinwerkConsentControl.getTextTemplates&idSite=1&languages=en,de&format=json` |
| `getRegions` | `?module=API&method=FeinwerkConsentControl.getRegions&idSite=1&format=json` |
| `getDecisions` | `?module=API&method=FeinwerkConsentControl.getDecisions&idSite=1&idBanner=1&from=2026-12-01&to=2026-12-31&limit=1000&filter_limit=-1&format=json` |
| `getDecisionCounts` | `?module=API&method=FeinwerkConsentControl.getDecisionCounts&idSite=1&idBanner=1&from=2026-12-01&filter_limit=-1&format=json` |
| `sendReport` | `?module=API&method=FeinwerkConsentControl.sendReport&idSite=1&topic=region&message=YOUR_REPORT&format=json` (goes to Feinwerk, see "Feedback and support") |
| `deleteDecisions` | `?module=API&method=FeinwerkConsentControl.deleteDecisions&idSite=1&idBanner=1&id=ID_THE_VISITOR_NAMES&format=json` (cannot be undone) |

To change a banner, read it with `getBanner`, change its `config`, check it with `checkDraft` and send it with `updateDraft` and the
`draftRevision` you read. If somebody else has saved in the meantime, nothing is overwritten and the answer says so. Send methods that
change something, and `sendReport`, by POST, with the parameters and your `token_auth` in the body (or the token in the Authorization header):
what stands in an address ends up in log files. `confirmed=1` of `publishBanner` is the same
confirmation as in the dialog: a person has checked the content.

## Feedback and support

**Something is wrong or missing?** Tell us right in the editor, for example a wrong wording (tab "Texts"), a missing country or a new rule (tab
"Legal regions"), a service that is not in the list ("Add service") or a fault ("Support" below the editor). With Consent Control Pro 5.1.0 or later the form also
opens below its reports, there for everybody who may see the website, except the anonymous user. An e-mail address is voluntary. For
help with your banner, the form also leads to our contact page.

Your Matomo server sends the report to Feinwerk when you press "Send", never before. Besides what you write, these go along: the versions of the
plugin, of Consent Control Pro if you use it, of Matomo and, for super users, of PHP, your browser with its major version, the interface language and where you
opened the form. The form shows them before you send. The address of your Matomo, your websites, the settings of the banner, the numbers of your reports, your user name and data of your
visitors do not go along. Our store sees the IP address of your server, as with every request, and uses it in hashed form
to limit the number of reports. How we handle reports: [privacy policy](https://plugins.feinwerk.io/en/privacy#reports).

Below the editor you can also tell us with one click whether the page helps you with your consent banner. Your vote goes from your Matomo server to
Feinwerk together with the plugin and Matomo version, your browser family and the interface language, nothing else.

To switch off reports and the question, add to `config/config.ini.php`:

```ini
[FeinwerkConsentControl]
feedback = 0
```

[Support](https://feinwerk.io/en/contact?service=plugins&mtm_campaign=plugin-support&mtm_source=FeinwerkConsentControl), or write
to support@feinwerk.io.

## Installing the Feinwerk Connector

The free Feinwerk Connector installs, updates and licenses Feinwerk plugins inside Matomo. While it is not active, super users find a section
"Feinwerk Plugins" in Matomo's Administration with the entry "Install Feinwerk Connector" ("Activate Feinwerk Connector" when its files are
already there). One click installs it from the Matomo Marketplace and activates it; as with every plugin install, Matomo first asks for your
password. Where Matomo cannot install from its Marketplace, the page explains the manual way instead. Nothing is downloaded before you
click. To hide the entry, add to `config/config.ini.php`:

```ini
[FeinwerkConsentControl]
connector_installer = 0
```

The same line in the section `[FeinwerkMarketplaceConnector]` hides it for all Feinwerk plugins.

## License

The plugin: GPL v3 or later, see `LICENSE`. The banner script that runs on your website (`runtime/` and `javascripts/dist/`): BSD-3-Clause,
see `runtime/LICENSE`.

## Author

Peter Boehlke, [Feinwerk.io](https://feinwerk.io) · support@feinwerk.io

# Changelog

## 5.9.1

- Check of your website: as soon as you have chosen in the banner, the box of the check stands at the bottom of the page. At the top it could cover the menu you need to go on to the next page.

## 5.9.0

- New: check your website (tab "Installation", "Check the website"). Matomo opens your website in a new tab, and you click through your most important pages, first without consent, then with it. A box there and the list in Matomo say what is wrong:
  pages without the banner, services that load or store something before the consent, services and consent banners of other providers that your banner does not know, an old or doubled code, code in the wrong place,
  marks that hold nothing back. Each finding says what to do. A missing service with a template gets into your draft with one click, and you can copy the result for those who look after your website.
- The check runs in your browser only, so it also works on test systems and behind a login. Your visitors see nothing of it, nothing goes to Feinwerk or anybody else, and Matomo does not store the findings.
  What you choose in the banner while checking counts like the choice of a visitor.
- API: `createWebsiteCheck` prepares a check in a browser. With `openedFrom`, a page of your own Matomo is told the findings.

## 5.8.0

- New: does your own text in the first view already say that data leaves the European Economic Area, that services build profiles, or what the X means? Then tick "My text in the first view already says this" below the
  empty field (tab "Texts", "Notes that appear only when they apply"), and the hint about it goes away. You decide this for each language.
- New: above the preview you can read how many pixels high a bar is and how much of the screen it covers, on a computer and on a phone. If the bar needs more than the screen has, that stands there as well.
  So you see at once what a shorter text or the compact bar changes.
- API: `introCovers` in the configuration of a banner names, for each language, the notes your own introduction contains.
- Fixed: a visitor who had agreed, objected in Matomo's own opt-out form, took that back and then agreed once more on the same page got Matomo's cookies only from the next page on. Now they come at once.
  Published banners get the correction with the update.
- Fixed: with the exemption for France, the choice of a visitor could be missing at the visit in Consent Control Pro when an objection for the whole domain had stood against it and the visitor took that back in Matomo.
- Fixed: a visit in Consent Control Pro could show a consent although the visitor had refused in the end. That took an objection in Matomo from another tab, then "Accept all", then "Reject all" on the same page.
- Fixed: whoever uninstalled the plugin with a PHP version older than 8.1 kept the files of the published banners in Matomo's folder `js/`. Now they go as well.

## 5.7.0

- New: the compact bar covers less of your page, so that the first buttons of the page stay free (tab "Appearance", form "Bar"). The heading is then only there for screen readers, and the way to the settings
  is a link in one row with the privacy policy and the legal notice. "Reject" and "Accept" still look the same. The shorter your text, the lower the bar.
- Banners you have already published look as before.
- API: `design.compact` in the configuration of a banner. The downloaded texts of a version say when the heading was only there for screen readers.
- Fixed: a tracker or a Tag Manager container that sends its data to `js/` instead of `matomo.php` now counts as part of the same Matomo. Until now the choice was missing at its visits in Consent Control Pro, and the exemption for France did not apply to it: there, Matomo waited for the consent or measured without cookies, depending on your setting. Published banners get the correction with the update.
- Fixed: on phones and other sharp screens, the banner could show a line above its buttons as if the text went on, although all of it was there. Published banners get the correction with the update.
- Fixed: with Matomo 5, a server or cron job that runs a PHP version older than 7.4 no longer stops the whole Matomo, `core:archive` included. Matomo then leaves only this plugin out. The plugin still needs PHP 8.1 or later.
- Fixed: where Matomo measures without cookies until the consent, a visitor could object to being measured in Matomo's own opt-out form and then choose "Accept all" in the banner on the same page. Matomo then still sent nothing, but it wrote its cookies. Now it no longer does. Published banners get the correction with the update.

## 5.6.0

- For Feinwerk Consent Control Pro 5.1.0: the form with which you tell us that something is wrong also opens below its reports. There you can say that a number is wrong, and which report it is about
  goes along. The numbers of your reports never do.
- Below reports, everybody who may see the website can use the form, except the anonymous user, in the editor only administrators as before. One user can send three reports an hour.
  `feedback = 0` switches the form off everywhere.
- A field with a wrong entry now has a red border, like the words below it.
- The banner on your website and its code stay the same: visitors see nothing of this.
- API: `sendReport` accepts the topic `numbers` and, as the place, `report_` with the name of a report.

## 5.5.0

- New: tell us right in the editor when something is wrong or missing. The form opens where you notice it: a wrong wording (tab "Texts"), a missing country or a new rule (tab "Legal regions"), a service
  that is not in the list ("Add service"), or anything else through "Support" below the editor and after a thumb down.
- Your Matomo server sends the report to Feinwerk, and only when you press "Send". The form lists everything that goes along: the versions of the plugin, of Consent Control Pro if you use it, of Matomo and, for super users, of PHP, your
  browser, the interface language and where you opened it. The address of your Matomo, your websites, the settings of your banner and your user name do not go along.
- An e-mail address is voluntary. If a report does not arrive, your text stays in the form, and you can copy it for the contact page.
- `feedback = 0` in the section `[FeinwerkConsentControl]` of `config/config.ini.php` switches off the reports as well. "Support" then leads to the contact page as before.
- Fixed: if your Matomo session had ended and you stayed on the page to save your work, the editor kept waiting with its buttons locked. It now says that saving did not work.
- The banner on your website and its code stay the same: visitors see nothing of this.
- API: `sendReport`.

## 5.4.0

- New: you decide when the banner opens (tab "Settings", "The banner opens"). At once on the first visit as before, later, or not by itself. Existing banners keep opening at once.
- Later means: after a number of seconds, when the visitor has scrolled to a part of the page (percent), or at the first interaction (scrolling, a click, a tap or a key). You can combine them, the
  first one counts. Until then everything that needs a consent stays blocked. Scrolling or clicking never counts as consent, and the banner does not interrupt anybody who is typing.
- No consent by accident: a press in the first half second after the banner or its settings have appeared chooses nothing any more. It was meant for what lay below, as in a double click. The keyboard
  works at once. If automated tests of your website click in the banner, let them wait that long.
- Not by itself means: visitors only see placeholders. Where there is a video or a map, they decide right there: load once or always load. The settings stay within reach through the button or the
  link of your website.
- Matomo can measure without cookies for good (tab "Legal regions", "always measures without cookies"): the banner then does not ask about Matomo, and the service
  leaves the banner. One click takes it back.
- With both, a website that only counts visits without cookies and embeds a few videos needs no question on the first visit.
- The editor says when a choice does not fit: when visits are missing because Matomo waits for a consent, and which services would hardly ever start. The preview shows what your visitors see, and the
  text for your privacy policy describes a banner that does not open by itself.
- API: `behaviour.opens` (`visit`, `later`, `never`), `behaviour.openSeconds`, `behaviour.openScroll` and `behaviour.openInteraction` in the configuration of a banner, `quiet` in `getBanners`.
  `matomo.mode` `cookieless` with an empty `matomo.service` means: without cookies for good.
- The code on your website stays the same, unless you change the setting for Matomo.

## 5.3.1

- The banner hardly changes the values of a website in PageSpeed Insights (Core Web Vitals) any more. Its text appears softly and no longer counts as the largest element of the page.
- Placeholders for videos and maps take exactly the room of the original, with its margins and its alignment, also when a column, a tab or the window changes its size. Before,
  the page could move when the banner loaded and again after the consent. Only frames below 280 x 140 pixels still get a larger placeholder, so that its notice can be read.
- After a click the banner closes at once, and only then the services start. Before, the page stood still until they had started. A withdrawn consent still counts immediately.
- Many videos on one page: their placeholders are now measured together and hold up the page for a much shorter time.
- The code on your website stays the same. Published banners get the change with the update.

## 5.3.0

- The editor points it out when Google Ads or Google Analytics is in the banner while Google Consent Mode is off. In new banners it is off, and that is easy to miss.
- Two mistakes on the website that hardly anybody notices are now named in the console of the browser: an embedded video or map that still has its address in `src` and so loads
  before the consent, and a script with `data-fw-consent` that starts at once because `type="text/plain"` is missing.
- Google Maps and OpenStreetMap no longer show the hint that no cookies are named: their templates name none.
- For Feinwerk Conversions API: another plugin can name the services of a banner (event `FeinwerkConsentControl.conversionNames`). The banner then reports after each decision
  which of them the visitor has allowed, also when a consent is taken back. What Matomo only counts under the exemption for France is reported as refused for every
  service it names, and Google hears a yes only where Google Consent Mode hears one too. Without such a plugin, nothing changes on your website.
- A mistake in another plugin no longer keeps a banner from being checked or published.
- Other plugins can read which category a service of the banner is in (`Statistics::services()`) and who published the version that is online
  (`publishedBy` in `Statistics::banners()`).

## 5.2.1

- Feinwerk Consent Control Pro can tell on which days its estimate of visits without a decision would be wrong: with the exemption for France, and on days whose counts
  are already deleted. Nothing changes for your banners.
- The first banner after a new installation gets a high number (`idBanner`) instead of 1, so it is never mistaken for one of an earlier installation. Existing banners keep theirs.

## 5.2.0

- The number of refusals now also says how many of them took back a consent (`withdrawn` in the API method `getDecisionCounts`), counted from this version on.
- Record of consents without an ID: new consents are stored without minutes, for example 14:00 for 14:37. The exact time could tell which visit in Matomo a consent belongs
  to. For the same reason the number of a record (`decision` in the API method `getDecisions`) is random now instead of counting up. Existing records and records with an ID
  keep the exact time. If you need it, for example for Google's rules for advertisers, choose the record with an ID.
- The text for your privacy policy says so. A text you have already published stays right. The new text is about new consents: records from before the update keep the exact time
  until they are deleted.
- The overview of the banners says when Matomo cannot reliably tell the country of visitors, and recommends a location database. Without one, the banners work, but the
  exceptions for individual countries under "Legal regions" do not apply.
- Matomo Tag Manager: the tag, the triggers and the variable now have a category of their own, "Feinwerk Consent Control". Existing containers stay as they are.
- Ready for Feinwerk Consent Control Pro: with it, the banner can tell Matomo at each measured visit which services the visitor has allowed. Without it, nothing changes on
  your website. The text for your privacy policy gets a paragraph about it once it is on.

## 5.1.1

- Several websites below one domain: the banner no longer deletes a consent that Matomo remembers for the whole domain, for example for www.example.com when the banner
  is on shop.example.com. It ignores it instead. An objection in Matomo that counts for the whole domain is no longer taken back by a consent on one website, and Matomo's
  cookies of the other websites stay.
- Please copy the code from the tab "Installation" to your website again. It matters if other websites use the same domain, for all others it is not urgent. While the
  banner records consents, the editor reminds you as long as decisions arrive from pages with the older code. The banner tag of Matomo Tag Manager needs nothing.
- Hybrid tracking of Matomo 6.1 with visitors from France: a consent to it that Matomo still remembers from an earlier solution no longer counts as one in the banner.
- Text for your privacy policy: it now also says when the banner asks your server about special rules at the place of the visitor, for example when the browser sends
  the signal Global Privacy Control. If you have already published the text, please compare this paragraph. The note on the link stands above the text.
- The editor shows names and the preview in your Matomo language if the banner has it.
- Page for the Feinwerk Connector: Matomo remembers an installation that was interrupted, for example by a time limit or a full disk. The page then says so, offers the
  installation again and shows the steps by hand. It also says when another installation is still running, or when the folder of the connector is a link or a git checkout.
  It no longer offers to activate incomplete files, and it works with databases that end idle connections early.
- Feedback in the editor: a double click on the thumb down no longer opens the contact form.

## 5.1.0

- Text for your privacy policy: the tab "Installation" writes a suggestion that says what your banner stores, for how long and on which legal basis. It
  follows the saved settings of the banner, in German, English, French, Spanish and Italian, as text or HTML. Please check it before you publish it: you are
  responsible for your privacy policy yourself.
- New API method `getPrivacyText` for the same text.

## 5.0.4

- Consent Control has its own section in Matomo's administration menu: **Administration → Consent Control → Banners**. Before, it was an entry among the
  settings of your websites.
- Page for the Feinwerk Connector: when the download brings no file, the installation stops with a message, and the page shows how to install the connector
  by hand.
- Banners can also be published in Matomo for WordPress.

## 5.0.3

- Page for the Feinwerk Connector: when an installation stops while Matomo copies the files, for example because the disk is full, the page removes what
  was copied or offers the installation again. Before, it offered to activate half a connector, which could stop all of Matomo. After two quick clicks,
  the second one waits for the first.
- The steps by hand on that page link to the list of plugins and say which address your server has to reach.

## 5.0.2

- Record of consents: with a queue in front of the tracker, Matomo now hears of it when the database has undone a whole batch of requests. Before,
  consents and other tracking requests of the batch could get lost, above all with the adapter mysqli and with newer versions of MariaDB.
- Page for the Feinwerk Connector: when the installation fails, it says why, offers another try and shows the steps by hand. Screen readers read the
  message out, and the console command has a copy button.
- Editor: next to the link "Try again" the message no longer asks for the same a second time.

## 5.0.1

- Editor: when the connection to Matomo breaks, a message now says so and you can save again. Before, the buttons stayed locked until you reloaded the
  page, and changes that were not saved yet got lost.
- When Matomo did what you clicked and only its answer got lost, the next click finds that out: no false message that somebody else has saved, and no
  second banner of the same name.

## 5.0.0

First version: a consent banner that you set up in Matomo and that runs on your own server.

- Banner editor with live preview for desktop and phone, light and dark, with drafts, versions and publishing. Each published version can be downloaded
  as a text file with the texts it shows to visitors, in all languages.
- Services with purpose, provider, storage period and storage list, with 17 templates. Each template brings its category along, so visitors are only
  asked about what your website uses.
- Scripts, videos and maps stay blocked until your visitor agrees. When consent is withdrawn, the service stops, and its cookies and local storage
  entries are deleted as far as your website can reach them.
- Matomo measures without cookies until the consent, or not at all. Without cookies also means that Matomo does not read the screen size, plugins and
  details of the browser before the consent.
- Matomo Tag Manager: banner tag, triggers for given and withdrawn consent, and a variable with the current state.
- Google Consent Mode v2. Microsoft Advertising (UET) and Microsoft Clarity hear from the banner on every page what the visitor has decided.
- "Legal regions": a basic rule for all visitors, and exceptions for certain places. In the US states whose laws require it, the browser signal Global
  Privacy Control counts as a refusal, and a short notice confirms it. In France, Matomo can measure the audience without consent within the limits of
  the CNIL, together with hybrid tracking where your Matomo offers it. The preview shows each case.
- Works on websites built as an app, for example with React, Vue or Angular.
- Record of consents without IP addresses, with search, export and deletion period.
- The editor and the list of banners tell you when the code of a live banner is probably missing on your website, or when a page still has older
  code, as long as consents are recorded.
- Available in English, German, French, Spanish and Italian.

If you have used a beta version: please copy the code for your website once more. From this version on, Matomo can tell when a page has older code.

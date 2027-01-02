__Is Consent Control free?__

Yes, without limits on websites, page views or banners. The plugin is licensed under the GPL v3 or later, the script on your website under the BSD license.

__Where do I find it?__

Under Administration › Consent Control › Banners, for everybody with admin access to a website.

__Does this make my banner legally sound?__

No tool can promise that. Texts, templates and default settings are a careful starting point. Whether they fit your website and the law that applies to you is something you check before you publish, with a lawyer if you are unsure.

__Does the banner slow down my website?__

Hardly. Its script loads alongside the page and only from your Matomo, nothing in the page moves, and the banner closes at once after a click, before the services start. The values in PageSpeed Insights (Core Web Vitals) stay nearly the same. Services that start after the consent need their own time.

__How do I know that everything waits for the consent?__

Check your website: in the tab "Installation", Matomo opens it in a new tab, and you click through your most important pages. You see which services load or store something before the consent, which are missing in the banner and on which pages the banner itself is missing. The check runs only in your browser. It sees only the pages you open, and not every cookie can be read by a script, so no finding is no proof.

__Do I need a location database?__

Only for the exceptions for individual countries, for example the browser signal Global Privacy Control in the United States or audience measurement in France. Without a database your banners work all the same, but these exceptions do not apply. The overview of your banners tells you when it is missing. You set it up under Administration › System › Geolocation.

__Do I need Matomo Tag Manager?__

No. You can also add the code to your pages directly. With the Tag Manager you additionally control your tags through triggers.

__Does Matomo measure before the consent?__

You decide for each banner. "Matomo measures without cookies" counts every visit, but uses cookies and details of the browser only after the consent. "Matomo does not measure" waits with every measurement. Or the banner leaves Matomo alone. For measuring without consent you need a legal basis of your own.

__Can I do without the banner on the first visit?__

Yes, if nothing on your website needs a consent except embedded content such as videos and maps. Let Matomo measure without cookies for good and choose "not by itself, only show placeholders" under "The banner opens". Visitors then decide at the video or the map itself: load once or always load. Whether you may measure without a consent depends on the law that applies to you.

__Which data does the record keep?__

Time, version and language of the banner, the kind of decision, the chosen services and where the visitor decided, for example in the banner or in the settings, if you like with a random ID that the visitor can name. With the ID the record has the exact time, which Google asks advertisers for. Without it the time is stored without minutes. No IP address, no browser, no page. Refusals are only counted.

__What do I write in my privacy policy?__

The editor writes a suggestion from the settings of your banner, in five languages, ready to copy: what is stored, for how long and on which legal basis. It is not legal advice. Please check it before you publish it and adapt it to your website. You are responsible for your privacy policy yourself.

__Does it work with Google Ads?__

Yes, Google Consent Mode v2 is built in. But if your website itself shows ads through AdSense, Ad Manager or AdMob, Google requires a certified platform with IAB TCF. Consent Control is not suitable for that.

__Does it work with React, Vue or Next.js?__

Yes. Add the code to the base page once, not to a component. The documentation says what matters for pages that the server has built.

__Does it work in Matomo for WordPress?__

Yes. Add the code of the banner to the head of your WordPress pages, before all other scripts, or use the banner tag in Matomo Tag Manager. Before you delete the plugin, take your banners offline and the code off your pages: WordPress leaves the files and tables of the plugin where they are.

__Does the withdrawal really delete all cookies?__

All that a script of your website can reach. Cookies marked HttpOnly and cookies of other domains cannot be deleted by any banner.

__Does data leave my Matomo?__

No visitor data and no consents. Feinwerk gets what you send yourself: your answer to the question below the editor, which you can switch off, or a bug report. Services you add yourself, such as YouTube, are loaded by the browser from their provider after the consent.

__What happens when I remove the plugin?__

Uninstalling the plugin in Matomo removes its banner files and tables (Matomo for WordPress: see above). Export the record first, and take the code off your website: without the banner the blocked scripts stay blocked.

__Where do I find more Feinwerk plugins?__

Install Feinwerk Connector from the Matomo Marketplace. It lists all Plugins for Matomo by Feinwerk, free and paid, and installs and updates them with one click.

__Who is behind Feinwerk?__

Feinwerk is Peter Boehlke's plugin studio in Unterschleißheim near Munich, Germany. We build Plugins for Matomo, nothing else.

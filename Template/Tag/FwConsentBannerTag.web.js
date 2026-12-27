(function () {
    // Matomo puts them here: the banners of the website, and the function that makes every Matomo tracker of the page wait
    var banners = 'fwConsentBanners';
    var lockMatomo = 'fwConsentLock';
    // For a banner that does not exist (any more): nobody can be asked, so nothing is allowed.
    var locked = {
        url: '',
        google: { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' },
        matomo: 'requireConsent'
    };

    return function (parameters, TagManager) {
        var w = parameters.window;
        var d = parameters.document;
        var id = parameters.get('banner');
        var banner = Object.prototype.hasOwnProperty.call(banners, id) ? banners[id] : locked;
        var loaded = false;

        function isRunning() {
            return !!w.fwConsent && typeof w.fwConsent.push === 'function' && !TagManager.utils.isArray(w.fwConsent);
        }

        // Already while the container starts, so before any other tag of it can fire.
        if (!isRunning()) {
            if (banner.google) {
                w.dataLayer = w.dataLayer || [];
                w.gtag = w.gtag || function () { w.dataLayer.push(arguments); };
                w.gtag('consent', 'default', banner.google);
            }
            if (banner.matomo) {
                lockMatomo(w, banner.matomo);
            }
        }

        this.fire = function () {
            if (!banner.url || loaded || isRunning()) {
                return;
            }
            loaded = true;
            var script = d.createElement('script');
            var first = d.querySelector('head script[nonce]');
            script.async = true;
            script.src = banner.url;
            if (first && first.nonce) {
                script.setAttribute('nonce', first.nonce);
            }
            (d.head || d.documentElement).appendChild(script);
        };
    };
})();

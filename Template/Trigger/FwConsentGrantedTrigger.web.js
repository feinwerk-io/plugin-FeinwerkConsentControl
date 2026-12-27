(function () {
    return function (parameters) {
        this.setUp = function (triggerEvent) {
            var w = parameters.window;
            var target = parameters.get('target');
            // An array until the banner has loaded, which then works through it. Without a banner nothing fires.
            w.fwConsent = w.fwConsent || [];
            w.fwConsent.push(function (api) {
                api.whenGranted(target, function () {
                    triggerEvent({event: 'fw.ConsentGranted', 'fw.consentTarget': target});
                }, {everyPage: !!parameters.get('everyPage')});
            });
        };
    };
})();

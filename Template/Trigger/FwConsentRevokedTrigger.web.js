(function () {
    return function (parameters) {
        this.setUp = function (triggerEvent) {
            var w = parameters.window;
            var target = parameters.get('target');
            w.fwConsent = w.fwConsent || [];
            w.fwConsent.push(function (api) {
                api.on('revoked', target, function () {
                    triggerEvent({event: 'fw.ConsentRevoked', 'fw.consentTarget': target});
                });
            });
        };
    };
})();

(function () {
    return function (parameters) {
        this.get = function () {
            var consent = parameters.window.fwConsent;
            return consent && typeof consent.isGranted === 'function' && consent.isGranted(parameters.get('target')) === true ? 'granted' : 'denied';
        };
    };
})();

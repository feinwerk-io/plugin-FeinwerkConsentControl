/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

/*
 * The page inside the preview frame of the editor (templates/preview.html): starts the banner anew with every configuration the editor
 * sends. What the banner before has added to the page goes first, so that only one banner answers.
 */
(function () {
    'use strict';

    var added = [];
    var observers = [];
    var Observer = window.MutationObserver;
    var pushState = window.history.pushState;
    var replaceState = window.history.replaceState;
    var focus = HTMLElement.prototype.focus;
    var showModal = window.HTMLDialogElement && window.HTMLDialogElement.prototype.showModal;

    // While somebody types in the editor, a new banner in the frame must not take the focus.
    HTMLElement.prototype.focus = function () {
        if (document.hasFocus()) {
            focus.apply(this, arguments);
        }
    };
    if (showModal) {
        window.HTMLDialogElement.prototype.showModal = function () {
            if (document.hasFocus()) {
                showModal.apply(this, arguments);
            }
        };
    }

    function onMessage(event) {
        var data = null;
        if (event.source !== window.parent || typeof event.data !== 'string') {
            return;
        }
        try {
            data = JSON.parse(event.data).fwConsentPreview;
        } catch (e) {
            return;
        }
        if (data && data.config) {
            restart(data);
        }
    }

    function restart(data) {
        added.splice(0).forEach(function (a) {
            a[0].removeEventListener(a[1], a[2], a[3]);
        });
        // The banner before puts itself back when something removes it, so it must stop watching first.
        observers.splice(0).forEach(function (observer) {
            observer.disconnect();
        });
        window.history.pushState = pushState;
        window.history.replaceState = replaceState;
        document.querySelectorAll('[data-fw-consent-banner]').forEach(function (el) {
            el.remove();
        });
        delete window.fwConsent;
        document.documentElement.lang = data.language;
        showSample(data.config);
        window.fwConsentRuntime.start(data.config);
    }

    // Where the banner does not open by itself, visitors meet only the placeholder of something blocked: so the page has a blocked frame.
    function showSample(config) {
        var place = document.getElementById('sample');
        var id = config.quiet && config.preview === 'first' ? sampleOf(config) : '';
        var frame = document.createElement('iframe');

        if (!place) {
            return;
        }
        place.textContent = '';
        if (id) {
            frame.setAttribute('data-fw-consent', id);
            frame.setAttribute('data-fw-src', 'about:blank');
            place.appendChild(frame);
        }
    }

    // A video or a map if there is one, else something of the website's own. Nothing where visitors never meet a placeholder: statistics, advertising, reCAPTCHA.
    function sampleOf(config) {
        var matomo = (config.matomo || {}).service || 'matomo';
        var asked = config.categories.filter(function (category) {
            return !category.required && ['statistics', 'marketing'].indexOf(category.id) < 0;
        }).map(function (category) {
            return category.id;
        });
        var services = config.services.filter(function (service) {
            return asked.indexOf(service.category) >= 0 && service.id !== matomo && service.id.indexOf('google-recaptcha') !== 0;
        });

        return (services.filter(function (service) {
            return service.category === 'media';
        })[0] || services[0] || {}).id || '';
    }

    window.addEventListener('message', onMessage);

    [window, document].forEach(function (target) {
        var add = target.addEventListener;
        target.addEventListener = function (name, fn, options) {
            added.push([target, name, fn, options]);
            add.call(target, name, fn, options);
        };
    });

    window.MutationObserver = function (work) {
        var observer = new Observer(work);
        observers.push(observer);
        return observer;
    };

    window.parent.postMessage('fwConsentPreviewReady', '*');
}());

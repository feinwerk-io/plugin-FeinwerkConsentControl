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
        window.fwConsentRuntime.start(data.config);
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

(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory(require("CoreHome"), require("vue"));
	else if(typeof define === 'function' && define.amd)
		define(["CoreHome", ], factory);
	else if(typeof exports === 'object')
		exports["FeinwerkConsentControl"] = factory(require("CoreHome"), require("vue"));
	else
		root["FeinwerkConsentControl"] = factory(root["CoreHome"], root["Vue"]);
})((typeof self !== 'undefined' ? self : this), function(__WEBPACK_EXTERNAL_MODULE__19dc__, __WEBPACK_EXTERNAL_MODULE__8bbf__) {
return /******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "plugins/FeinwerkConsentControl/vue/dist/";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = "fae3");
/******/ })
/************************************************************************/
/******/ ({

/***/ "19dc":
/***/ (function(module, exports) {

module.exports = __WEBPACK_EXTERNAL_MODULE__19dc__;

/***/ }),

/***/ "8bbf":
/***/ (function(module, exports) {

module.exports = __WEBPACK_EXTERNAL_MODULE__8bbf__;

/***/ }),

/***/ "fae3":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, "AdminPage", function() { return /* reexport */ AdminPage; });
__webpack_require__.d(__webpack_exports__, "openReport", function() { return /* reexport */ openReport; });

// CONCATENATED MODULE: ./node_modules/@vue/cli-service/lib/commands/build/setPublicPath.js
// This file is imported into lib/wc client bundles.

if (typeof window !== 'undefined') {
  var currentScript = window.document.currentScript
  if (false) { var getCurrentScript; }

  var src = currentScript && currentScript.src.match(/(.+\/)[^/]+\.js(\?.*)?$/)
  if (src) {
    __webpack_require__.p = src[1] // eslint-disable-line
  }
}

// Indicate to webpack that this file can be concatenated
/* harmony default export */ var setPublicPath = (null);

// EXTERNAL MODULE: external {"commonjs":"vue","commonjs2":"vue","root":"Vue"}
var external_commonjs_vue_commonjs2_vue_root_Vue_ = __webpack_require__("8bbf");

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/AdminPage.vue?vue&type=template&id=24d04063

const _hoisted_1 = ["lang"];
const _hoisted_2 = {
  key: 0,
  class: "fwcc-note"
};
const _hoisted_3 = {
  key: 1,
  class: "fwcc-site sites_autocomplete"
};
const _hoisted_4 = {
  key: 2,
  class: "fwcc-note is-error",
  role: "alert"
};
const _hoisted_5 = {
  key: 3,
  class: "fwcc-note is-warn",
  role: "alert"
};
const _hoisted_6 = {
  key: 4,
  class: "fwcc-note fwcc-no-place"
};
const _hoisted_7 = {
  key: 5
};
const _hoisted_8 = {
  key: 6,
  class: "fwcc-start"
};
const _hoisted_9 = {
  class: "fwcc-scroll"
};
const _hoisted_10 = {
  class: "entityTable fwcc-banners fwcc-cards"
};
const _hoisted_11 = {
  class: "fwcc-sr"
};
const _hoisted_12 = ["onClick"];
const _hoisted_13 = ["title", "onClick"];
const _hoisted_14 = {
  class: "fwcc-actions"
};
const _hoisted_15 = ["onClick"];
const _hoisted_16 = ["onClick"];
const _hoisted_17 = ["title", "aria-label", "onClick"];
const _hoisted_18 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "icon-delete",
  "aria-hidden": "true"
}, null, -1);
const _hoisted_19 = [_hoisted_18];
const _hoisted_20 = {
  class: "fwcc-duty"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_SiteSelector = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SiteSelector");
  const _component_PageLink = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PageLink");
  const _component_StatusBadge = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("StatusBadge");
  const _component_ContentBlock = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ContentBlock");
  const _component_BannerEditor = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("BannerEditor");
  const _component_FeedbackBar = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FeedbackBar");
  const _component_CreatePanel = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("CreatePanel");
  const _component_ConfirmDialog = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ConfirmDialog");
  const _component_ReportPanel = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ReportPanel");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    class: "fwcc-admin",
    lang: _ctx.config.language || undefined
  }, [!_ctx.banner ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_ContentBlock, {
    key: 0,
    "content-title": _ctx.tr('MenuTitle')
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiIntro')), 1), !_ctx.site.id ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", _hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiNoWebsite')), 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_SiteSelector, {
      "model-value": _ctx.site,
      "show-all-sites-item": false,
      "switch-site-on-select": false,
      "show-selected-site": true,
      "only-sites-with-admin-access": true,
      "onUpdate:modelValue": _ctx.chooseSite
    }, null, 8, ["model-value", "onUpdate:modelValue"])])), _ctx.error ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", _hoisted_4, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.unread ? _ctx.besideRetry(_ctx.error) : _ctx.error) + " ", 1), _ctx.unread ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 0,
      type: "button",
      class: "fwcc-link",
      onClick: _cache[0] || (_cache[0] = (...args) => _ctx.load && _ctx.load(...args))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiTryAgain')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.failed.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", _hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiContainersFailed', _ctx.failed.join(', '))), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.site.id && _ctx.config.lacksPlace ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", _hoisted_6, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiNoPlace')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_PageLink, {
      page: _ctx.config.pages.place
    }, null, 8, ["page"])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.loading ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", _hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiLoading')), 1)) : _ctx.site.id && !_ctx.banners.length && !_ctx.error ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_8, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiNoBanners', _ctx.site.name)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiNoBannersText')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn fwci-primary",
      onClick: _cache[1] || (_cache[1] = $event => _ctx.creating = true)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCreate')), 1)])) : _ctx.banners.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 7
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_9, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("table", _hoisted_10, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("thead", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tr", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiBannerName')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiStatus')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiChanged')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", _hoisted_11, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiActions')), 1)])])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tbody", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.banners, b => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("tr", {
        key: b.idBanner
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
        type: "button",
        class: "fwcc-link",
        onClick: $event => _ctx.choose(b.idBanner, '')
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(b.name), 9, _hoisted_12)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_StatusBadge, {
        banner: b
      }, null, 8, ["banner"]), _ctx.codeNote(b, _ctx.config.language) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
        key: 0,
        type: "button",
        class: "fwcc-badge is-warn",
        title: _ctx.codeNote(b, _ctx.config.language),
        onClick: $event => _ctx.choose(b.idBanner, 'embed')
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiStatusSilent')), 9, _hoisted_13)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.changed(b)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", _hoisted_14, [b.liveVersion > 0 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
        key: 0,
        type: "button",
        class: "fwcc-link",
        onClick: $event => _ctx.choose(b.idBanner, 'embed')
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiTab_embed')), 9, _hoisted_15)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), b.liveVersion > 0 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
        key: 1,
        type: "button",
        class: "fwcc-link",
        onClick: $event => _ctx.ask('off', b)
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiTakeOffline')), 9, _hoisted_16)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
        type: "button",
        class: "fwcc-icon",
        title: _ctx.tr('UiRemoveNamed', b.name),
        "aria-label": _ctx.tr('UiRemoveNamed', b.name),
        onClick: $event => _ctx.ask('delete', b)
      }, _hoisted_19, 8, _hoisted_17)])]);
    }), 128))])])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn fwci-primary",
      onClick: _cache[2] || (_cache[2] = $event => _ctx.creating = true)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCreate')), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", _hoisted_20, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiDuty')), 1)]),
    _: 1
  }, 8, ["content-title"])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_BannerEditor, {
    ref: "editor",
    key: _ctx.banner.idBanner,
    app: _ctx.config,
    initial: _ctx.banner,
    "initial-tab": _ctx.tab,
    onTab: _ctx.onTab,
    onDirty: _cache[3] || (_cache[3] = $event => _ctx.dirty = $event),
    onClose: _ctx.close
  }, null, 8, ["app", "initial", "initial-tab", "onTab", "onClose"])), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FeedbackBar, {
    "id-site": _ctx.site.id,
    topic: "editor",
    question: _ctx.tr('FeedbackQuestion_editor'),
    feedback: _ctx.config.feedback,
    reports: _ctx.config.feedback.enabled && !!_ctx.site.id,
    onReport: _ctx.fromRow
  }, null, 8, ["id-site", "question", "feedback", "reports", "onReport"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CreatePanel, {
    open: _ctx.creating,
    "id-site": _ctx.site.id,
    "site-name": _ctx.site.name,
    taken: _ctx.banners.map(b => b.name),
    language: _ctx.config.language,
    names: _ctx.config.languages,
    onClose: _ctx.notCreated,
    onCreated: _ctx.created
  }, null, 8, ["open", "id-site", "site-name", "taken", "language", "names", "onClose", "onCreated"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ConfirmDialog, {
    question: _ctx.question,
    text: _ctx.tr(_ctx.asking === 'off' ? 'UiTakeOfflineText' : 'UiDeleteText'),
    yes: _ctx.tr(_ctx.asking === 'off' ? 'UiTakeOffline' : 'UiDelete'),
    onYes: _ctx.confirmed,
    onClose: _cache[4] || (_cache[4] = $event => _ctx.asking = '')
  }, null, 8, ["question", "text", "yes", "onYes"]), _ctx.report ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_ReportPanel, {
    key: `report-${_ctx.reports}`,
    "id-site": _ctx.site.id,
    report: _ctx.report,
    feedback: _ctx.config.feedback,
    names: _ctx.config.languages,
    onSent: _cache[5] || (_cache[5] = $event => _ctx.isSent = true),
    onClosed: _cache[6] || (_cache[6] = $event => _ctx.isReporting = false)
  }, null, 8, ["id-site", "report", "feedback", "names"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 8, _hoisted_1);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/AdminPage.vue?vue&type=template&id=24d04063

// EXTERNAL MODULE: external "CoreHome"
var external_CoreHome_ = __webpack_require__("19dc");

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/BannerEditor.vue?vue&type=template&id=bcece6f4

const BannerEditorvue_type_template_id_bcece6f4_hoisted_1 = {
  class: "card fwcc-editor"
};
const BannerEditorvue_type_template_id_bcece6f4_hoisted_2 = {
  class: "card-content"
};
const BannerEditorvue_type_template_id_bcece6f4_hoisted_3 = {
  class: "fwcc-editor__head"
};
const BannerEditorvue_type_template_id_bcece6f4_hoisted_4 = {
  class: "fwcc-editor__title"
};
const BannerEditorvue_type_template_id_bcece6f4_hoisted_5 = {
  class: "fwcc-sr",
  for: "fwcc-name"
};
const BannerEditorvue_type_template_id_bcece6f4_hoisted_6 = {
  class: "fwcc-buttons"
};
const BannerEditorvue_type_template_id_bcece6f4_hoisted_7 = {
  class: "fwcc-muted",
  role: "status"
};
const BannerEditorvue_type_template_id_bcece6f4_hoisted_8 = ["disabled"];
const BannerEditorvue_type_template_id_bcece6f4_hoisted_9 = ["disabled"];
const BannerEditorvue_type_template_id_bcece6f4_hoisted_10 = {
  key: 0,
  class: "fwcc-note is-error",
  role: "alert"
};
const BannerEditorvue_type_template_id_bcece6f4_hoisted_11 = {
  key: 2,
  class: "fwcc-note is-warn"
};
const BannerEditorvue_type_template_id_bcece6f4_hoisted_12 = {
  key: 3,
  class: "fwcc-note",
  role: "status"
};
const BannerEditorvue_type_template_id_bcece6f4_hoisted_13 = {
  key: 4,
  class: "fwcc-note is-warn",
  role: "alert"
};
const BannerEditorvue_type_template_id_bcece6f4_hoisted_14 = ["aria-label"];
const BannerEditorvue_type_template_id_bcece6f4_hoisted_15 = ["id", "aria-selected", "tabindex", "onClick"];
const BannerEditorvue_type_template_id_bcece6f4_hoisted_16 = ["aria-labelledby"];
const BannerEditorvue_type_template_id_bcece6f4_hoisted_17 = {
  key: 5,
  class: "fwcc-previewbar"
};
function BannerEditorvue_type_template_id_bcece6f4_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_StatusBadge = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("StatusBadge");
  const _component_IssueList = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("IssueList");
  const _component_ServicesTab = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ServicesTab");
  const _component_TextsTab = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("TextsTab");
  const _component_DesignTab = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("DesignTab");
  const _component_RegionsTab = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("RegionsTab");
  const _component_SettingsTab = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SettingsTab");
  const _component_EmbedTab = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("EmbedTab");
  const _component_HistoryTab = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("HistoryTab");
  const _component_PreviewPane = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PreviewPane");
  const _component_AddServicePanel = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("AddServicePanel");
  const _component_ServicePanel = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ServicePanel");
  const _component_CategoryPanel = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("CategoryPanel");
  const _component_LanguagesPanel = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("LanguagesPanel");
  const _component_PublishPanel = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PublishPanel");
  const _component_ConfirmDialog = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ConfirmDialog");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", BannerEditorvue_type_template_id_bcece6f4_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", BannerEditorvue_type_template_id_bcece6f4_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("header", BannerEditorvue_type_template_id_bcece6f4_hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwcc-link fwcc-back",
    onClick: _cache[0] || (_cache[0] = (...args) => _ctx.leave && _ctx.leave(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiAllBanners')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", BannerEditorvue_type_template_id_bcece6f4_hoisted_4, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", BannerEditorvue_type_template_id_bcece6f4_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiBannerName')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    id: "fwcc-name",
    "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => _ctx.name = $event),
    type: "text",
    maxlength: "100",
    class: "browser-default fwcc-input"
  }, null, 512), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.name]]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_StatusBadge, {
    banner: _ctx.banner
  }, null, 8, ["banner"])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", BannerEditorvue_type_template_id_bcece6f4_hoisted_6, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", BannerEditorvue_type_template_id_bcece6f4_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.state), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn btn-outline",
    disabled: !_ctx.dirty || _ctx.busy || _ctx.preparing,
    onClick: _cache[2] || (_cache[2] = (...args) => _ctx.save && _ctx.save(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiSaveDraft')), 9, BannerEditorvue_type_template_id_bcece6f4_hoisted_8), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["btn", _ctx.nothingNew ? 'btn-outline' : 'fwci-primary']),
    disabled: _ctx.busy || _ctx.preparing,
    onClick: _cache[3] || (_cache[3] = (...args) => _ctx.preparePublish && _ctx.preparePublish(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiPublishDots')), 11, BannerEditorvue_type_template_id_bcece6f4_hoisted_9)])]), _ctx.error || _ctx.checkError ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", BannerEditorvue_type_template_id_bcece6f4_hoisted_10, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.error || _ctx.besideRetry(_ctx.checkError)) + " ", 1), _ctx.conflict ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: "fwcc-link",
    onClick: _cache[4] || (_cache[4] = (...args) => _ctx.reload && _ctx.reload(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiReloadDraft')), 1)) : !_ctx.error ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 1,
    type: "button",
    class: "fwcc-link",
    onClick: _cache[5] || (_cache[5] = (...args) => _ctx.check && _ctx.check(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiTryAgain')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.published ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", {
    key: 1,
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcc-note", _ctx.codeChanged ? 'is-warn' : 'is-ok']),
    role: "status"
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.codeChanged ? 'UiPublishedReplace' : 'UiPublishedNow', _ctx.banner.liveVersion)) + " ", 1), _ctx.tab !== 'embed' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: "fwcc-link",
    onClick: _cache[6] || (_cache[6] = $event => _ctx.tab = 'embed')
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiPublishedNext')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 2)) : _ctx.codeNote ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", BannerEditorvue_type_template_id_bcece6f4_hoisted_11, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.codeNote) + " ", 1), _ctx.tab !== 'embed' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: "fwcc-link",
    onClick: _cache[7] || (_cache[7] = $event => _ctx.tab = 'embed')
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiPublishedNext')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.mapped ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", BannerEditorvue_type_template_id_bcece6f4_hoisted_12, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.mapped) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwcc-link",
    onClick: _cache[8] || (_cache[8] = $event => _ctx.tab = 'settings')
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiTab_settings')), 1)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.published && _ctx.failed.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", BannerEditorvue_type_template_id_bcece6f4_hoisted_13, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiContainersFailed', _ctx.failed.join(', '))), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
    class: "fwcc-tabs",
    role: "tablist",
    "aria-label": _ctx.tr('UiTabs'),
    onKeydown: _cache[9] || (_cache[9] = (...args) => _ctx.onTabKey && _ctx.onTabKey(...args))
  }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.tabs, t => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      id: `fwcc-tab-${t}`,
      key: t,
      type: "button",
      role: "tab",
      "aria-selected": _ctx.tab === t ? 'true' : 'false',
      "aria-controls": 'fwcc-tabpanel',
      tabindex: _ctx.tab === t ? 0 : -1,
      onClick: $event => _ctx.tab = t
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`UiTab_${t}`)), 9, BannerEditorvue_type_template_id_bcece6f4_hoisted_15);
  }), 128))], 40, BannerEditorvue_type_template_id_bcece6f4_hoisted_14), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcc-editor__body", {
      'has-preview': _ctx.withPreview
    }])
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
    id: "fwcc-tabpanel",
    class: "fwcc-editor__main",
    role: "tabpanel",
    "aria-labelledby": `fwcc-tab-${_ctx.tab}`
  }, [_ctx.withPreview && _ctx.checked ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_IssueList, {
    key: 0,
    issues: _ctx.listed,
    onGo: _ctx.go
  }, null, 8, ["issues", "onGo"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.tab === 'services' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_ServicesTab, {
    key: 1,
    config: _ctx.config,
    language: _ctx.language,
    issues: _ctx.listed,
    onService: _ctx.openService,
    onCategory: _ctx.openCategory,
    onAdd: _cache[10] || (_cache[10] = $event => _ctx.adding = true),
    onRemove: _ctx.askRemove
  }, null, 8, ["config", "language", "issues", "onService", "onCategory", "onRemove"])) : _ctx.tab === 'texts' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_TextsTab, {
    key: 2,
    config: _ctx.config,
    language: _ctx.language,
    languages: _ctx.languages,
    names: _ctx.app.languages,
    issues: _ctx.issues,
    onLanguage: _cache[11] || (_cache[11] = $event => _ctx.language = $event),
    onLanguages: _ctx.manageLanguages,
    onLook: _cache[12] || (_cache[12] = $event => _ctx.look = $event),
    onReset: _cache[13] || (_cache[13] = $event => _ctx.confirming = 'reset')
  }, null, 8, ["config", "language", "languages", "names", "issues", "onLanguages"])) : _ctx.tab === 'design' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_DesignTab, {
    key: 3,
    config: _ctx.config
  }, null, 8, ["config"])) : _ctx.tab === 'regions' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_RegionsTab, {
    key: 4,
    config: _ctx.config,
    language: _ctx.language,
    "ui-language": _ctx.app.language,
    "id-site": _ctx.banner.idSite,
    pages: _ctx.app.pages,
    parted: _ctx.parted,
    onFill: _ctx.fill,
    onParted: _cache[14] || (_cache[14] = $event => _ctx.parted = $event)
  }, null, 8, ["config", "language", "ui-language", "id-site", "pages", "parted", "onFill"])) : _ctx.tab === 'settings' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_SettingsTab, {
    key: 5,
    config: _ctx.config,
    language: _ctx.language,
    "may-edit-code": _ctx.banner.mayEditCode,
    "may-remove-code": _ctx.banner.mayRemoveCode,
    "code-delivered": _ctx.banner.codeDelivered,
    parted: _ctx.parted,
    onRegions: _cache[15] || (_cache[15] = $event => _ctx.lead('regions')),
    onMatomo: _cache[16] || (_cache[16] = $event => _ctx.go('matomo.mode')),
    onParted: _cache[17] || (_cache[17] = $event => _ctx.parted = $event)
  }, null, 8, ["config", "language", "may-edit-code", "may-remove-code", "code-delivered", "parted"])) : _ctx.tab === 'embed' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_EmbedTab, {
    key: 6,
    banner: _ctx.banner,
    config: _ctx.config,
    told: _ctx.published ? _ctx.codeChanged : !!_ctx.codeNote,
    language: _ctx.language,
    "tag-manager": _ctx.app.tagManager,
    check: _ctx.websiteCheck,
    templates: _ctx.templates.map(t => t.id),
    onAdd: _ctx.addTemplate,
    onGo: _ctx.go
  }, null, 8, ["banner", "config", "told", "language", "tag-manager", "check", "templates", "onAdd", "onGo"])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_HistoryTab, {
    key: 7,
    banner: _ctx.banner,
    config: _ctx.config,
    "proof-mode": _ctx.config.proof.mode,
    "ui-language": _ctx.app.language,
    onRestore: _ctx.askRestore
  }, null, 8, ["banner", "config", "proof-mode", "ui-language", "onRestore"]))], 8, BannerEditorvue_type_template_id_bcece6f4_hoisted_16), _ctx.withPreview ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_PreviewPane, {
    key: 0,
    class: "fwcc-editor__preview",
    url: _ctx.app.previewUrl,
    config: _ctx.preview,
    "color-mode": _ctx.config.design.colorMode,
    language: _ctx.language,
    "ui-language": _ctx.app.language,
    open: _ctx.previewOpen,
    look: _ctx.tab === 'texts' ? _ctx.look : null,
    onClose: _ctx.closePreview
  }, null, 8, ["url", "config", "color-mode", "language", "ui-language", "open", "look", "onClose"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 2), _ctx.withPreview ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", BannerEditorvue_type_template_id_bcece6f4_hoisted_17, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    ref: "previewButton",
    type: "button",
    class: "btn btn-outline",
    onClick: _cache[18] || (_cache[18] = $event => _ctx.previewOpen = true)
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiShowPreview')), 513)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_AddServicePanel, {
    open: _ctx.adding,
    templates: _ctx.templates,
    categories: _ctx.categories,
    used: _ctx.config.services.map(s => s.id),
    language: _ctx.language,
    onClose: _cache[19] || (_cache[19] = $event => _ctx.adding = false),
    onPick: _ctx.pick
  }, null, 8, ["open", "templates", "categories", "used", "language", "onPick"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ServicePanel, {
    config: _ctx.config,
    categories: _ctx.categories,
    "ui-language": _ctx.app.language,
    service: _ctx.service,
    index: _ctx.serviceIndex,
    fixed: _ctx.isSaved(_ctx.serviceIndex, _ctx.service),
    language: _ctx.language,
    languages: _ctx.languages,
    names: _ctx.app.languages,
    "may-edit-code": _ctx.banner.mayEditCode,
    "may-remove-code": _ctx.banner.mayRemoveCode,
    "code-delivered": _ctx.banner.codeDelivered,
    onChanged: _cache[20] || (_cache[20] = $event => _ctx.panelChanged = $event),
    onClose: _cache[21] || (_cache[21] = $event => _ctx.service = null),
    onApply: _ctx.applyService
  }, null, 8, ["config", "categories", "ui-language", "service", "index", "fixed", "language", "languages", "names", "may-edit-code", "may-remove-code", "code-delivered", "onApply"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CategoryPanel, {
    config: _ctx.config,
    category: _ctx.category,
    index: _ctx.categoryIndex,
    fixed: _ctx.isSaved(_ctx.categoryIndex, _ctx.category),
    languages: _ctx.languages,
    names: _ctx.app.languages,
    "may-edit-code": _ctx.banner.mayEditCode,
    "may-remove-code": _ctx.banner.mayRemoveCode,
    "code-delivered": _ctx.banner.codeDelivered,
    onChanged: _cache[22] || (_cache[22] = $event => _ctx.panelChanged = $event),
    onClose: _cache[23] || (_cache[23] = $event => _ctx.category = null),
    onApply: _ctx.applyCategory,
    onRemove: _ctx.dropCategory
  }, null, 8, ["config", "category", "index", "fixed", "languages", "names", "may-edit-code", "may-remove-code", "code-delivered", "onApply", "onRemove"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_LanguagesPanel, {
    open: _ctx.languagesOpen,
    config: _ctx.config,
    languages: _ctx.languages,
    names: _ctx.app.languages,
    busy: _ctx.busy,
    error: _ctx.error,
    onClose: _cache[24] || (_cache[24] = $event => _ctx.languagesOpen = false),
    onAdd: _ctx.includeLanguage,
    onRemove: _ctx.excludeLanguage,
    onStandard: _cache[25] || (_cache[25] = $event => _ctx.config.defaultLanguage = $event)
  }, null, 8, ["open", "config", "languages", "names", "busy", "error", "onAdd", "onRemove"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_PublishPanel, {
    open: _ctx.publishOpen,
    banner: _ctx.banner,
    issues: _ctx.listed,
    changes: _ctx.changes,
    recommended: _ctx.recommended,
    "replace-code": _ctx.replaceCode,
    busy: _ctx.busy,
    error: _ctx.publishError,
    onClose: _cache[26] || (_cache[26] = $event => _ctx.publishOpen = false),
    onPublish: _ctx.publish,
    onGo: _ctx.go
  }, null, 8, ["open", "banner", "issues", "changes", "recommended", "replace-code", "busy", "error", "onPublish", "onGo"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ConfirmDialog, {
    question: _ctx.question.title,
    text: _ctx.question.text,
    yes: _ctx.question.yes,
    onYes: _ctx.confirmed,
    onClose: _cache[27] || (_cache[27] = $event => _ctx.confirming = '')
  }, null, 8, ["question", "text", "yes", "onYes"])]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/BannerEditor.vue?vue&type=template&id=bcece6f4

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/AddServicePanel.vue?vue&type=template&id=e7cab6e8

const AddServicePanelvue_type_template_id_e7cab6e8_hoisted_1 = ["placeholder", "aria-label"];
const AddServicePanelvue_type_template_id_e7cab6e8_hoisted_2 = {
  key: 0,
  class: "fwcc-list fwcc-list--pick"
};
const AddServicePanelvue_type_template_id_e7cab6e8_hoisted_3 = ["disabled", "onClick"];
const AddServicePanelvue_type_template_id_e7cab6e8_hoisted_4 = {
  class: "fwcc-list__name"
};
const AddServicePanelvue_type_template_id_e7cab6e8_hoisted_5 = {
  class: "fwcc-list__more"
};
const AddServicePanelvue_type_template_id_e7cab6e8_hoisted_6 = {
  key: 1,
  class: "fwcc-nothing"
};
function AddServicePanelvue_type_template_id_e7cab6e8_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_ReportLink = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ReportLink");
  const _component_SidePanel = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SidePanel");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_SidePanel, {
    open: _ctx.open,
    size: "narrow",
    title: _ctx.tr('UiAddService'),
    "close-label": _ctx.tr('UiClose'),
    "onUpdate:open": _cache[2] || (_cache[2] = $event => _ctx.$emit('close'))
  }, {
    footer: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline",
      onClick: _cache[1] || (_cache[1] = $event => _ctx.$emit('pick', null))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiOwnService')), 1)]),
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiTemplatesIntro')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.search = $event),
      type: "search",
      class: "browser-default fwcc-input",
      placeholder: _ctx.tr('UiSearchService'),
      "aria-label": _ctx.tr('UiSearchService')
    }, null, 8, AddServicePanelvue_type_template_id_e7cab6e8_hoisted_1), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.search]]), _ctx.found.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("ul", AddServicePanelvue_type_template_id_e7cab6e8_hoisted_2, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.found, template => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
        key: template.id
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
        type: "button",
        class: "fwcc-list__main",
        disabled: _ctx.used.indexOf(template.id) >= 0,
        onClick: $event => _ctx.$emit('pick', template)
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", AddServicePanelvue_type_template_id_e7cab6e8_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.serviceName(template, _ctx.language)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", AddServicePanelvue_type_template_id_e7cab6e8_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.used.indexOf(template.id) >= 0 ? _ctx.tr('UiAlreadyThere') : _ctx.about(template)), 1)], 8, AddServicePanelvue_type_template_id_e7cab6e8_hoisted_3)]);
    }), 128))])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", AddServicePanelvue_type_template_id_e7cab6e8_hoisted_6, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiNothingFound')), 1)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ReportLink, {
      place: "services",
      topic: "service",
      detail: _ctx.search
    }, null, 8, ["detail"])]),
    _: 1
  }, 8, ["open", "title", "close-label"]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/AddServicePanel.vue?vue&type=template&id=e7cab6e8

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/ReportLink.vue?vue&type=template&id=d57e40b4

function ReportLinkvue_type_template_id_d57e40b4_render(_ctx, _cache, $props, $setup, $data, $options) {
  return _ctx.open ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: "fwcc-link fwcc-reportlink",
    onClick: _cache[0] || (_cache[0] = $event => _ctx.open(_ctx.place, _ctx.topic, _ctx.detail.trim()))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`ReportLink_${_ctx.topic}`)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/ReportLink.vue?vue&type=template&id=d57e40b4

// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/model.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
const HOOKS = ['active', 'beforeGrant', 'afterGrant', 'beforeRevoke', 'afterRevoke'];
const COLORS = ['background', 'text', 'button', 'buttonText', 'link'];
const GOOGLE_TYPES = ['ad_storage', 'ad_user_data', 'ad_personalization', 'analytics_storage', 'functionality_storage', 'personalization_storage', 'security_storage'];
function clone(value) {
  return JSON.parse(JSON.stringify(value));
}
/** A name no other banner has: "Shop", "Shop 2", "Shop 3". */
function freeName(name, taken) {
  let free = name;
  for (let i = 2; taken.indexOf(free) >= 0; i += 1) {
    free = `${name} ${i}`;
  }
  return free;
}
/** live, but the website has never reported a decision: the code is probably missing */
function isSilent(banner) {
  const {
    liveVersion,
    recordsDecisions,
    quiet
  } = banner;
  return liveVersion > 0 && recordsDecisions && !quiet && !banner.lastDecisionDate;
}
const WEEK = 7 * 24 * 60 * 60 * 1000;
/** live, and in the week before the newest decision one came from a page with older code */
function hasOldCode(banner) {
  const {
    liveVersion,
    lastDecisionDate: last,
    lastOldCodeDate: old
  } = banner;
  return liveVersion > 0 && !!old && Date.parse(last) - Date.parse(old) <= WEEK;
}
/** PHP sends an empty object as an empty list. */
function map(value) {
  return Array.isArray(value) ? {} : value;
}
function fromServer(config) {
  const result = clone(config);
  result.code = map(result.code);
  result.google.map = map(result.google.map);
  result.categories.forEach(c => {
    c.code = map(c.code);
  });
  result.services.forEach(s => {
    s.code = map(s.code);
  });
  return result;
}
function languagesOf(config) {
  const all = Object.keys(config.texts);
  const others = all.filter(l => l !== config.defaultLanguage);
  return [config.defaultLanguage, ...others];
}
/** The language of the banner that suits a user best: their own, or another kind of it. */
function languageFor(config, language) {
  const main = code => code.toLowerCase().split('-')[0];
  const all = languagesOf(config);
  return all.find(l => l === language) || all.find(l => main(l) === main(language)) || config.defaultLanguage;
}
function serviceName(service, language) {
  return service.texts[language] && service.texts[language].name || service.id;
}
function categoryName(category, language) {
  return category.texts[language] && category.texts[language].title || category.id;
}
/** Names of services and categories for the ids of a record; an id that is gone stays an id. */
function namesOf(ids, config) {
  const names = new Map();
  config.categories.forEach(c => names.set(c.id, categoryName(c, config.defaultLanguage)));
  config.services.forEach(s => names.set(s.id, serviceName(s, config.defaultLanguage)));
  return ids.split(',').map(id => names.get(id) || id).join(', ');
}
/** The categories of the templates: a service with such an id would keep its category out. */
const KNOWN_CATEGORIES = ['necessary', 'statistics', 'marketing', 'media'];
/** An id for scripts and tags: a-z, digits, - and _, starts with a letter, not in use yet. */
function newId(name, config, fallback) {
  const used = config.categories.map(c => c.id).concat(config.services.map(s => s.id)).concat(fallback === 'service' ? KNOWN_CATEGORIES : []);
  const base = name.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^[^a-z]+|-+$/g, '').slice(0, 26).replace(/-+$/, '');
  const start = base && base !== 'constructor' ? base : fallback;
  let id = start;
  for (let n = 2; used.indexOf(id) >= 0; n += 1) {
    id = `${start}-${n}`;
  }
  return id;
}
function emptyServiceTexts() {
  return {
    name: '',
    purpose: '',
    retention: '',
    recipients: '',
    transfer: '',
    intro: ''
  };
}
function emptyService(category, languages) {
  const texts = {};
  languages.forEach(l => {
    texts[l] = emptyServiceTexts();
  });
  return {
    id: '',
    category,
    template: '',
    provider: '',
    address: '',
    countries: [],
    privacyUrl: '',
    profiles: false,
    priority: 100,
    dependsOn: [],
    reloadOnRevoke: false,
    texts,
    storage: [],
    scripts: [],
    code: {}
  };
}
function emptyCategory(languages) {
  const texts = {};
  languages.forEach(l => {
    texts[l] = {
      title: '',
      description: ''
    };
  });
  return {
    id: '',
    required: false,
    texts,
    code: {}
  };
}
function emptyStorage() {
  return {
    type: 'cookie',
    match: 'exact',
    name: '',
    domain: '',
    path: '',
    duration: ''
  };
}
/**
 * Gives everything that refers to an id the new one, or removes the reference when the id is gone
 * (to is empty). The mode of Matomo stays: without its service Matomo is locked for everybody until
 * somebody decides, it never starts to measure because a service was removed.
 */
function moveReferences(config, from, to) {
  config.services.forEach(s => {
    s.dependsOn = s.dependsOn.map(other => other === from ? to : other).filter(Boolean);
    if (s.category === from && to) {
      s.category = to;
    }
  });
  Object.keys(config.google.map).forEach(type => {
    if (config.google.map[type] !== from) {
      return;
    }
    if (to) {
      config.google.map[type] = to;
    } else {
      delete config.google.map[type]; // open again, unlike an empty one: that was chosen
    }
  });
  if (config.matomo.service === from) {
    config.matomo.service = to;
  }
}
function removeService(config, index) {
  const [gone] = config.services.splice(index, 1);
  if (gone && !config.services.some(s => s.id === gone.id)) {
    moveReferences(config, gone.id, '');
  }
}
function isMatomo(service) {
  return service.id === 'matomo' || service.template.split(':')[0] === 'matomo';
}
/** Whether Matomo waits for a consent of the visitors; not when its service is always on. */
function waitsForConsent({
  matomo,
  services,
  categories
}) {
  const service = services.find(s => s.id === matomo.service);
  const category = service && categories.find(c => c.id === service.category);
  return matomo.mode === 'consent' && !(category && category.required);
}
/** Adds a service; where Matomo is locked and waits for one, its own is the one. */
function addService(config, service) {
  config.services.push(service);
  if (config.matomo.mode === 'consent' && !config.matomo.service && isMatomo(service)) {
    config.matomo.service = service.id;
  }
}
/** A service or category with texts in exactly these languages; a missing one copies another. */
function fitLanguages(entry, languages) {
  const texts = {};
  const other = Object.values(entry.texts)[0] || {};
  languages.forEach(l => {
    texts[l] = Object.assign({}, entry.texts[l] || other);
  });
  return Object.assign(Object.assign({}, entry), {}, {
    texts
  });
}
/** The signals of Google that follow a category as soon as it is there. */
const GOOGLE_FOLLOWS = {
  statistics: ['analytics_storage'],
  marketing: ['ad_storage', 'ad_user_data', 'ad_personalization']
};
/** The categories the text templates bring, with the texts of every language they were read for. */
function categoriesOf(templates) {
  const languages = Object.keys(templates);
  const first = templates[languages[0]];
  return Object.keys(first ? first.categories : {}).map(id => {
    const category = Object.assign(Object.assign({}, emptyCategory(languages)), {}, {
      id,
      required: id === 'necessary'
    });
    languages.forEach(l => {
      category.texts[l] = Object.assign({}, templates[l].categories[id]);
    });
    return category;
  });
}
/**
 * Adds a category; one of the known ones takes its usual place, in the order of the templates.
 * Gives the signals of Google that follow it from now on: only those nobody has decided about yet,
 * and none when the category is always on, that would be a consent nobody gave.
 */
function addCategory(config, category, order = []) {
  const place = order.indexOf(category.id);
  const next = place < 0 ? -1 : config.categories.findIndex(c => order.indexOf(c.id) > place);
  config.categories.splice(next < 0 ? config.categories.length : next, 0, category);
  const open = category.required ? [] : (GOOGLE_FOLLOWS[category.id] || []).filter(type => config.google.map[type] === undefined);
  open.forEach(type => {
    config.google.map[type] = category.id;
  });
  return open;
}
/** The rule an id breaks ('id': its form, 'unique': in use), empty when it is fine. */
function idRule(id, config, part, index) {
  if (!/^[a-z][a-z0-9_-]{0,31}$/.test(id) || id === 'constructor') {
    return 'id';
  }
  const taken = part === 'services' && KNOWN_CATEGORIES.indexOf(id) >= 0 || ['services', 'categories'].some(p => config[p].some((entry, i) => entry.id === id && !(p === part && i === index)));
  return taken ? 'unique' : '';
}
/** Matomo's switch needs the service that stands for Matomo; without one the admin chooses. */
function fitMatomo(config) {
  const {
    matomo,
    services
  } = config;
  if (matomo.mode === 'off') {
    matomo.service = '';
  } else if (!matomo.service) {
    const own = services.find(isMatomo);
    matomo.service = own ? own.id : '';
  }
}
/** Takes these texts from the templates where the banner has none; what somebody wrote stays. */
function fillTexts(config, names, templates) {
  Object.keys(config.texts).filter(l => templates[l]).forEach(l => {
    names.filter(name => !(config.texts[l][name] || '').trim()).forEach(name => {
      config.texts[l][name] = templates[l].texts[name] || '';
    });
  });
}
/** Only a category without services can go. */
function removeCategory(config, id) {
  if (config.services.some(s => s.category === id)) {
    return false;
  }
  config.categories = config.categories.filter(c => c.id !== id);
  moveReferences(config, id, '');
  return true;
}
/**
 * Matomo measures without cookies for good: nobody is asked about it any more, so its service
 * leaves the banner, and its category when nothing else is in it. Gives what left, or null.
 */
function stopAsking(config) {
  const {
    matomo,
    services
  } = config;
  const chosen = services.findIndex(s => s.id === matomo.service);
  const at = chosen < 0 ? services.findIndex(isMatomo) : chosen;
  const service = services[at];
  const categoryAt = service ? config.categories.findIndex(c => c.id === service.category) : -1;
  const category = config.categories[categoryAt];
  config.matomo = {
    mode: 'cookieless',
    service: ''
  };
  if (!category || category.required) {
    return null;
  }
  const signals = Object.assign({}, config.google.map);
  const dependents = services.filter(s => s.dependsOn.indexOf(service.id) >= 0).map(s => ({
    id: s.id,
    before: s.dependsOn
  }));
  removeService(config, at);
  const isCategoryGone = removeCategory(config, category.id);
  return {
    matomo,
    service,
    at,
    dependents,
    category: clone(category),
    categoryAt,
    isCategoryGone,
    signals
  };
}
/** Whether its service is still away; somebody may have added it again by hand. */
function isStillGone(config, {
  service
}) {
  return !config.services.some(s => s.id === service.id);
}
/** Not into a category that is always on by now: Matomo would no longer wait for anybody there. */
function canAskAgain(config, {
  service
}) {
  const {
    category
  } = config.services.find(s => s.id === service.id) || service;
  return !config.categories.some(c => c.id === category && c.required);
}
/** What comes back speaks the languages of today; a new one is open, and the hints say so. */
function inLanguages(entry, languages) {
  const known = Object.keys(entry.texts);
  if (known.length === languages.length && languages.every(l => known.indexOf(l) >= 0)) {
    return entry;
  }
  const texts = {};
  languages.forEach(l => {
    const empty = {};
    Object.keys(entry.texts[known[0]]).forEach(name => {
      empty[name] = '';
    });
    texts[l] = entry.texts[l] || empty;
  });
  return Object.assign(Object.assign({}, entry), {}, {
    texts
  });
}
/** Puts back what left with stopAsking(); what was changed since then stays. */
function askAgain(config, parted) {
  if (!canAskAgain(config, parted)) {
    return;
  }
  const {
    service,
    category,
    signals
  } = parted;
  const languages = languagesOf(config);
  const has = id => config.services.some(s => s.id === id);
  const isBack = !has(service.id) && !config.categories.some(c => c.id === category.id);
  if (isBack) {
    config.categories.splice(parted.categoryAt, 0, inLanguages(category, languages));
  }
  if (!has(service.id)) {
    const dependsOn = service.dependsOn.filter(has);
    config.services.splice(parted.at, 0, Object.assign(Object.assign({}, inLanguages(service, languages)), {}, {
      dependsOn
    }));
    parted.dependents.forEach(({
      id,
      before
    }) => {
      const other = config.services.find(s => s.id === id);
      if (other) {
        const others = other.dependsOn.filter(d => before.indexOf(d) < 0);
        const kept = before.filter(d => d === service.id || other.dependsOn.indexOf(d) >= 0);
        other.dependsOn = kept.concat(others);
      }
    });
  }
  // in their old order, or the banner would count as changed
  const old = {};
  Object.keys(signals).forEach(type => {
    if (config.google.map[type] !== undefined) {
      old[type] = config.google.map[type];
    } else if (signals[type] === service.id || isBack && signals[type] === category.id) {
      old[type] = signals[type];
    }
  });
  config.google.map = Object.assign(Object.assign({}, old), config.google.map);
  config.matomo = Object.assign({}, parted.matomo);
}
/**
 * Adds a language: the texts of the banner and the known categories from the template, the texts of
 * the services from their templates, everything else as a copy of the default to translate.
 */
function addLanguage(config, language, template, serviceTemplates) {
  const from = config.defaultLanguage;
  const links = ['privacyUrl', 'imprintUrl'];
  config.texts[language] = Object.assign({}, template.texts);
  links.forEach(name => {
    config.texts[language][name] = config.texts[from][name];
  });
  config.introCovers[language] = [];
  config.categories.forEach(c => {
    c.texts[language] = clone(template.categories[c.id] || c.texts[from]);
  });
  config.services.forEach(s => {
    const known = s.template && serviceTemplates.find(t => t.template.split(':')[0] === s.template.split(':')[0]);
    s.texts[language] = clone(known && known.texts[language] || s.texts[from]);
  });
}
function removeLanguage(config, language) {
  if (language === config.defaultLanguage) {
    return;
  }
  delete config.texts[language];
  delete config.introCovers[language];
  config.categories.forEach(c => {
    delete c.texts[language];
  });
  config.services.forEach(s => {
    delete s.texts[language];
  });
}
/** Whether a field with this path is the place of a problem, itself or something inside it. */
function covers(field, path) {
  return field !== '' && (path === field || path.indexOf(`${field}.`) === 0);
}
/**
 * Whether the owner says that the introduction already has the note with this path: then its hint
 * goes at once, not only with the server's next answer.
 */
function isCovered(config, path) {
  const [root, language, name] = path.split('.');
  return root === 'texts' && (config.introCovers[language] || []).indexOf(name) >= 0;
}
/** An address the banner may link to; the same rule as on the server, which has the last word. */
function isLink(address) {
  return /^(https:\/\/[^/\s\\]|\/(?![/\\]))[^\s\\]*$/i.test(address);
}
/** The tab of the editor and what to open there for a path such as services.2.texts.de.purpose. */
function placeOf(path) {
  const parts = path.split('.');
  const at = parts.indexOf('texts');
  const place = {
    tab: 'settings',
    index: /^\d+$/.test(parts[1] || '') ? Number(parts[1]) : -1,
    language: at >= 0 ? parts[at + 1] || '' : ''
  };
  if (['texts', 'design', 'regions'].indexOf(parts[0]) >= 0) {
    [place.tab] = parts;
  } else if (parts[0] === 'matomo' || covers('behaviour.gpc', path)) {
    place.tab = 'regions';
  } else if (parts[0] === 'operator') {
    place.tab = 'texts';
  } else if (parts[0] === 'services' || parts[0] === 'categories') {
    place.tab = 'services';
  }
  return place;
}
/** A cell for a spreadsheet: no formula, quotes doubled. */
function csvCell(value) {
  const text = String(value);
  return `"${(/^[=+\-@\t\r]/.test(text) ? `'${text}` : text).replace(/"/g, '""')}"`;
}
function csv(rows) {
  return rows.map(row => row.map(csvCell).join(',')).join('\r\n');
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/text.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */


const PREFIX = 'FeinwerkConsentControl_';
/** rules of the server that somebody can break in the editor, each with a text of its own */
const RULES = ['circle', 'color', 'count', 'country', 'dependency', 'domain', 'duration', 'id', 'language', 'length', 'link', 'markup', 'name', 'number', 'path', 'regex', 'target', 'text', 'unique', 'url'];
/** names of the fields by path, without numbers and languages; a dot at the end: a family */
const LABELS = {
  operator: 'UiOperator',
  code: 'UiOwnCodeAll',
  'texts.': 'UiText_',
  'design.light.': 'UiColor_',
  'design.dark.': 'UiColor_',
  'design.radius': 'UiRadius',
  'design.fontSize': 'UiFontSize',
  'behaviour.acceptDays': 'UiBehaviour_acceptDays',
  'behaviour.rejectDays': 'UiBehaviour_rejectDays',
  'behaviour.cookieDomain': 'UiCookieDomain',
  'behaviour.callbackTimeout': 'UiCallbackTimeout',
  'behaviour.opens': 'UiOpens',
  'behaviour.openSeconds': 'UiOpenSecondsName',
  'behaviour.openScroll': 'UiOpenScrollName',
  'behaviour.openInteraction': 'UiOpenInteraction',
  'google.waitForUpdate': 'UiGoogleWait',
  'matomo.service': 'UiMatomoService',
  regions: 'UiTab_regions',
  'proof.retentionMonths': 'UiProofMonths',
  'categories.id': 'UiIdentifier',
  'categories.code': 'UiOwnCode',
  'categories.texts.title': 'UiCategoryTitle',
  'categories.texts.description': 'UiCategoryDescription',
  'services.id': 'UiIdentifier',
  'services.category': 'UiCategory',
  'services.provider': 'UiProvider',
  'services.address': 'UiAddress',
  'services.countries': 'UiCountries',
  'services.privacyUrl': 'UiServicePrivacyUrl',
  'services.storage': 'UiStorage',
  'services.scripts': 'UiScripts',
  'services.dependsOn': 'UiDependsOn',
  'services.priority': 'UiPriority',
  'services.code': 'UiOwnCode',
  'services.texts.name': 'UiServiceName',
  'services.texts.purpose': 'UiPurpose',
  'services.texts.': 'UiService_'
};
function tr(key, ...values) {
  return Object(external_CoreHome_["translate"])(PREFIX + key, values.map(value => String(value)));
}
/** Matomo escapes the messages of its API for HTML; Vue escapes once more. */
function plain(message) {
  const {
    body
  } = new DOMParser().parseFromString(message, 'text/html');
  return body && body.textContent || message;
}
/** What Matomo itself says, in English only, when a request gets no answer it can read. */
const NO_ANSWER = ['Something went wrong', 'Request was possibly aborted', 'Session timed out', 'Rate Limit was exceed'];
function errorText(error) {
  const {
    message
  } = error || {};
  return message && NO_ANSWER.indexOf(message) < 0 ? plain(message) : tr('UiFailed');
}
/** For a message with the link "Try again" beside it, which need not ask for the same. */
function besideRetry(message) {
  return message === tr('UiFailed') ? tr('UiFailedShort') : message;
}
/** The request may have reached the server all the same. */
function isUnanswered(error) {
  return errorText(error) === tr('UiFailed');
}
function hintIssue(hint) {
  // a missing text is named as its field in the editor is
  const name = hint.path.split('.').pop() || '';
  const values = hint.code === 'textMissing' ? [tr(`UiText_${name}`), ...hint.values] : hint.values;
  const text = tr(`Hint_${hint.code}`, ...values);
  return {
    level: hint.level,
    text,
    path: hint.path
  };
}
/** The hints for a list: one line where only the language differs, "... is missing (de, fr)". */
function summary(hints) {
  const groups = new Map();
  hints.forEach(hint => {
    const key = `${hint.code} ${hint.path.replace(/(^|\.)texts\.[^.]+/, '$1texts')}`;
    const known = groups.get(key);
    if (known) {
      // the language is the last value of every hint about a text
      known.values[known.values.length - 1] += `, ${hint.values[hint.values.length - 1]}`;
    } else {
      groups.set(key, Object.assign(Object.assign({}, hint), {}, {
        values: hint.values.slice()
      }));
    }
  });
  return Array.from(groups.values()).map(hintIssue);
}
/** The key of the name a field has in the editor, empty for a place without a field. */
function fieldKey(path) {
  const parts = path.replace(/(^|\.)texts\.[^.]+/, '$1texts').split('.').filter(p => !/^\d+$/.test(p));
  for (let n = parts.length; n > 0; n -= 1) {
    const known = LABELS[parts.slice(0, n).join('.')];
    const family = LABELS[`${parts.slice(0, n - 1).join('.')}.`];
    if (known) {
      return known;
    }
    if (family) {
      return family + parts[n - 1];
    }
  }
  return '';
}
/** What is wrong with a value, in the language of the user; in a list with the entry in front. */
function errorIssue(error, config) {
  const [part, index, list, entry] = error.path.split('.');
  const rule = RULES.indexOf(error.rule) >= 0 ? tr(`Rule_${error.rule}`, ...(error.values || [])) : error.allowed;
  const service = part === 'services' ? config.services[Number(index)] : undefined;
  let name = '';
  if (service && list === 'storage' && entry) {
    name = (service.storage[Number(entry)] || {}).name || '';
  } else if (service && (list === 'countries' || list === 'scripts') && entry) {
    name = service[list][Number(entry)] || '';
  }
  return {
    level: 'error',
    text: name ? tr('UiFieldError', name, rule) : rule,
    path: error.path
  };
}
/** The same for a list of all errors: the service or category, the field and its language first. */
function errorLine(error, config) {
  const issue = errorIssue(error, config);
  const [part, index] = error.path.split('.');
  const service = part === 'services' ? config.services[Number(index)] : undefined;
  const category = part === 'categories' ? config.categories[Number(index)] : undefined;
  const key = fieldKey(error.path);
  const names = [service ? serviceName(service, config.defaultLanguage) : '', category ? categoryName(category, config.defaultLanguage) : '', key ? tr(key) : ''].filter(Boolean);
  const language = /(?:^|\.)texts\.([^.]+)\./.exec(error.path);
  const where = names.join(', ') + (language && names.length ? ` (${language[1]})` : '');
  return where ? Object.assign(Object.assign({}, issue), {}, {
    text: tr('UiFieldError', where, issue.text)
  }) : issue;
}
function changeText(change) {
  return tr(`Change_${change.code}`, change.name);
}
/** Times of the API are UTC; shown in the time of the browser, in the language of the user. */
function dateTime(utc, language) {
  if (!utc) {
    return '';
  }
  const date = new Date(`${utc.replace(' ', 'T')}Z`);
  try {
    return new Intl.DateTimeFormat(language || undefined, {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(date);
  } catch (e) {
    return utc;
  }
}
/** @param iso YYYY-MM-DD */
function day(iso, language) {
  try {
    return new Intl.DateTimeFormat(language || undefined, {
      dateStyle: 'medium',
      timeZone: 'UTC'
    }).format(new Date(`${iso}T00:00:00Z`));
  } catch (e) {
    return iso;
  }
}
/** What the decisions from the website tell about the code there, empty: nothing is wrong. */
function codeNote(banner, language) {
  if (isSilent(banner)) {
    return tr('UiNoDecisionYet', banner.liveVersion);
  }
  return hasOldCode(banner) ? tr('UiOldCode', day(banner.lastOldCodeDate, language)) : '';
}
function number(value, language) {
  return new Intl.NumberFormat(language || undefined).format(value);
}
/** 0.106 is "11 %" in German and "11%" in English. */
function percent(share, language) {
  return new Intl.NumberFormat(language || undefined, {
    style: 'percent'
  }).format(share);
}
/** What was typed or chosen in the field an event comes from. */
function text_valueOf(event) {
  return event.target.value;
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/ReportLink.vue?vue&type=script&lang=ts


/* harmony default export */ var ReportLinkvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    place: {
      type: String,
      required: true
    },
    topic: {
      type: String,
      required: true
    },
    /** what it is about, as far as the page knows: a language, a service */
    detail: {
      type: String,
      default: ''
    }
  },
  inject: {
    fwccReport: {
      default: null
    }
  },
  computed: {
    open() {
      return this.fwccReport;
    }
  },
  methods: {
    tr: tr
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/ReportLink.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/ReportLink.vue



ReportLinkvue_type_script_lang_ts.render = ReportLinkvue_type_template_id_d57e40b4_render

/* harmony default export */ var ReportLink = (ReportLinkvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/SidePanel.vue?vue&type=template&id=4939ae98

const SidePanelvue_type_template_id_4939ae98_hoisted_1 = ["aria-labelledby"];
const SidePanelvue_type_template_id_4939ae98_hoisted_2 = {
  class: "fwcc-sidepanel__header"
};
const SidePanelvue_type_template_id_4939ae98_hoisted_3 = ["id"];
const SidePanelvue_type_template_id_4939ae98_hoisted_4 = ["aria-label", "title"];
const SidePanelvue_type_template_id_4939ae98_hoisted_5 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  "aria-hidden": "true"
}, "×", -1);
const SidePanelvue_type_template_id_4939ae98_hoisted_6 = [SidePanelvue_type_template_id_4939ae98_hoisted_5];
const SidePanelvue_type_template_id_4939ae98_hoisted_7 = {
  class: "fwcc-sidepanel__body"
};
const SidePanelvue_type_template_id_4939ae98_hoisted_8 = {
  key: 0,
  class: "fwcc-sidepanel__footer"
};
function SidePanelvue_type_template_id_4939ae98_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Teleport"], {
    to: "body"
  }, [_ctx.open ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    key: 0,
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcc-sidepanel__backdrop", _ctx.scopeClass]),
    onClick: _cache[0] || (_cache[0] = (...args) => _ctx.requestClose && _ctx.requestClose(...args))
  }, null, 2)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Transition"], {
    name: "fwcc-sidepanel"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [_ctx.open ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", {
      key: 0,
      ref: "panel",
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcc-sidepanel", [_ctx.scopeClass, {
        'fwcc-sidepanel--narrow': _ctx.size === 'narrow'
      }]]),
      role: "dialog",
      "aria-modal": "true",
      tabindex: "-1",
      "aria-labelledby": _ctx.titleId,
      onKeydown: _cache[2] || (_cache[2] = (...args) => _ctx.onKeydown && _ctx.onKeydown(...args)),
      onFocusin: _cache[3] || (_cache[3] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])(() => {}, ["stop"]))
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("header", SidePanelvue_type_template_id_4939ae98_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h2", {
      id: _ctx.titleId,
      class: "fwcc-sidepanel__title"
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.title), 9, SidePanelvue_type_template_id_4939ae98_hoisted_3), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "fwcc-sidepanel__close",
      "aria-label": _ctx.closeLabel,
      title: _ctx.closeLabel,
      onClick: _cache[1] || (_cache[1] = (...args) => _ctx.requestClose && _ctx.requestClose(...args))
    }, SidePanelvue_type_template_id_4939ae98_hoisted_6, 8, SidePanelvue_type_template_id_4939ae98_hoisted_4)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", SidePanelvue_type_template_id_4939ae98_hoisted_7, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "default")]), _ctx.$slots.footer ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("footer", SidePanelvue_type_template_id_4939ae98_hoisted_8, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "footer")])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 42, SidePanelvue_type_template_id_4939ae98_hoisted_1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]),
    _: 3
  })]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/SidePanel.vue?vue&type=template&id=4939ae98

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/SidePanel.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), ' + 'select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
/** the class on <html> that locks the page scroll while any panel is open */
const OPEN_CLASS = 'fwcc-sidepanel-open';
/** the panels that are open, the one on top last: how each of them is asked to close */
const opened = [];
let lastId = 0;
/** Asks the panel on top to close, as its own button does; false: there is none. */
function closeTopPanel() {
  if (opened.length) {
    opened[opened.length - 1]();
  }
  return opened.length > 0;
}
/* harmony default export */ var SidePanelvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    open: {
      type: Boolean,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    /** the close button's label (aria-label and tooltip) */
    closeLabel: {
      type: String,
      required: true
    },
    /** classes for the panel and the backdrop, e.g. the page's scope for its own styles */
    scopeClass: {
      type: String,
      default: ''
    },
    /**
     * where the focus goes when it opens: the control with the attribute data-start, else its first
     * one ("first"), or the dialog itself ("panel") when that control acts on change
     */
    initialFocus: {
      type: String,
      default: 'first'
    },
    /** 'default' (about two thirds of the page) or 'narrow' (at most 560 px, short forms) */
    size: {
      type: String,
      default: 'default'
    },
    /** closes something open inside the panel first, e.g. a list: true when there was something */
    beforeEscape: {
      type: Function,
      default: undefined
    }
  },
  emits: ['update:open'],
  data() {
    lastId += 1;
    return {
      titleId: `fwcc-sidepanel-title-${lastId}`,
      opener: null,
      locked: false
    };
  },
  watch: {
    open(isOpen) {
      if (isOpen) {
        this.onOpen();
      } else {
        this.onClose();
      }
    }
  },
  mounted() {
    if (this.open) {
      this.onOpen();
    }
  },
  beforeUnmount() {
    if (this.open) {
      this.onClose();
    }
  },
  methods: {
    requestClose() {
      this.$emit('update:open', false);
    },
    onOpen() {
      const active = document.activeElement;
      this.opener = active instanceof HTMLElement && active !== document.body ? active : null;
      this.lock();
      document.addEventListener('keydown', this.onDocumentKeydown, true);
      this.$nextTick(() => {
        const panel = this.$refs.panel;
        const all = this.focusables(true);
        const first = this.initialFocus === 'panel' ? undefined : all.find(el => el.hasAttribute('data-start')) || all[0];
        if (first) {
          first.focus();
        } else if (panel) {
          panel.focus();
        }
      });
    },
    onClose() {
      this.unlock();
      document.removeEventListener('keydown', this.onDocumentKeydown, true);
      const {
        opener
      } = this;
      this.opener = null;
      if (opener && document.contains(opener)) {
        opener.focus();
      }
    },
    lock() {
      if (!this.locked) {
        this.locked = true;
        opened.push(this.requestClose);
        document.documentElement.classList.add(OPEN_CLASS);
      }
    },
    unlock() {
      if (this.locked) {
        this.locked = false;
        opened.splice(opened.indexOf(this.requestClose), 1);
        if (!opened.length) {
          document.documentElement.classList.remove(OPEN_CLASS);
        }
      }
    },
    /** the panel's focusable elements; bodyFirst: those of the body, else all (the close button) */
    focusables(bodyFirst) {
      const panel = this.$refs.panel;
      if (!panel) {
        return [];
      }
      // tab stops only: not a switch's other options (tabindex -1), nothing hidden
      const all = Array.from(panel.querySelectorAll(FOCUSABLE)).filter(el => el.tabIndex >= 0 && !el.closest('[hidden]'));
      if (!bodyFirst) {
        return all;
      }
      const body = all.filter(el => el.closest('.fwcc-sidepanel__body'));
      return body.length ? body : all;
    },
    /** closes the panel, unless the key was for something open inside it */
    onEscape(event) {
      const taken = event.defaultPrevented;
      event.preventDefault();
      event.stopPropagation();
      if (!taken && !(this.beforeEscape && this.beforeEscape())) {
        this.requestClose();
      }
    },
    /**
     * Keys while the focus is outside the panel, e.g. on <body> after the focused control was
     * removed (a filter row, a button swapped for its confirmation): Escape still closes, Tab comes
     * back into the panel.
     */
    onDocumentKeydown(event) {
      const panel = this.$refs.panel;
      // of several open panels the one on top answers
      const isOnTop = opened[opened.length - 1] === this.requestClose;
      if (!panel || !isOnTop || panel.contains(event.target)) {
        return;
      }
      if (event.key === 'Escape') {
        this.onEscape(event);
      } else if (event.key === 'Tab') {
        event.preventDefault();
        const items = this.focusables(false);
        const target = event.shiftKey ? items[items.length - 1] : items[0];
        (target || panel).focus();
      }
    },
    onKeydown(event) {
      if (event.key === 'Escape') {
        this.onEscape(event);
        return;
      }
      if (event.key !== 'Tab') {
        return;
      }
      const items = this.focusables(false);
      if (!items.length) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const panel = this.$refs.panel;
      if (event.shiftKey && (active === first || active === panel)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/SidePanel.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/SidePanel.vue



SidePanelvue_type_script_lang_ts.render = SidePanelvue_type_template_id_4939ae98_render

/* harmony default export */ var SidePanel = (SidePanelvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/AddServicePanel.vue?vue&type=script&lang=ts





/* harmony default export */ var AddServicePanelvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    ReportLink: ReportLink,
    SidePanel: SidePanel
  },
  props: {
    open: {
      type: Boolean,
      required: true
    },
    templates: {
      type: Array,
      required: true
    },
    /** the categories a service can go to */
    categories: {
      type: Array,
      required: true
    },
    used: {
      type: Array,
      required: true
    },
    language: {
      type: String,
      required: true
    }
  },
  emits: ['close', 'pick'],
  data() {
    return {
      search: ''
    };
  },
  computed: {
    found() {
      const words = this.search.trim().toLowerCase();
      return this.templates.filter(t => `${serviceName(t, this.language)} ${t.provider}`.toLowerCase().indexOf(words) >= 0);
    }
  },
  watch: {
    open() {
      this.search = '';
    }
  },
  methods: {
    tr: tr,
    serviceName: serviceName,
    /** who provides it and the category it goes to */
    about(template) {
      const category = this.categories.find(c => c.id === template.category);
      return [template.provider, category ? categoryName(category, this.language) : ''].filter(Boolean).join(' · ');
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/AddServicePanel.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/AddServicePanel.vue



AddServicePanelvue_type_script_lang_ts.render = AddServicePanelvue_type_template_id_e7cab6e8_render

/* harmony default export */ var AddServicePanel = (AddServicePanelvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/CategoryPanel.vue?vue&type=template&id=652c44d9

const CategoryPanelvue_type_template_id_652c44d9_hoisted_1 = {
  key: 0
};
const CategoryPanelvue_type_template_id_652c44d9_hoisted_2 = ["id", "onUpdate:modelValue"];
const CategoryPanelvue_type_template_id_652c44d9_hoisted_3 = ["id", "onUpdate:modelValue"];
const CategoryPanelvue_type_template_id_652c44d9_hoisted_4 = {
  ref: "fold",
  class: "fwcc-fold"
};
const CategoryPanelvue_type_template_id_652c44d9_hoisted_5 = ["id", "onUpdate:modelValue", "readonly", "placeholder"];
const CategoryPanelvue_type_template_id_652c44d9_hoisted_6 = {
  key: 0,
  class: "fwcc-row__help"
};
const CategoryPanelvue_type_template_id_652c44d9_hoisted_7 = ["disabled"];
function CategoryPanelvue_type_template_id_652c44d9_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_FormRow = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FormRow");
  const _component_CheckBox = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("CheckBox");
  const _component_CodeFields = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("CodeFields");
  const _component_EditPanel = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("EditPanel");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_EditPanel, {
    open: _ctx.category !== null,
    size: "narrow",
    title: _ctx.tr(_ctx.index < 0 ? 'UiAddCategory' : 'UiEditCategory'),
    changed: _ctx.changed,
    onClose: _cache[3] || (_cache[3] = $event => _ctx.$emit('close')),
    onApply: _ctx.apply
  }, {
    left: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [_ctx.index >= 0 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 0,
      type: "button",
      class: "btn btn-outline fwcc-left",
      disabled: _ctx.hasServices,
      onClick: _cache[2] || (_cache[2] = $event => _ctx.$emit('remove', _ctx.category ? _ctx.category.id : ''))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiRemove')), 9, CategoryPanelvue_type_template_id_652c44d9_hoisted_7)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]),
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [_ctx.copy ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 0
    }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.languages, l => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
        key: l
      }, [_ctx.languages.length > 1 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("h3", CategoryPanelvue_type_template_id_652c44d9_hoisted_1, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.names[l] || l), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
        label: _ctx.tr('UiCategoryTitle'),
        path: `categories.${_ctx.index}.texts.${l}.title`,
        wide: ""
      }, {
        default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
          id
        }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
          id: id,
          "onUpdate:modelValue": $event => _ctx.copy.texts[l].title = $event,
          type: "text",
          maxlength: "120",
          class: "browser-default fwcc-input"
        }, null, 8, CategoryPanelvue_type_template_id_652c44d9_hoisted_2), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.copy.texts[l].title]])]),
        _: 2
      }, 1032, ["label", "path"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
        label: _ctx.tr('UiCategoryDescription'),
        path: `categories.${_ctx.index}.texts.${l}.description`,
        wide: ""
      }, {
        default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
          id
        }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("textarea", {
          id: id,
          "onUpdate:modelValue": $event => _ctx.copy.texts[l].description = $event,
          rows: "3",
          class: "browser-default fwcc-input"
        }, null, 8, CategoryPanelvue_type_template_id_652c44d9_hoisted_3), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.copy.texts[l].description]])]),
        _: 2
      }, 1032, ["label", "path"])], 64);
    }), 128)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CheckBox, {
      modelValue: _ctx.copy.required,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.copy.required = $event),
      label: _ctx.tr('UiCategoryRequired'),
      help: _ctx.tr('UiCategoryRequiredHelp')
    }, null, 8, ["modelValue", "label", "help"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("details", CategoryPanelvue_type_template_id_652c44d9_hoisted_4, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("summary", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiOwnCode')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
      label: _ctx.tr('UiIdentifier'),
      help: _ctx.tr('UiIdentifierHelp'),
      path: `categories.${_ctx.index}.id`,
      error: _ctx.idError
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
        id: id,
        ref: "identifier",
        "onUpdate:modelValue": $event => _ctx.copy.id = $event,
        type: "text",
        maxlength: "32",
        readonly: _ctx.fixed,
        placeholder: _ctx.suggestedId,
        class: "browser-default fwcc-input"
      }, null, 8, CategoryPanelvue_type_template_id_652c44d9_hoisted_5), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.copy.id, void 0, {
        trim: true
      }]])]),
      _: 1
    }, 8, ["label", "help", "path", "error"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CodeFields, {
      modelValue: _ctx.copy.code,
      "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => _ctx.copy.code = $event),
      "may-edit-code": _ctx.mayEditCode,
      "may-remove-code": _ctx.mayRemoveCode,
      "code-delivered": _ctx.codeDelivered,
      path: `categories.${_ctx.index}.code`
    }, null, 8, ["modelValue", "may-edit-code", "may-remove-code", "code-delivered", "path"])], 512), _ctx.index >= 0 && _ctx.hasServices ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", CategoryPanelvue_type_template_id_652c44d9_hoisted_6, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCategoryHasServices')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]),
    _: 1
  }, 8, ["open", "title", "changed", "onApply"]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/CategoryPanel.vue?vue&type=template&id=652c44d9

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/CheckBox.vue?vue&type=template&id=eb2b2600

const CheckBoxvue_type_template_id_eb2b2600_hoisted_1 = {
  class: "fwcc-check"
};
const CheckBoxvue_type_template_id_eb2b2600_hoisted_2 = ["checked", "disabled", "aria-label"];
const CheckBoxvue_type_template_id_eb2b2600_hoisted_3 = {
  key: 0,
  class: "fwcc-row__help"
};
function CheckBoxvue_type_template_id_eb2b2600_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CheckBoxvue_type_template_id_eb2b2600_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "checkbox",
    checked: _ctx.modelValue,
    disabled: _ctx.disabled,
    "aria-label": _ctx.name || undefined,
    onChange: _cache[0] || (_cache[0] = $event => _ctx.$emit('update:modelValue', !_ctx.modelValue))
  }, null, 40, CheckBoxvue_type_template_id_eb2b2600_hoisted_2), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.label), 1)]), _ctx.help ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", CheckBoxvue_type_template_id_eb2b2600_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.help), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/CheckBox.vue?vue&type=template&id=eb2b2600

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/CheckBox.vue?vue&type=script&lang=ts

/* harmony default export */ var CheckBoxvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    modelValue: {
      type: Boolean,
      required: true
    },
    label: {
      type: String,
      required: true
    },
    help: {
      type: String,
      default: ''
    },
    /** for screen readers, where the label alone is only a part of it */
    name: {
      type: String,
      default: ''
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  emits: ['update:modelValue']
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/CheckBox.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/CheckBox.vue



CheckBoxvue_type_script_lang_ts.render = CheckBoxvue_type_template_id_eb2b2600_render

/* harmony default export */ var CheckBox = (CheckBoxvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/CodeFields.vue?vue&type=template&id=543a2e76

const CodeFieldsvue_type_template_id_543a2e76_hoisted_1 = {
  class: "fwcc-code"
};
const CodeFieldsvue_type_template_id_543a2e76_hoisted_2 = {
  key: 0,
  class: "fwcc-note is-warn"
};
const CodeFieldsvue_type_template_id_543a2e76_hoisted_3 = {
  key: 1,
  class: "fwcc-note"
};
const CodeFieldsvue_type_template_id_543a2e76_hoisted_4 = ["id", "readonly", "value", "onInput"];
function CodeFieldsvue_type_template_id_543a2e76_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_FormRow = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FormRow");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CodeFieldsvue_type_template_id_543a2e76_hoisted_1, [!_ctx.codeDelivered ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", CodeFieldsvue_type_template_id_543a2e76_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCodeOff')), 1)) : !_ctx.mayEditCode ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", CodeFieldsvue_type_template_id_543a2e76_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ErrorCodeNotAllowed')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !_ctx.mayEditCode && _ctx.mayRemoveCode && Object.keys(_ctx.modelValue).length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 2,
    type: "button",
    class: "btn btn-outline fwcc-small",
    onClick: _cache[0] || (_cache[0] = $event => _ctx.$emit('update:modelValue', {}))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiRemoveCode')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.hooks, hook => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_FormRow, {
      key: hook,
      label: _ctx.tr(`UiHook_${hook}`),
      help: _ctx.tr(`UiHook_${hook}Help`),
      path: `${_ctx.path}.${hook}`,
      wide: ""
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("textarea", {
        id: id,
        class: "browser-default fwcc-input fwcc-input--code",
        rows: "3",
        spellcheck: "false",
        readonly: !_ctx.mayEditCode,
        value: _ctx.modelValue[hook] || '',
        onInput: $event => _ctx.set(hook, _ctx.valueOf($event))
      }, null, 40, CodeFieldsvue_type_template_id_543a2e76_hoisted_4)]),
      _: 2
    }, 1032, ["label", "help", "path"]);
  }), 128))]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/CodeFields.vue?vue&type=template&id=543a2e76

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/FormRow.vue?vue&type=template&id=1ad1b706

const FormRowvue_type_template_id_1ad1b706_hoisted_1 = ["data-path", "role", "aria-labelledby"];
const FormRowvue_type_template_id_1ad1b706_hoisted_2 = {
  class: "fwcc-row__control"
};
const FormRowvue_type_template_id_1ad1b706_hoisted_3 = ["id"];
const FormRowvue_type_template_id_1ad1b706_hoisted_4 = ["id"];
function FormRowvue_type_template_id_1ad1b706_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    ref: "row",
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcc-row", {
      'has-problem': _ctx.problems.length > 0,
      'fwcc-row--wide': _ctx.wide
    }]),
    "data-path": _ctx.path || undefined,
    role: _ctx.group ? 'group' : undefined,
    "aria-labelledby": _ctx.group && _ctx.label ? `${_ctx.id}-label` : undefined
  }, [_ctx.label ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveDynamicComponent"])(_ctx.group ? 'span' : 'label'), {
    key: 0,
    id: `${_ctx.id}-label`,
    class: "fwcc-row__label",
    for: _ctx.group ? undefined : _ctx.id
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.label), 1)]),
    _: 1
  }, 8, ["id", "for"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", FormRowvue_type_template_id_1ad1b706_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "default", {
    id: _ctx.id
  })]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "more"), _ctx.help ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", {
    key: 1,
    id: `${_ctx.id}-help`,
    class: "fwcc-row__help"
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.help), 9, FormRowvue_type_template_id_1ad1b706_hoisted_3)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.problems, (problem, i) => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", {
      id: `${_ctx.id}-problem-${i}`,
      key: problem.text,
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcc-row__problem", `is-${problem.level}`])
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(problem.text), 11, FormRowvue_type_template_id_1ad1b706_hoisted_4);
  }), 128))], 10, FormRowvue_type_template_id_1ad1b706_hoisted_1);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/FormRow.vue?vue&type=template&id=1ad1b706

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/FormRow.vue?vue&type=script&lang=ts


let FormRowvue_type_script_lang_ts_last = 0;
/* harmony default export */ var FormRowvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    label: {
      type: String,
      default: ''
    },
    help: {
      type: String,
      default: ''
    },
    /** the place in the configuration, for example behaviour.rejectDays */
    path: {
      type: String,
      default: ''
    },
    wide: {
      type: Boolean,
      default: false
    },
    /** several controls, or one that has a name of its own */
    group: {
      type: Boolean,
      default: false
    },
    /** what is wrong before the server has seen the value */
    error: {
      type: String,
      default: ''
    }
  },
  inject: {
    fwccIssues: {
      default: () => () => []
    }
  },
  data() {
    FormRowvue_type_script_lang_ts_last += 1;
    return {
      id: `fwcc-field-${FormRowvue_type_script_lang_ts_last}`
    };
  },
  computed: {
    problems() {
      const all = this.fwccIssues().filter(i => covers(this.path, i.path));
      if (this.error) {
        all.unshift({
          level: 'error',
          text: this.error,
          path: this.path
        });
      }
      // one line for the same problem in several entries of a list
      return all.filter((i, n) => all.findIndex(other => other.text === i.text) === n);
    }
  },
  mounted() {
    this.describe();
  },
  updated() {
    this.describe();
  },
  methods: {
    /** Ties the help and the problems to the control, for every kind of control in one place. */
    describe() {
      const control = this.$refs.row.querySelector(`#${this.id}`);
      if (!control) {
        return;
      }
      const ids = this.help ? [`${this.id}-help`] : [];
      this.problems.forEach((_, i) => ids.push(`${this.id}-problem-${i}`));
      const wrong = this.problems.some(p => p.level !== 'warn');
      const set = (name, value) => value ? control.setAttribute(name, value) : control.removeAttribute(name);
      set('aria-describedby', ids.join(' '));
      set('aria-invalid', wrong ? 'true' : '');
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/FormRow.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/FormRow.vue



FormRowvue_type_script_lang_ts.render = FormRowvue_type_template_id_1ad1b706_render

/* harmony default export */ var FormRow = (FormRowvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/CodeFields.vue?vue&type=script&lang=ts




/* harmony default export */ var CodeFieldsvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    FormRow: FormRow
  },
  props: {
    modelValue: {
      type: Object,
      required: true
    },
    mayEditCode: {
      type: Boolean,
      required: true
    },
    mayRemoveCode: {
      type: Boolean,
      required: true
    },
    codeDelivered: {
      type: Boolean,
      required: true
    },
    path: {
      type: String,
      required: true
    }
  },
  emits: ['update:modelValue'],
  data() {
    return {
      hooks: HOOKS
    };
  },
  methods: {
    tr: tr,
    valueOf: text_valueOf,
    set(hook, value) {
      const code = Object.assign({}, this.modelValue);
      if (value.trim()) {
        code[hook] = value;
      } else {
        delete code[hook];
      }
      this.$emit('update:modelValue', code);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/CodeFields.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/CodeFields.vue



CodeFieldsvue_type_script_lang_ts.render = CodeFieldsvue_type_template_id_543a2e76_render

/* harmony default export */ var CodeFields = (CodeFieldsvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/EditPanel.vue?vue&type=template&id=263d5721

const EditPanelvue_type_template_id_263d5721_hoisted_1 = {
  class: "fwcc-left fwcc-discard",
  role: "alert"
};
function EditPanelvue_type_template_id_263d5721_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_SidePanel = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SidePanel");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_SidePanel, {
    open: _ctx.open,
    size: _ctx.size,
    title: _ctx.title,
    "close-label": _ctx.tr('UiClose'),
    "onUpdate:open": _ctx.requestClose
  }, {
    footer: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [_ctx.asking ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 0
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", EditPanelvue_type_template_id_263d5721_hoisted_1, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiDiscardQuestion')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline",
      onClick: _cache[0] || (_cache[0] = $event => _ctx.$emit('close'))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiDiscard')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      ref: "keep",
      type: "button",
      class: "btn fwci-primary",
      onClick: _cache[1] || (_cache[1] = $event => _ctx.asking = false)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiKeepEditing')), 513)], 64)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 1
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "left"), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline",
      onClick: _cache[2] || (_cache[2] = (...args) => _ctx.requestClose && _ctx.requestClose(...args))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCancel')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn fwci-primary",
      onClick: _cache[3] || (_cache[3] = $event => _ctx.$emit('apply'))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiApply')), 1)], 64))]),
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "default")]),
    _: 3
  }, 8, ["open", "size", "title", "close-label", "onUpdate:open"]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/EditPanel.vue?vue&type=template&id=263d5721

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/EditPanel.vue?vue&type=script&lang=ts



/* harmony default export */ var EditPanelvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    SidePanel: SidePanel
  },
  props: {
    open: {
      type: Boolean,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    size: {
      type: String,
      default: 'default'
    },
    /** something was entered that closing would lose */
    changed: {
      type: Boolean,
      required: true
    }
  },
  emits: ['close', 'apply'],
  data() {
    return {
      asking: false
    };
  },
  watch: {
    open() {
      this.asking = false;
    }
  },
  methods: {
    tr: tr,
    /** A second try to close answers with no: nothing gets lost by a key too many. */
    requestClose() {
      if (!this.changed) {
        this.$emit('close');
        return;
      }
      this.asking = !this.asking;
      if (this.asking) {
        this.$nextTick(() => {
          var _this$$refs$keep;
          return (_this$$refs$keep = this.$refs.keep) === null || _this$$refs$keep === void 0 ? void 0 : _this$$refs$keep.focus();
        });
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/EditPanel.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/EditPanel.vue



EditPanelvue_type_script_lang_ts.render = EditPanelvue_type_template_id_263d5721_render

/* harmony default export */ var EditPanel = (EditPanelvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/CategoryPanel.vue?vue&type=script&lang=ts







/* harmony default export */ var CategoryPanelvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    CheckBox: CheckBox,
    CodeFields: CodeFields,
    EditPanel: EditPanel,
    FormRow: FormRow
  },
  props: {
    config: {
      type: Object,
      required: true
    },
    category: {
      type: Object,
      default: null
    },
    index: {
      type: Number,
      required: true
    },
    /** the identifier has been saved: scripts on the website may use it */
    fixed: {
      type: Boolean,
      required: true
    },
    languages: {
      type: Array,
      required: true
    },
    names: {
      type: Object,
      required: true
    },
    mayEditCode: {
      type: Boolean,
      required: true
    },
    mayRemoveCode: {
      type: Boolean,
      required: true
    },
    codeDelivered: {
      type: Boolean,
      required: true
    }
  },
  emits: ['close', 'apply', 'remove', 'changed'],
  data() {
    return {
      copy: null,
      before: '',
      idError: ''
    };
  },
  computed: {
    changed() {
      return this.copy !== null && JSON.stringify(this.copy) !== this.before;
    },
    hasServices() {
      const {
        category
      } = this;
      return !!category && this.config.services.some(s => s.category === category.id);
    },
    suggestedId() {
      const name = this.copy ? categoryName(this.copy, this.config.defaultLanguage) : '';
      return newId(name, this.config, 'category');
    }
  },
  watch: {
    category: {
      immediate: true,
      handler(category) {
        this.copy = category ? clone(category) : null;
        this.before = JSON.stringify(this.copy);
        this.idError = '';
      }
    },
    changed(changed) {
      this.$emit('changed', changed);
    },
    'copy.id': function forgetError() {
      this.idError = '';
    }
  },
  methods: {
    tr: tr,
    apply() {
      if (!this.copy) {
        return;
      }
      const id = this.copy.id || this.suggestedId;
      const broken = this.fixed ? '' : idRule(id, this.config, 'categories', this.index);
      if (broken) {
        this.idError = tr(`Rule_${broken}`);
        this.$refs.fold.open = true;
        this.$nextTick(() => this.$refs.identifier.focus());
        return;
      }
      this.$emit('apply', Object.assign(Object.assign({}, clone(this.copy)), {}, {
        id
      }));
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/CategoryPanel.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/CategoryPanel.vue



CategoryPanelvue_type_script_lang_ts.render = CategoryPanelvue_type_template_id_652c44d9_render

/* harmony default export */ var CategoryPanel = (CategoryPanelvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/ConfirmDialog.vue?vue&type=template&id=9d0ad23e

const ConfirmDialogvue_type_template_id_9d0ad23e_hoisted_1 = {
  class: "ui-confirm fwcc-confirm"
};
const ConfirmDialogvue_type_template_id_9d0ad23e_hoisted_2 = {
  key: 0
};
const ConfirmDialogvue_type_template_id_9d0ad23e_hoisted_3 = ["value"];
const ConfirmDialogvue_type_template_id_9d0ad23e_hoisted_4 = ["value"];
function ConfirmDialogvue_type_template_id_9d0ad23e_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_MatomoDialog = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("MatomoDialog");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_MatomoDialog, {
    "model-value": _ctx.open,
    "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.open = $event),
    onYes: _cache[1] || (_cache[1] = $event => _ctx.agreed = true),
    onCloseEnd: _ctx.answer
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", ConfirmDialogvue_type_template_id_9d0ad23e_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h2", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.shown.question), 1), _ctx.shown.text ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", ConfirmDialogvue_type_template_id_9d0ad23e_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.shown.text), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      role: "yes",
      type: "button",
      value: _ctx.shown.yes
    }, null, 8, ConfirmDialogvue_type_template_id_9d0ad23e_hoisted_3), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      role: "no",
      type: "button",
      value: _ctx.tr('UiCancel')
    }, null, 8, ConfirmDialogvue_type_template_id_9d0ad23e_hoisted_4)])]),
    _: 1
  }, 8, ["model-value", "onCloseEnd"]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/ConfirmDialog.vue?vue&type=template&id=9d0ad23e

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/ConfirmDialog.vue?vue&type=script&lang=ts



/** how the open question is closed */
let closing = null;
/** Closes the open question without a yes. One that fades out counts; false: there is none. */
function closeQuestion() {
  if (closing) {
    closing();
  }
  return closing !== null;
}
/* harmony default export */ var ConfirmDialogvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    MatomoDialog: external_CoreHome_["MatomoDialog"]
  },
  props: {
    /** empty: closed */
    question: {
      type: String,
      required: true
    },
    text: {
      type: String,
      default: ''
    },
    yes: {
      type: String,
      required: true
    }
  },
  emits: ['yes', 'close'],
  data() {
    return {
      open: false,
      agreed: false,
      shown: {
        question: '',
        text: '',
        yes: ''
      }
    };
  },
  watch: {
    question(question) {
      if (!question) {
        this.open = false;
        return;
      }
      this.agreed = false;
      this.shown = {
        question,
        text: this.text,
        yes: this.yes
      };
      this.$nextTick(() => {
        this.open = this.question !== '';
        if (this.open) {
          closing = this.shut;
        }
      });
    }
  },
  beforeUnmount() {
    this.forget();
  },
  methods: {
    tr: tr,
    shut() {
      this.open = false;
    },
    forget() {
      if (closing === this.shut) {
        closing = null;
      }
    },
    answer() {
      this.forget();
      const {
        agreed
      } = this;
      this.agreed = false;
      this.$emit(agreed ? 'yes' : 'close');
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/ConfirmDialog.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/ConfirmDialog.vue



ConfirmDialogvue_type_script_lang_ts.render = ConfirmDialogvue_type_template_id_9d0ad23e_render

/* harmony default export */ var ConfirmDialog = (ConfirmDialogvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/DesignTab.vue?vue&type=template&id=05eb9eb0

const DesignTabvue_type_template_id_05eb9eb0_hoisted_1 = {
  class: "fwcc-tab"
};
const DesignTabvue_type_template_id_05eb9eb0_hoisted_2 = {
  class: "fwcc-colors"
};
const DesignTabvue_type_template_id_05eb9eb0_hoisted_3 = {
  class: "fwcc-color"
};
const DesignTabvue_type_template_id_05eb9eb0_hoisted_4 = ["value", "aria-label", "onInput"];
const DesignTabvue_type_template_id_05eb9eb0_hoisted_5 = ["id", "onUpdate:modelValue"];
const DesignTabvue_type_template_id_05eb9eb0_hoisted_6 = {
  class: "fwcc-grid"
};
const DesignTabvue_type_template_id_05eb9eb0_hoisted_7 = ["id"];
const DesignTabvue_type_template_id_05eb9eb0_hoisted_8 = ["id"];
function DesignTabvue_type_template_id_05eb9eb0_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_SegmentedSwitch = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SegmentedSwitch");
  const _component_FormRow = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FormRow");
  const _component_CheckBox = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("CheckBox");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", DesignTabvue_type_template_id_05eb9eb0_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
    label: _ctx.tr('UiLayout'),
    path: "design.layout",
    group: "",
    wide: ""
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_SegmentedSwitch, {
      modelValue: _ctx.design.layout,
      "onUpdate:modelValue": [_cache[0] || (_cache[0] = $event => _ctx.design.layout = $event), _ctx.fitPosition],
      label: _ctx.tr('UiLayout'),
      options: _ctx.options('UiLayout', ['box', 'bar', 'dialog'])
    }, null, 8, ["modelValue", "label", "options", "onUpdate:modelValue"])]),
    _: 1
  }, 8, ["label"]), _ctx.positions.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_FormRow, {
    key: 0,
    label: _ctx.tr('UiPosition'),
    path: "design.position",
    group: "",
    wide: ""
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_SegmentedSwitch, {
      modelValue: _ctx.design.position,
      "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => _ctx.design.position = $event),
      label: _ctx.tr('UiPosition'),
      options: _ctx.options('UiPosition', _ctx.positions)
    }, null, 8, ["modelValue", "label", "options"])]),
    _: 1
  }, 8, ["label"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.design.layout === 'bar' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_CheckBox, {
    key: 1,
    modelValue: _ctx.design.compact,
    "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => _ctx.design.compact = $event),
    label: _ctx.tr('UiCompact'),
    help: _ctx.tr('UiCompactHelp')
  }, null, 8, ["modelValue", "label", "help"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
    label: _ctx.tr('UiColorMode'),
    help: _ctx.tr('UiColorModeHelp'),
    path: "design.colorMode",
    group: "",
    wide: ""
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_SegmentedSwitch, {
      modelValue: _ctx.design.colorMode,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => _ctx.design.colorMode = $event),
      label: _ctx.tr('UiColorMode'),
      options: _ctx.options('UiColorMode', ['auto', 'light', 'dark'])
    }, null, 8, ["modelValue", "label", "options"])]),
    _: 1
  }, 8, ["label", "help"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DesignTabvue_type_template_id_05eb9eb0_hoisted_2, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.modes, mode => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("fieldset", {
      key: mode
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("legend", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`UiColors_${mode}`)), 1), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.colors, name => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_FormRow, {
        key: name,
        label: _ctx.tr(`UiColor_${name}`),
        path: `design.${mode}.${name}`
      }, {
        default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
          id
        }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", DesignTabvue_type_template_id_05eb9eb0_hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
          type: "color",
          value: _ctx.design[mode][name],
          "aria-label": _ctx.tr(`UiColor_${name}`),
          onInput: $event => _ctx.design[mode][name] = _ctx.valueOf($event)
        }, null, 40, DesignTabvue_type_template_id_05eb9eb0_hoisted_4), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
          id: id,
          "onUpdate:modelValue": $event => _ctx.design[mode][name] = $event,
          type: "text",
          maxlength: "7",
          size: "8",
          class: "browser-default fwcc-input"
        }, null, 8, DesignTabvue_type_template_id_05eb9eb0_hoisted_5), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.design[mode][name], void 0, {
          trim: true
        }]])])]),
        _: 2
      }, 1032, ["label", "path"]);
    }), 128))]);
  }), 128))]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DesignTabvue_type_template_id_05eb9eb0_hoisted_6, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
    label: _ctx.tr('UiRadius'),
    path: "design.radius"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
      id
    }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      id: id,
      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => _ctx.design.radius = $event),
      type: "number",
      min: "0",
      max: "32",
      class: "browser-default fwcc-input"
    }, null, 8, DesignTabvue_type_template_id_05eb9eb0_hoisted_7), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.design.radius, void 0, {
      number: true
    }]])]),
    _: 1
  }, 8, ["label"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
    label: _ctx.tr('UiFontSize'),
    path: "design.fontSize"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
      id
    }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      id: id,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => _ctx.design.fontSize = $event),
      type: "number",
      min: "12",
      max: "22",
      class: "browser-default fwcc-input"
    }, null, 8, DesignTabvue_type_template_id_05eb9eb0_hoisted_8), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.design.fontSize, void 0, {
      number: true
    }]])]),
    _: 1
  }, 8, ["label"])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
    label: _ctx.tr('UiReopen'),
    help: _ctx.tr('UiReopenHelp'),
    path: "design.reopen",
    group: "",
    wide: ""
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_SegmentedSwitch, {
      modelValue: _ctx.design.reopen,
      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => _ctx.design.reopen = $event),
      label: _ctx.tr('UiReopen'),
      options: _ctx.options('UiReopen', ['icon', 'link'])
    }, null, 8, ["modelValue", "label", "options"])]),
    _: 1
  }, 8, ["label", "help"]), _ctx.design.reopen === 'icon' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_FormRow, {
    key: 2,
    label: _ctx.tr('UiReopenSide'),
    path: "design.reopenSide",
    group: "",
    wide: ""
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_SegmentedSwitch, {
      modelValue: _ctx.design.reopenSide,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => _ctx.design.reopenSide = $event),
      label: _ctx.tr('UiReopenSide'),
      options: _ctx.options('UiPosition', ['left', 'right'])
    }, null, 8, ["modelValue", "label", "options"])]),
    _: 1
  }, 8, ["label"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CheckBox, {
    modelValue: _ctx.design.closeButton,
    "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => _ctx.design.closeButton = $event),
    label: _ctx.tr('UiCloseButton'),
    help: _ctx.tr('UiCloseButtonHelp')
  }, null, 8, ["modelValue", "label", "help"])]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/DesignTab.vue?vue&type=template&id=05eb9eb0

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/SegmentedSwitch.vue?vue&type=template&id=5b0b73a4

const SegmentedSwitchvue_type_template_id_5b0b73a4_hoisted_1 = ["aria-label"];
const SegmentedSwitchvue_type_template_id_5b0b73a4_hoisted_2 = ["aria-checked", "tabindex", "disabled", "title", "onClick"];
function SegmentedSwitchvue_type_template_id_5b0b73a4_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    class: "fwcc-segmented",
    role: "radiogroup",
    tabindex: "-1",
    "aria-label": _ctx.label,
    onKeydown: _cache[0] || (_cache[0] = (...args) => _ctx.onKey && _ctx.onKey(...args))
  }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.options, (option, i) => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: option.value,
      type: "button",
      role: "radio",
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcc-segmented__option", {
        'fwcc-segmented__option--active': option.value === _ctx.modelValue,
        'fwcc-segmented__option--disabled': !!option.disabled
      }]),
      "aria-checked": option.value === _ctx.modelValue ? 'true' : 'false',
      tabindex: i === _ctx.activeIndex ? 0 : -1,
      disabled: !!option.disabled,
      title: option.title || option.label,
      onClick: $event => _ctx.choose(i)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(option.label), 11, SegmentedSwitchvue_type_template_id_5b0b73a4_hoisted_2);
  }), 128))], 40, SegmentedSwitchvue_type_template_id_5b0b73a4_hoisted_1);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/SegmentedSwitch.vue?vue&type=template&id=5b0b73a4

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/SegmentedSwitch.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

/**
 * A radio group, the chosen option filled. Tab reaches the chosen option; the arrow keys (around
 * the ends), Home and End choose another one that is not disabled.
 */
/* harmony default export */ var SegmentedSwitchvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    options: {
      type: Array,
      required: true
    },
    modelValue: {
      type: String,
      required: true
    },
    label: {
      type: String,
      required: true
    }
  },
  emits: ['update:modelValue'],
  computed: {
    /** the chosen option, else the first that can be chosen (so Tab still reaches the group) */
    activeIndex() {
      const chosen = this.options.findIndex(o => o.value === this.modelValue);
      if (chosen >= 0) {
        return chosen;
      }
      return Math.max(0, this.options.findIndex(o => !o.disabled));
    }
  },
  methods: {
    choose(index) {
      const option = this.options[index];
      // the chosen one again is no change (an arrow key with every other option disabled)
      if (option && !option.disabled && option.value !== this.modelValue) {
        this.$emit('update:modelValue', option.value);
      }
    },
    /** the next option to choose from index in direction step (1 or -1), around the ends */
    nextEnabled(index, step) {
      const count = this.options.length;
      for (let n = 1; n <= count; n += 1) {
        const i = (index + step * n + count * n) % count;
        if (!this.options[i].disabled) {
          return i;
        }
      }
      return index;
    },
    onKey(event) {
      const forward = this.nextEnabled(this.activeIndex, 1);
      const back = this.nextEnabled(this.activeIndex, -1);
      const moves = {
        ArrowRight: forward,
        ArrowDown: forward,
        ArrowLeft: back,
        ArrowUp: back,
        Home: this.nextEnabled(this.options.length - 1, 1),
        End: this.nextEnabled(0, -1)
      };
      const next = moves[event.key];
      if (next === undefined) {
        return;
      }
      event.preventDefault();
      this.choose(next);
      // from the DOM: Vue does not promise the order of refs collected in a v-for
      const group = event.currentTarget;
      const option = group ? group.querySelectorAll('button')[next] : undefined;
      if (option) {
        option.focus();
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/SegmentedSwitch.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/SegmentedSwitch.vue



SegmentedSwitchvue_type_script_lang_ts.render = SegmentedSwitchvue_type_template_id_5b0b73a4_render

/* harmony default export */ var SegmentedSwitch = (SegmentedSwitchvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/DesignTab.vue?vue&type=script&lang=ts






const POSITIONS = {
  box: ['left', 'right'],
  bar: ['top', 'bottom'],
  dialog: []
};
/* harmony default export */ var DesignTabvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    CheckBox: CheckBox,
    FormRow: FormRow,
    SegmentedSwitch: SegmentedSwitch
  },
  props: {
    config: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      colors: COLORS
    };
  },
  computed: {
    design() {
      return this.config.design;
    },
    positions() {
      return POSITIONS[this.design.layout] || [];
    },
    modes() {
      const {
        colorMode
      } = this.design;
      if (colorMode === 'auto') {
        return ['light', 'dark'];
      }
      return [colorMode];
    }
  },
  methods: {
    tr: tr,
    valueOf: text_valueOf,
    options(key, values) {
      return values.map(value => ({
        value,
        label: tr(`${key}_${value}`)
      }));
    },
    fitPosition() {
      const allowed = this.positions;
      if (allowed.length && allowed.indexOf(this.design.position) < 0) {
        this.design.position = allowed[allowed.length - 1];
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/DesignTab.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/DesignTab.vue



DesignTabvue_type_script_lang_ts.render = DesignTabvue_type_template_id_05eb9eb0_render

/* harmony default export */ var DesignTab = (DesignTabvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/EmbedTab.vue?vue&type=template&id=3332a7a8

const EmbedTabvue_type_template_id_3332a7a8_hoisted_1 = {
  class: "fwcc-tab"
};
const EmbedTabvue_type_template_id_3332a7a8_hoisted_2 = {
  key: 0,
  class: "fwcc-note is-error",
  role: "alert"
};
const EmbedTabvue_type_template_id_3332a7a8_hoisted_3 = {
  key: 1,
  class: "fwcc-note"
};
const EmbedTabvue_type_template_id_3332a7a8_hoisted_4 = {
  class: "fwcc-note"
};
const EmbedTabvue_type_template_id_3332a7a8_hoisted_5 = {
  key: 0
};
const EmbedTabvue_type_template_id_3332a7a8_hoisted_6 = {
  key: 1
};
const EmbedTabvue_type_template_id_3332a7a8_hoisted_7 = {
  key: 2
};
const EmbedTabvue_type_template_id_3332a7a8_hoisted_8 = {
  key: 0,
  class: "fwcc-note"
};
const EmbedTabvue_type_template_id_3332a7a8_hoisted_9 = {
  class: "fwcc-fold"
};
const EmbedTabvue_type_template_id_3332a7a8_hoisted_10 = ["id"];
const EmbedTabvue_type_template_id_3332a7a8_hoisted_11 = ["label"];
const EmbedTabvue_type_template_id_3332a7a8_hoisted_12 = ["value"];
const EmbedTabvue_type_template_id_3332a7a8_hoisted_13 = ["label"];
const EmbedTabvue_type_template_id_3332a7a8_hoisted_14 = ["value"];
const EmbedTabvue_type_template_id_3332a7a8_hoisted_15 = {
  class: "fwcc-fold"
};
const EmbedTabvue_type_template_id_3332a7a8_hoisted_16 = {
  class: "fwcc-fold"
};
const EmbedTabvue_type_template_id_3332a7a8_hoisted_17 = {
  class: "fwcc-note"
};
function EmbedTabvue_type_template_id_3332a7a8_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_PrivacyText = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PrivacyText");
  const _component_SegmentedSwitch = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SegmentedSwitch");
  const _component_CopyBlock = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("CopyBlock");
  const _component_WebsiteCheck = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("WebsiteCheck");
  const _component_FormRow = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FormRow");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", EmbedTabvue_type_template_id_3332a7a8_hoisted_1, [_ctx.error ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", EmbedTabvue_type_template_id_3332a7a8_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.besideRetry(_ctx.error)) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwcc-link",
    onClick: _cache[0] || (_cache[0] = (...args) => _ctx.load && _ctx.load(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiTryAgain')), 1)])) : !_ctx.code ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", EmbedTabvue_type_template_id_3332a7a8_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiLoading')), 1)) : !_ctx.code.published ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 2
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", EmbedTabvue_type_template_id_3332a7a8_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiEmbedNotPublished')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_PrivacyText, {
    banner: _ctx.banner,
    language: _ctx.config.defaultLanguage
  }, null, 8, ["banner", "language"])], 64)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 3
  }, [_ctx.tagManager ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", EmbedTabvue_type_template_id_3332a7a8_hoisted_5, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiEmbedWay')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_SegmentedSwitch, {
    modelValue: _ctx.way,
    "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => _ctx.way = $event),
    label: _ctx.tr('UiEmbedWay'),
    options: _ctx.ways
  }, null, 8, ["modelValue", "label", "options"])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.way === 'tagManager' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", EmbedTabvue_type_template_id_3332a7a8_hoisted_6, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ol", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("li", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiTagManager1')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("li", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiTagManager2')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("li", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiTagManager3')), 1)])])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", EmbedTabvue_type_template_id_3332a7a8_hoisted_7, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiEmbedTitle')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiEmbedInline')), 1), _ctx.code.sinceVersion > 1 && !_ctx.told ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", EmbedTabvue_type_template_id_3332a7a8_hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiEmbedSince', _ctx.code.sinceVersion)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CopyBlock, {
    code: _ctx.code.inline,
    label: _ctx.tr('UiEmbedTitle')
  }, null, 8, ["code", "label"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("details", EmbedTabvue_type_template_id_3332a7a8_hoisted_9, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("summary", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiEmbedScriptTitle')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiEmbedScript')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CopyBlock, {
    code: _ctx.code.script,
    label: _ctx.tr('UiEmbedScriptTitle')
  }, null, 8, ["code", "label"])])])), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_WebsiteCheck, {
    banner: _ctx.banner,
    config: _ctx.config,
    check: _ctx.check,
    templates: _ctx.templates,
    targets: _ctx.waiting,
    onAdd: _cache[2] || (_cache[2] = $event => _ctx.$emit('add', $event)),
    onGo: _cache[3] || (_cache[3] = $event => _ctx.$emit('go', $event)),
    onMark: _ctx.showMarking
  }, null, 8, ["banner", "config", "check", "templates", "targets", "onMark"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("section", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", {
    ref: "marking",
    tabindex: "-1"
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiBlockTitle')), 513), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.targets.length ? 'UiBlockIntro' : 'UiBlockNothing')) + " ", 1), _ctx.config.matomo.mode !== 'off' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiBlockMatomo')), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), _ctx.targets.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_FormRow, {
    key: 0,
    label: _ctx.tr('UiBlockFor')
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
      id
    }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
      id: id,
      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => _ctx.target = $event),
      class: "browser-default fwcc-input"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("optgroup", {
      label: _ctx.tr('UiServices')
    }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.targets, service => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("option", {
        key: service.id,
        value: service.id
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.serviceName(service, _ctx.language)), 9, EmbedTabvue_type_template_id_3332a7a8_hoisted_12);
    }), 128))], 8, EmbedTabvue_type_template_id_3332a7a8_hoisted_11), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("optgroup", {
      label: _ctx.tr('UiCategories')
    }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.config.categories, category => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("option", {
        key: category.id,
        value: category.id
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.categoryName(category, _ctx.language)), 9, EmbedTabvue_type_template_id_3332a7a8_hoisted_14);
    }), 128))], 8, EmbedTabvue_type_template_id_3332a7a8_hoisted_13)], 8, EmbedTabvue_type_template_id_3332a7a8_hoisted_10), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelSelect"], _ctx.target]])]),
    _: 1
  }, 8, ["label"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.targets.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 1
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiBlockScript')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CopyBlock, {
    code: _ctx.scriptExample,
    label: _ctx.tr('UiBlockScript')
  }, null, 8, ["code", "label"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiBlockIframe')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CopyBlock, {
    code: _ctx.iframeExample,
    label: _ctx.tr('UiBlockIframe')
  }, null, 8, ["code", "label"])], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("section", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiFooterTitle')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiFooterText')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CopyBlock, {
    code: _ctx.footerExample,
    label: _ctx.tr('UiFooterTitle')
  }, null, 8, ["code", "label"])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_PrivacyText, {
    banner: _ctx.banner,
    language: _ctx.config.defaultLanguage
  }, null, 8, ["banner", "language"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("details", EmbedTabvue_type_template_id_3332a7a8_hoisted_15, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("summary", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiAppsTitle')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiAppsText')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiAppsServer')), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("details", EmbedTabvue_type_template_id_3332a7a8_hoisted_16, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("summary", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiJsTitle')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiJsText')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CopyBlock, {
    code: _ctx.jsExample,
    label: _ctx.tr('UiJsTitle')
  }, null, 8, ["code", "label"])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", EmbedTabvue_type_template_id_3332a7a8_hoisted_17, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiLimits')), 1)], 64))]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/EmbedTab.vue?vue&type=template&id=3332a7a8

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/CopyBlock.vue?vue&type=template&id=0350587a

const CopyBlockvue_type_template_id_0350587a_hoisted_1 = {
  class: "fwcc-copy"
};
const CopyBlockvue_type_template_id_0350587a_hoisted_2 = ["aria-label"];
const CopyBlockvue_type_template_id_0350587a_hoisted_3 = ["lang"];
const CopyBlockvue_type_template_id_0350587a_hoisted_4 = ["disabled"];
const CopyBlockvue_type_template_id_0350587a_hoisted_5 = {
  class: "fwcc-sr",
  role: "status"
};
const CopyBlockvue_type_template_id_0350587a_hoisted_6 = {
  key: 0,
  class: "fwcc-row__problem",
  role: "alert"
};
function CopyBlockvue_type_template_id_0350587a_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CopyBlockvue_type_template_id_0350587a_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("pre", {
    class: "fwcc-copy__code",
    tabindex: "0",
    "aria-label": _ctx.label
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("code", {
    lang: _ctx.language || undefined
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "default", {}, () => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.code), 1)])], 8, CopyBlockvue_type_template_id_0350587a_hoisted_3)], 8, CopyBlockvue_type_template_id_0350587a_hoisted_2), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn btn-outline fwcc-copy__button",
    disabled: _ctx.disabled,
    onClick: _cache[0] || (_cache[0] = (...args) => _ctx.copy && _ctx.copy(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.done ? 'UiCopied' : 'UiCopy')), 9, CopyBlockvue_type_template_id_0350587a_hoisted_4), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", CopyBlockvue_type_template_id_0350587a_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.done ? _ctx.tr('UiCopied') : ''), 1), _ctx.failed ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", CopyBlockvue_type_template_id_0350587a_hoisted_6, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCopyFailed')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/CopyBlock.vue?vue&type=template&id=0350587a

// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/clipboard.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
/** Puts the text into the clipboard; false: the browser does not allow it here. */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    // no clipboard on http pages or without the permission: the old way
    const focused = document.activeElement;
    const field = document.createElement('textarea');
    field.value = text;
    field.style.position = 'fixed';
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand('copy');
    field.remove();
    if (focused) {
      focused.focus();
    }
    return copied;
  }
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/CopyBlock.vue?vue&type=script&lang=ts



/* harmony default export */ var CopyBlockvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    code: {
      type: String,
      required: true
    },
    label: {
      type: String,
      required: true
    },
    /** of a text in words, where it is not the one of the page */
    language: {
      type: String,
      default: ''
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      done: false,
      failed: false
    };
  },
  methods: {
    tr: tr,
    async copy() {
      const copied = await copyText(this.code);
      this.done = copied;
      this.failed = !copied;
      window.setTimeout(() => {
        this.done = false;
      }, 2500);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/CopyBlock.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/CopyBlock.vue



CopyBlockvue_type_script_lang_ts.render = CopyBlockvue_type_template_id_0350587a_render

/* harmony default export */ var CopyBlock = (CopyBlockvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/PrivacyText.vue?vue&type=template&id=2ab28838

const PrivacyTextvue_type_template_id_2ab28838_hoisted_1 = {
  class: "fwcc-privacy"
};
const PrivacyTextvue_type_template_id_2ab28838_hoisted_2 = ["id"];
const PrivacyTextvue_type_template_id_2ab28838_hoisted_3 = ["value", "lang"];
const PrivacyTextvue_type_template_id_2ab28838_hoisted_4 = {
  key: 0,
  class: "fwcc-note is-error",
  role: "alert"
};
const PrivacyTextvue_type_template_id_2ab28838_hoisted_5 = {
  key: 1,
  class: "fwcc-note"
};
const PrivacyTextvue_type_template_id_2ab28838_hoisted_6 = {
  key: 0,
  class: "fwcc-muted"
};
const PrivacyTextvue_type_template_id_2ab28838_hoisted_7 = {
  key: 0
};
function PrivacyTextvue_type_template_id_2ab28838_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_FormRow = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FormRow");
  const _component_SegmentedSwitch = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SegmentedSwitch");
  const _component_CopyBlock = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("CopyBlock");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", PrivacyTextvue_type_template_id_2ab28838_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiPrivacyTitle')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiPrivacyIntro')) + " ", 1), _ctx.banner.hasChanges ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiPrivacyDraft')), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
    label: _ctx.tr('UiLanguage')
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
      id
    }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
      id: id,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.chosen = $event),
      class: "browser-default fwcc-input",
      onChange: _cache[1] || (_cache[1] = (...args) => _ctx.load && _ctx.load(...args))
    }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.names, (name, code) => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("option", {
        key: code,
        value: code,
        lang: code
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(name), 9, PrivacyTextvue_type_template_id_2ab28838_hoisted_3);
    }), 128))], 40, PrivacyTextvue_type_template_id_2ab28838_hoisted_2), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelSelect"], _ctx.chosen]])]),
    _: 1
  }, 8, ["label"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
    group: "",
    label: _ctx.tr('UiPrivacyFormat')
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_SegmentedSwitch, {
      modelValue: _ctx.format,
      "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => _ctx.format = $event),
      label: _ctx.tr('UiPrivacyFormat'),
      options: _ctx.formats,
      class: "fwcc-segmented--short"
    }, null, 8, ["modelValue", "label", "options"])]),
    _: 1
  }, 8, ["label"]), _ctx.error ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", PrivacyTextvue_type_template_id_2ab28838_hoisted_4, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.besideRetry(_ctx.error)) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwcc-link",
    onClick: _cache[3] || (_cache[3] = (...args) => _ctx.load && _ctx.load(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiTryAgain')), 1)])) : !_ctx.sample ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", PrivacyTextvue_type_template_id_2ab28838_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiLoading')), 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 2
  }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.sample.notes, (note, i) => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", {
      key: note,
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(i ? 'fwcc-muted' : 'fwcc-note is-warn')
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(note), 3);
  }), 128)), _ctx.format === 'text' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", PrivacyTextvue_type_template_id_2ab28838_hoisted_6, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiPrivacyLink')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CopyBlock, {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcc-copy--whole", {
      'fwcc-copy--prose': _ctx.format === 'text',
      'is-old': _ctx.isLoading
    }]),
    code: _ctx.shown,
    disabled: _ctx.isLoading,
    label: _ctx.tr('UiPrivacyTitle'),
    language: _ctx.sample.language
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.pieces, (piece, i) => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
        key: i
      }, [i % 2 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("mark", PrivacyTextvue_type_template_id_2ab28838_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(piece), 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
        key: 1
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(piece), 1)], 64))], 64);
    }), 128))]),
    _: 1
  }, 8, ["class", "code", "disabled", "label", "language"])], 64))]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/PrivacyText.vue?vue&type=template&id=2ab28838

// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/api.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */



const PLUGIN = 'FeinwerkConsentControl';
/** the page shows an error where it belongs */
const OPTIONS = {
  createErrorNotification: false
};
/**
 * Matomo's helper never answers when the connection breaks (status 0) or the session has ended (it
 * reloads the page, and whoever has work to save may stay): the page would wait for ever, with its
 * buttons locked. The request itself, the newest in Matomo's queue, tells it.
 */
function heard(answer) {
  const queue = window.globalAjaxQueue || [];
  const request = queue[queue.length - 1];
  return new Promise((resolve, reject) => {
    answer.then(resolve, reject);
    if (request && request.fail) {
      request.fail(xhr => {
        if (xhr.status === 0 || xhr.getResponseHeader('X-Matomo-Session-Timed-Out') === '1') {
          reject(new Error()); // without a message: the page has its own words
        }
      });
    }
  });
}
function api_read(method, params) {
  return heard(external_CoreHome_["AjaxHelper"].fetch(Object.assign({
    method: `${PLUGIN}.${method}`,
    filter_limit: -1
  }, params), OPTIONS));
}
function write(method, idSite, params) {
  return heard(external_CoreHome_["AjaxHelper"].post({
    method: `${PLUGIN}.${method}`,
    idSite
  }, params, OPTIONS));
}
function api_banner(answer) {
  return answer.then(b => Object.assign(Object.assign({}, b), {}, {
    config: fromServer(b.config)
  }));
}
const api = {
  siteName(idSite) {
    return heard(external_CoreHome_["AjaxHelper"].fetch({
      method: 'SitesManager.getSiteFromId',
      idSite
    }, OPTIONS)).then(site => plain(site.name));
  },
  banners(idSite) {
    return api_read('getBanners', {
      idSite
    });
  },
  banner(idSite, idBanner) {
    return api_banner(api_read('getBanner', {
      idSite,
      idBanner
    }));
  },
  create(idSite, name, languages, owner) {
    return api_banner(write('createBanner', idSite, Object.assign({
      name,
      languages: languages.join(',')
    }, owner)));
  },
  save(b, config, name) {
    return api_banner(write('updateDraft', b.idSite, {
      idBanner: b.idBanner,
      config: JSON.stringify(config),
      draftRevision: b.draftRevision,
      name
    }));
  },
  check(b, config) {
    return write('checkDraft', b.idSite, {
      idBanner: b.idBanner,
      config: JSON.stringify(config)
    });
  },
  publish(b, askAgain, note) {
    return api_banner(write('publishBanner', b.idSite, {
      idBanner: b.idBanner,
      draftRevision: b.draftRevision,
      confirmed: 1,
      askAgain: askAgain ? 1 : 0,
      note
    }));
  },
  unpublish(b) {
    return api_banner(write('unpublishBanner', b.idSite, {
      idBanner: b.idBanner
    }));
  },
  remove(b) {
    return write('deleteBanner', b.idSite, {
      idBanner: b.idBanner
    });
  },
  versions(b) {
    return api_read('getVersions', {
      idSite: b.idSite,
      idBanner: b.idBanner
    });
  },
  wording(b, version) {
    return api_read('getVersionWording', {
      idSite: b.idSite,
      idBanner: b.idBanner,
      version
    });
  },
  restore(b, version) {
    return api_banner(write('restoreVersion', b.idSite, {
      idBanner: b.idBanner,
      version,
      draftRevision: b.draftRevision
    }));
  },
  serviceTemplates(idSite, languages) {
    return api_read('getServiceTemplates', {
      idSite,
      languages: languages.join(',')
    });
  },
  textTemplates(idSite, languages) {
    return api_read('getTextTemplates', {
      idSite,
      languages: languages.join(',')
    });
  },
  regions(idSite) {
    return api_read('getRegions', {
      idSite
    });
  },
  embedCode(b) {
    return api_read('getEmbedCode', {
      idSite: b.idSite,
      idBanner: b.idBanner
    });
  },
  /**
   * a sign for a check in the browser, which tells its findings to this page; POST: it stays out of
   * the addresses in the server's log
   */
  websiteCheck(b) {
    return write('createWebsiteCheck', b.idSite, {
      idBanner: b.idBanner,
      openedFrom: window.location.origin
    });
  },
  /** textLanguage: one of the five with a template */
  privacyText(b, textLanguage) {
    return api_read('getPrivacyText', {
      idSite: b.idSite,
      idBanner: b.idBanner,
      textLanguage
    });
  },
  counts(b) {
    return api_read('getDecisionCounts', {
      idSite: b.idSite,
      idBanner: b.idBanner
    });
  },
  /** from: first day, YYYY-MM-DD; id: only the records with this ID, empty for all */
  decisions(b, id, limit, offset, from) {
    return api_read('getDecisions', {
      idSite: b.idSite,
      idBanner: b.idBanner,
      id,
      limit,
      offset,
      from
    });
  },
  /** sent: it has arrived; else reason says why not: off, wait, full, email or failed */
  report(idSite, report) {
    return write('sendReport', idSite, report);
  },
  deleteDecisions(b, id) {
    return write('deleteDecisions', b.idSite, {
      idBanner: b.idBanner,
      id
    });
  }
};
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/PrivacyText.vue?vue&type=script&lang=ts






/** the languages with a template, each by its own name */
const NAMES = {
  de: 'Deutsch',
  en: 'English',
  fr: 'Français',
  es: 'Español',
  it: 'Italiano'
};
/* harmony default export */ var PrivacyTextvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    CopyBlock: CopyBlock,
    FormRow: FormRow,
    SegmentedSwitch: SegmentedSwitch
  },
  props: {
    banner: {
      type: Object,
      required: true
    },
    /** the first one of the website: the text goes there */
    language: {
      type: String,
      required: true
    }
  },
  data() {
    const own = this.language.slice(0, 2);
    return {
      names: NAMES,
      chosen: NAMES[own] ? own : 'en',
      format: 'text',
      sample: null,
      error: '',
      isLoading: false,
      asked: 0
    };
  },
  computed: {
    shown() {
      const {
        text,
        html
      } = this.sample;
      return this.format === 'html' ? html : text;
    },
    /** every second one is a gap that the owner of the website has to fill, in square brackets */
    pieces() {
      return this.shown.split(/(\[[^\]]*\])/);
    },
    formats() {
      return ['text', 'html'].map(value => ({
        value,
        label: tr(`UiPrivacyFormat_${value}`)
      }));
    }
  },
  watch: {
    // saved again: the text may say something else now
    'banner.draftRevision': 'load'
  },
  created() {
    this.load();
  },
  methods: {
    besideRetry: besideRetry,
    tr: tr,
    async load() {
      this.asked += 1;
      const {
        asked
      } = this;
      this.error = '';
      this.isLoading = true; // the old text stays, so that nothing jumps, but cannot be copied
      try {
        const sample = await api.privacyText(this.banner, this.chosen);
        if (asked === this.asked) {
          this.sample = sample;
          this.isLoading = false;
        }
      } catch (e) {
        if (asked === this.asked) {
          this.error = errorText(e);
        }
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/PrivacyText.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/PrivacyText.vue



PrivacyTextvue_type_script_lang_ts.render = PrivacyTextvue_type_template_id_2ab28838_render

/* harmony default export */ var PrivacyText = (PrivacyTextvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/WebsiteCheck.vue?vue&type=template&id=736c46b3

const WebsiteCheckvue_type_template_id_736c46b3_hoisted_1 = {
  ref: "section",
  class: "fwcc-website"
};
const WebsiteCheckvue_type_template_id_736c46b3_hoisted_2 = {
  class: "fwcc-note"
};
const WebsiteCheckvue_type_template_id_736c46b3_hoisted_3 = {
  class: "fwcc-website__start"
};
const WebsiteCheckvue_type_template_id_736c46b3_hoisted_4 = ["id", "list"];
const WebsiteCheckvue_type_template_id_736c46b3_hoisted_5 = ["id"];
const WebsiteCheckvue_type_template_id_736c46b3_hoisted_6 = ["value"];
const WebsiteCheckvue_type_template_id_736c46b3_hoisted_7 = {
  key: 0,
  class: "fwcc-note is-error",
  role: "alert"
};
const WebsiteCheckvue_type_template_id_736c46b3_hoisted_8 = {
  class: "fwcc-website__state",
  role: "status"
};
const WebsiteCheckvue_type_template_id_736c46b3_hoisted_9 = {
  key: 0,
  class: "fwcc-note"
};
const WebsiteCheckvue_type_template_id_736c46b3_hoisted_10 = {
  key: 1,
  class: "fwcc-note is-warn"
};
const WebsiteCheckvue_type_template_id_736c46b3_hoisted_11 = {
  key: 2,
  class: "fwcc-note is-ok"
};
const WebsiteCheckvue_type_template_id_736c46b3_hoisted_12 = {
  key: 3
};
const WebsiteCheckvue_type_template_id_736c46b3_hoisted_13 = {
  key: 4,
  class: "fwcc-findings"
};
const WebsiteCheckvue_type_template_id_736c46b3_hoisted_14 = {
  key: 0,
  class: "fwcc-muted"
};
const WebsiteCheckvue_type_template_id_736c46b3_hoisted_15 = {
  class: "fwcc-findings__ways"
};
const WebsiteCheckvue_type_template_id_736c46b3_hoisted_16 = ["onClick"];
const WebsiteCheckvue_type_template_id_736c46b3_hoisted_17 = {
  key: 1,
  class: "fwcc-findings__added"
};
const WebsiteCheckvue_type_template_id_736c46b3_hoisted_18 = ["onClick"];
const WebsiteCheckvue_type_template_id_736c46b3_hoisted_19 = ["onClick"];
const WebsiteCheckvue_type_template_id_736c46b3_hoisted_20 = ["href"];
const _hoisted_21 = {
  key: 5,
  class: "fwcc-fold"
};
const _hoisted_22 = {
  key: 0
};
const _hoisted_23 = {
  key: 1
};
const _hoisted_24 = {
  key: 6
};
const _hoisted_25 = {
  key: 7,
  class: "fwcc-note is-error",
  role: "alert"
};
const _hoisted_26 = {
  class: "fwcc-muted"
};
const _hoisted_27 = {
  class: "fwcc-sr",
  role: "status"
};
function WebsiteCheckvue_type_template_id_736c46b3_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_FormRow = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FormRow");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", WebsiteCheckvue_type_template_id_736c46b3_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCheckTitle')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCheckText')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", WebsiteCheckvue_type_template_id_736c46b3_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCheckBefore')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("form", {
    novalidate: "",
    onSubmit: _cache[3] || (_cache[3] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])($event => _ctx.isOn || _ctx.start(), ["prevent"]))
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
    label: _ctx.tr('UiCheckAddress'),
    help: _ctx.tr('UiCheckAddressHelp'),
    error: _ctx.isWrong ? _ctx.tr('UiCheckAddressWrong') : ''
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
      id
    }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", WebsiteCheckvue_type_template_id_736c46b3_hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      id: id,
      ref: "field",
      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.address = $event),
      type: "text",
      inputmode: "url",
      autocapitalize: "off",
      spellcheck: "false",
      class: "browser-default fwcc-input",
      list: `${id}-urls`,
      onInput: _cache[1] || (_cache[1] = $event => _ctx.isWrong = false)
    }, null, 40, WebsiteCheckvue_type_template_id_736c46b3_hoisted_4), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.address]]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("datalist", {
      id: `${id}-urls`
    }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.urls, url => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("option", {
        key: url,
        value: url
      }, null, 8, WebsiteCheckvue_type_template_id_736c46b3_hoisted_6);
    }), 128))], 8, WebsiteCheckvue_type_template_id_736c46b3_hoisted_5), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline",
      onClick: _cache[2] || (_cache[2] = $event => _ctx.isOn ? _ctx.check.end() : _ctx.start())
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.action)), 1)])]),
    _: 1
  }, 8, ["label", "help", "error"])], 32), _ctx.problem ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", WebsiteCheckvue_type_template_id_736c46b3_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.problem), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", WebsiteCheckvue_type_template_id_736c46b3_hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.progress), 1), _ctx.state.phase !== 'idle' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 1
  }, [_ctx.state.expired ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", WebsiteCheckvue_type_template_id_736c46b3_hoisted_9, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCheckExpired')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.state.phase === 'done' && !_ctx.state.pages.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", WebsiteCheckvue_type_template_id_736c46b3_hoisted_10, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCheckNoPage')), 1)) : _ctx.state.phase === 'done' && !_ctx.findings.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", WebsiteCheckvue_type_template_id_736c46b3_hoisted_11, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCheckNothing')), 1)) : _ctx.state.phase === 'running' && _ctx.state.pages.length && !_ctx.findings.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", WebsiteCheckvue_type_template_id_736c46b3_hoisted_12, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Check_nothing')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.findings.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("ul", WebsiteCheckvue_type_template_id_736c46b3_hoisted_13, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.findings, finding => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: `${finding.kind} ${finding.id}`,
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(_ctx.weightOf(finding))
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("strong", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.wordsOf(finding)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.adviceOf(finding)), 1), _ctx.pagesOf(finding) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", WebsiteCheckvue_type_template_id_736c46b3_hoisted_14, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.pagesOf(finding)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", WebsiteCheckvue_type_template_id_736c46b3_hoisted_15, [_ctx.canAdd(finding) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 0,
      type: "button",
      class: "btn btn-outline",
      onClick: $event => _ctx.add(finding, $event)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCheckAdd')), 9, WebsiteCheckvue_type_template_id_736c46b3_hoisted_16)) : _ctx.isAdded(finding) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", WebsiteCheckvue_type_template_id_736c46b3_hoisted_17, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCheckAdded')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.indexOf(finding) >= 0 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 2,
      type: "button",
      class: "fwcc-link",
      onClick: $event => _ctx.$emit('go', `services.${_ctx.indexOf(finding)}`)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCheckOpen')), 9, WebsiteCheckvue_type_template_id_736c46b3_hoisted_18)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.targetOf(finding) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 3,
      type: "button",
      class: "fwcc-link",
      onClick: $event => _ctx.$emit('mark', _ctx.targetOf(finding))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCheckHow')), 9, WebsiteCheckvue_type_template_id_736c46b3_hoisted_19)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.bannerOf(finding) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 4,
      class: "fwcc-link",
      href: _ctx.addressOf(_ctx.bannerOf(finding))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCheckOpenBanner')), 9, WebsiteCheckvue_type_template_id_736c46b3_hoisted_20)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])], 2);
  }), 128))])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.hosts.length || _ctx.names.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("details", _hoisted_21, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("summary", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Check_unjudged')), 1), _ctx.hosts.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", _hoisted_22, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Check_hosts')) + " " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.hosts.join(', ')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.names.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", _hoisted_23, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Check_names')) + " " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.names.join(', ')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.state.pages.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", _hoisted_24, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn btn-outline",
    onClick: _cache[4] || (_cache[4] = (...args) => _ctx.copy && _ctx.copy(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.copied ? 'UiCopied' : 'UiCheckCopy')), 1)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.copyFailed ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", _hoisted_25, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCopyFailed')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", _hoisted_26, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCheckLimits')), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", _hoisted_27, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.said), 1)], 512);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/WebsiteCheck.vue?vue&type=template&id=736c46b3

// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/websiteCheck.ts
function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

/** the most important first; "missing" and "blocked" come from the editor itself */
const ORDER = ['missing', 'other', 'code', 'twice', 'body', 'google', 'early', 'unlisted', 'mark', 'target', 'tool', 'policy', 'blocked'];
const KINDS = ORDER.filter(kind => kind !== 'missing' && kind !== 'blocked');
const websiteCheck_PREFIX = 'fw-check-';
/** how long a page may take until its banner answers (ms) */
const PATIENCE = 15000;
/** who stays this long on a page has seen it; less can be a page that leads on to another (ms) */
const SEEN = 3000;
const MAX_PAGES = 200;
const MAX_ENTRIES = 40;
const MAX_TEXT = 200;
const MAX_DETAILS = 10;
const websiteCheck_text = value => typeof value === 'string' ? value.slice(0, MAX_TEXT) : '';
const websiteCheck_texts = value => (Array.isArray(value) ? value : []).slice(0, MAX_ENTRIES).map(websiteCheck_text).filter(Boolean);
/**
 * What comes from the website is strangers' text: only what is known here gets in, and it is never
 * more than text.
 */
function readPage(data) {
  const page = data || {};
  const url = websiteCheck_text(page.url);
  if (!/^https?:\/\//.test(url)) {
    return null;
  }
  const findings = (Array.isArray(page.findings) ? page.findings : []).slice(0, MAX_ENTRIES).filter(f => f && KINDS.indexOf(f.kind) >= 0).map(f => ({
    kind: f.kind,
    id: websiteCheck_text(f.id),
    name: websiteCheck_text(f.name),
    details: websiteCheck_texts(f.details)
  }));
  return {
    url,
    findings,
    hosts: websiteCheck_texts(page.hosts),
    names: websiteCheck_texts(page.names)
  };
}
const merge = (list, more) => list.concat(more.filter(item => list.indexOf(item) < 0));
/** Every finding once, with the pages it was found on; the most important first. */
function findingsOf(pages) {
  const all = new Map();
  pages.forEach(page => page.findings.forEach(finding => {
    const key = `${finding.kind} ${finding.id}`;
    const known = all.get(key) || Object.assign(Object.assign({}, finding), {}, {
      pages: []
    });
    all.set(key, Object.assign(Object.assign({}, known), {}, {
      details: merge(known.details, finding.details).slice(0, MAX_DETAILS),
      pages: known.pages.concat(page.url)
    }));
  }));
  return Array.from(all.values()).sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind));
}
/** How many pages the script has looked at: not those without an answer. */
const countOf = pages => pages.filter(page => !page.isNote).length;
const listOf = (pages, name) => pages.reduce((list, page) => merge(list, page[name]), []);
/** A complete address of a page; empty when it is none. */
function pageAddress(value) {
  try {
    const url = new URL(value.trim());
    return /^https?:$/.test(url.protocol) ? url.href : '';
  } catch (e) {
    return '';
  }
}
/** The same for what somebody has typed: www.shop.example is enough. */
function typedAddress(value) {
  const address = value.trim();
  if (/^localhost(:\d+)?([/?#]|$)/i.test(address)) {
    return pageAddress(`http://${address}`);
  }
  const isHost = /^[^\s/:?#@]+\.[^\s/:?#@]+(:\d+)?([/?#]|$)/.test(address);
  return pageAddress(isHost ? `https://${address}` : address);
}
const websiteCheck_plain = url => url.replace(/[?#].*$/, '').slice(0, MAX_TEXT);
const hostOf = url => new URL(url).hostname.replace(/^www\./, '');
/**
 * Opens the website and listens to the script that checks it there. The tab itself never goes into
 * the state: Vue would try to read a page of another website.
 */
class websiteCheck_WebsiteCheck {
  constructor() {
    _defineProperty(this, "state", Object(external_commonjs_vue_commonjs2_vue_root_Vue_["reactive"])({
      phase: 'idle',
      address: '',
      pages: [],
      expired: false,
      blocked: false
    }));
    _defineProperty(this, "tab", null);
    _defineProperty(this, "mark", '');
    /** the page that has to answer next, as far as it is known, and since when */
    _defineProperty(this, "expected", '');
    _defineProperty(this, "since", 0);
    /** how long the slowest page of this website needed until its banner answered (ms) */
    _defineProperty(this, "slowest", 0);
    _defineProperty(this, "patience", 0);
    _defineProperty(this, "expiry", 0);
    _defineProperty(this, "watch", 0);
    _defineProperty(this, "onMessage", event => this.hear(event));
    /**
     * A website that was opened from here can lead this page somewhere else, unseen, as long as its
     * tab is open. So the browser asks before, also when the check itself is over.
     */
    _defineProperty(this, "onLeave", event => {
      event.preventDefault();
      event.returnValue = ''; // eslint-disable-line no-param-reassign
    });
  }
  /** Has to be called right at the click, else the browser opens no tab. */
  async start(address, prepare) {
    this.end();
    const {
      state
    } = this;
    this.tab = window.open('about:blank', '_blank');
    state.blocked = !this.tab;
    if (!this.tab) {
      return;
    }
    const {
      tab
    } = this;
    state.address = address;
    state.pages = [];
    state.expired = false;
    state.phase = 'waiting';
    this.slowest = 0;
    window.addEventListener('beforeunload', this.onLeave);
    this.watch = window.setInterval(() => {
      if (tab.closed) {
        this.stop();
        this.release();
      }
    }, 1000);
    try {
      const {
        mark,
        validSeconds
      } = await prepare();
      if (this.tab !== tab) {
        return; // ended or started again meanwhile
      }
      this.mark = mark;
      window.addEventListener('message', this.onMessage);
      this.expiry = window.setTimeout(() => {
        state.expired = true;
        this.stop();
      }, validSeconds * 1000);
      const url = new URL(address);
      url.hash = mark;
      tab.name = mark; // stays when the website leads to another address
      tab.location.replace(url.href);
      this.wait(address);
    } catch (e) {
      if (this.tab === tab) {
        this.end();
        state.phase = 'idle';
      }
      throw e;
    }
  }
  /** Closes the tab as well. */
  end() {
    const {
      tab
    } = this;
    this.stop();
    if (tab) {
      tab.close();
    }
    this.release();
  }
  /** The tab is gone. */
  release() {
    window.clearInterval(this.watch);
    window.removeEventListener('beforeunload', this.onLeave);
    this.tab = null;
  }
  /** From now on nothing counts any more; the tab can still be open. */
  stop() {
    window.clearTimeout(this.patience);
    window.clearTimeout(this.expiry);
    window.removeEventListener('message', this.onMessage);
    if (this.state.phase !== 'idle') {
      this.state.phase = 'done';
    }
  }
  /** A page that is known by its address has to answer soon, else its banner is missing. */
  wait(address) {
    this.expected = address;
    this.since = Date.now();
    window.clearTimeout(this.patience);
    if (address) {
      this.patience = window.setTimeout(() => {
        this.state.phase = 'running';
        this.note('missing', address);
      }, PATIENCE);
    }
  }
  arrive() {
    this.state.phase = 'running';
    this.expected = '';
    window.clearTimeout(this.patience);
  }
  /**
   * Another page answers than the one that had to. Somebody has gone on from that one, then it has
   * no banner; or it has led on to this one by itself, then nothing is wrong with it.
   */
  judge(from, started) {
    const {
      expected,
      since,
      state
    } = this;
    this.slowest = Math.max(this.slowest, Math.min(Date.now() - started, PATIENCE));
    if (!expected) {
      return;
    }
    if (from === websiteCheck_plain(expected)) {
      // its banner may only have been slower than the click
      if (started - since > SEEN + this.slowest) {
        this.note('missing', expected);
      }
    } else if (!countOf(state.pages) || started - since < PATIENCE) {
      state.pages = state.pages.filter(page => !page.isNote || page.url !== websiteCheck_plain(expected));
    }
  }
  note(kind, address) {
    const url = websiteCheck_plain(address);
    const finding = {
      kind,
      id: '',
      name: '',
      details: [url]
    };
    this.keep({
      url,
      isNote: true,
      findings: [finding],
      hosts: [],
      names: []
    });
  }
  /** The newest answer of a page counts, and takes back what was noted about it before. */
  keep(page) {
    const {
      state
    } = this;
    const isPage = /\/\/[^/]+\//.test(page.url); // else nobody knows which page it was
    state.pages = state.pages.filter(known => page.isNote || !known.isNote || !isPage || known.url !== page.url);
    const at = state.pages.findIndex(known => known.url === page.url && !known.isNote === !page.isNote);
    if (at >= 0) {
      state.pages.splice(at, 1, page);
    } else if (state.pages.length < MAX_PAGES) {
      state.pages.push(page);
    }
  }
  hear(event) {
    const data = event.data || {};
    const isKnown = data.fwCheck === this.mark;
    // what a page sends while it is being left has lost its sender in some browsers
    if (!this.tab || event.source !== this.tab && (event.source || !isKnown)) {
      return;
    }
    // the banner could not load the script that would know the sign
    if (data.fwCheck === websiteCheck_PREFIX && data.type === 'blocked' && pageAddress(event.origin)) {
      const page = this.expected;
      this.arrive();
      this.note('blocked', page && new URL(page).origin === event.origin ? page : event.origin);
    } else if (isKnown && data.type === 'hello' && pageAddress(event.origin)) {
      this.judge(websiteCheck_plain(websiteCheck_text(data.from)), Number(data.started) || 0);
      this.arrive();
      this.tab.postMessage({
        fwCheck: websiteCheck_PREFIX,
        type: 'welcome'
      }, event.origin);
    } else if (isKnown && data.type === 'page') {
      const page = readPage(data.page);
      if (page) {
        this.keep(page);
      }
    } else if (isKnown && data.type === 'leave') {
      const next = pageAddress(websiteCheck_text(data.next));
      const last = pageAddress(event.origin);
      // somebody who leaves the website does not find a banner of this Matomo there
      const isHere = next && last && (hostOf(next) === hostOf(last) || hostOf(next).endsWith(`.${hostOf(last)}`));
      this.wait(isHere ? next : '');
    } else if (isKnown && data.type === 'end') {
      this.end();
    }
  }
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/WebsiteCheck.vue?vue&type=script&lang=ts






const WebsiteCheckvue_type_script_lang_ts_MAX_PAGES = 3;
const GOOGLE = /(^|\.)(googletagmanager|google-analytics|googleadservices|doubleclick)\./;
/** in the words of the check on the website */
const WEIGHTS = {
  missing: 'is-bad',
  early: 'is-bad',
  blocked: 'is-quiet'
};
/* harmony default export */ var WebsiteCheckvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    FormRow: FormRow
  },
  props: {
    banner: {
      type: Object,
      required: true
    },
    config: {
      type: Object,
      required: true
    },
    /** goes on while somebody looks at another tab of the editor */
    check: {
      type: Object,
      required: true
    },
    /** the templates a service can be made of */
    templates: {
      type: Array,
      required: true
    },
    /** what the code of a website can wait for */
    targets: {
      type: Array,
      required: true
    }
  },
  emits: ['add', 'go', 'mark'],
  data() {
    return {
      urls: [],
      address: this.check.state.address,
      isWrong: false,
      error: '',
      /** of this website, once another one than this has been found there; null: not read */
      banners: null,
      copied: false,
      copyFailed: false,
      said: ''
    };
  },
  computed: {
    state() {
      return this.check.state;
    },
    isOn() {
      return this.state.phase === 'waiting' || this.state.phase === 'running';
    },
    action() {
      if (this.isOn) {
        return 'Check_end';
      }
      return this.state.phase === 'idle' ? 'UiCheckStart' : 'UiCheckAgain';
    },
    problem() {
      return this.state.blocked ? tr('UiCheckPopup') : this.error;
    },
    progress() {
      const {
        pages,
        phase
      } = this.state;
      if (phase === 'idle') {
        return '';
      }
      // the first page may load anew before it is checked
      return this.isOn && !pages.length ? tr('UiCheckWaiting') : tr(phase === 'running' ? 'UiCheckRunning' : 'UiCheckDone', countOf(pages), this.findings.length);
    },
    findings() {
      return findingsOf(this.state.pages);
    },
    hasOther() {
      return this.findings.some(f => f.kind === 'other');
    },
    hosts() {
      return listOf(this.state.pages, 'hosts');
    },
    names() {
      return listOf(this.state.pages, 'names');
    }
  },
  watch: {
    hasOther: {
      immediate: true,
      async handler(isThere) {
        if (isThere && !this.banners) {
          try {
            this.banners = await api.banners(this.banner.idSite);
          } catch (e) {
            // then the finding names only its ID
          }
        }
      }
    }
  },
  async mounted() {
    try {
      this.urls = (await this.prepare()).urls;
      this.address = this.address || this.urls[0] || '';
    } catch (e) {
      // the field stays empty: starting says what is wrong
    }
  },
  methods: {
    tr: tr,
    prepare() {
      return api.websiteCheck(this.banner);
    },
    async start() {
      const address = typedAddress(this.address);
      this.isWrong = !address;
      this.error = '';
      if (!address) {
        this.$refs.field.focus();
        return;
      }
      this.address = address;
      try {
        await this.check.start(address, () => this.prepare());
      } catch (e) {
        this.error = errorText(e);
      }
    },
    /** in the same words as on the website */
    wordsOf(finding) {
      const {
        kind,
        name,
        details
      } = finding;
      const banner = this.bannerOf(finding);
      return tr(`Check_${kind}`, banner ? banner.name : name, details.join(', '));
    },
    weightOf({
      kind
    }) {
      return WEIGHTS[kind] || '';
    },
    /** The service in the draft that a finding is about: with this ID, or of this template. */
    indexOf({
      id,
      kind
    }) {
      if (!id || ['early', 'policy', 'mark', 'unlisted'].indexOf(kind) < 0) {
        return -1;
      }
      return this.config.services.findIndex(s => kind === 'unlisted' ? s.template.split(':')[0] === id : s.id === id);
    },
    canAdd(finding) {
      return finding.kind === 'unlisted' && this.indexOf(finding) < 0 && this.templates.indexOf(finding.id) >= 0;
    },
    isAdded(finding) {
      return finding.kind === 'unlisted' && this.indexOf(finding) >= 0;
    },
    add(finding, event) {
      const entry = event.currentTarget.closest('li');
      this.$emit('add', finding.id);
      // the button is gone then
      this.$nextTick(() => {
        if (entry && this.isAdded(finding)) {
          this.said = tr('UiCheckAdded');
          entry.querySelector('.fwcc-link').focus();
        }
      });
    },
    /** another banner of this website that stands on it instead */
    bannerOf({
      id,
      kind
    }) {
      return kind === 'other' && (this.banners || []).find(b => b.publicId === id) || null;
    },
    addressOf(banner) {
      return banner ? `#?idSite=${banner.idSite}&idBanner=${banner.idBanner}&tab=embed` : '';
    },
    fixOf(finding) {
      const {
        kind
      } = finding;
      if (this.isAdded(finding)) {
        return 'added';
      }
      if (kind === 'other' && this.banners && !this.bannerOf(finding)) {
        return 'unknown';
      }
      const service = kind === 'early' ? this.config.services[this.indexOf(finding)] : null;
      if (!service) {
        return kind;
      }
      if (this.config.matomo.mode !== 'off' && this.config.matomo.service === service.id) {
        return 'matomo';
      }
      return service.scripts.length ? 'loaded' : kind;
    },
    adviceOf(finding) {
      const advice = tr(`UiCheckFix_${this.fixOf(finding)}`);
      return finding.kind === 'early' && this.config.google.enabled && finding.details.some(detail => GOOGLE.test(detail.split('/')[0])) ? `${advice} ${tr('UiCheckFix_knowingly')}` : advice;
    },
    /** What the code has to name so that it waits; empty where marking it is not the answer. */
    targetOf(finding) {
      const service = this.config.services[this.indexOf(finding)];
      const target = service ? service.id : finding.id;
      return ['early', 'mark', 'added'].indexOf(this.fixOf(finding)) >= 0 && this.targets.indexOf(target) >= 0 ? target : '';
    },
    /** empty where the finding itself names the page */
    pagesOf({
      kind,
      pages
    }) {
      if (kind === 'missing' || kind === 'blocked') {
        return '';
      }
      const more = pages.length - WebsiteCheckvue_type_script_lang_ts_MAX_PAGES;
      const shown = pages.slice(0, WebsiteCheckvue_type_script_lang_ts_MAX_PAGES).join(', ');
      return tr('UiCheckOn', more > 0 ? `${shown} ${tr('UiCheckMorePages', more)}` : shown);
    },
    /** For those who look after the website. */
    async copy() {
      const lines = [`${tr('UiCheckTitle')}: ${this.state.address}`, this.progress];
      this.findings.forEach(f => {
        const pages = this.pagesOf(f) && tr('UiCheckOn', f.pages.join(', '));
        lines.push('', `* ${this.wordsOf(f)}`, this.adviceOf(f), ...(pages ? [pages] : []));
      });
      if (!this.findings.length) {
        lines.push('', tr(this.isOn ? 'Check_nothing' : 'UiCheckNothing'));
      }
      [['Check_hosts', this.hosts], ['Check_names', this.names]].forEach(([label, list]) => {
        if (list.length) {
          lines.push('', `${tr(label)} ${list.join(', ')}`);
        }
      });
      this.copied = await copyText(lines.concat('', tr('UiCheckLimits')).join('\n'));
      this.copyFailed = !this.copied;
      this.said = this.copied ? tr('UiCopied') : '';
      window.setTimeout(() => {
        this.copied = false;
      }, 2500);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/WebsiteCheck.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/WebsiteCheck.vue



WebsiteCheckvue_type_script_lang_ts.render = WebsiteCheckvue_type_template_id_736c46b3_render

/* harmony default export */ var src_WebsiteCheck = (WebsiteCheckvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/EmbedTab.vue?vue&type=script&lang=ts









// in pieces: a closing tag in one piece ends the script block of a single-file component
const END = '</' + 'script>'; // eslint-disable-line no-useless-concat
/* harmony default export */ var EmbedTabvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    CopyBlock: CopyBlock,
    FormRow: FormRow,
    PrivacyText: PrivacyText,
    SegmentedSwitch: SegmentedSwitch,
    WebsiteCheck: src_WebsiteCheck
  },
  props: {
    banner: {
      type: Object,
      required: true
    },
    config: {
      type: Object,
      required: true
    },
    /** the page already says that the code has to be replaced */
    told: {
      type: Boolean,
      default: false
    },
    language: {
      type: String,
      required: true
    },
    tagManager: {
      type: Boolean,
      required: true
    },
    check: {
      type: Object,
      required: true
    },
    /** the templates a service can be made of */
    templates: {
      type: Array,
      required: true
    }
  },
  emits: ['add', 'go'],
  data() {
    return {
      code: null,
      error: '',
      way: 'code',
      target: ''
    };
  },
  computed: {
    /** what a visitor chooses; Matomo is held back by the code above, it must not wait twice */
    targets() {
      const {
        categories,
        matomo,
        services
      } = this.config;
      const optional = categories.filter(c => !c.required).map(c => c.id);
      return services.filter(s => optional.indexOf(s.category) >= 0 && (matomo.mode === 'off' || s.id !== matomo.service && !isMatomo(s)));
    },
    /** the same, and the categories */
    waiting() {
      const services = this.targets.map(s => s.id);
      return services.length ? services.concat(this.config.categories.map(c => c.id)) : [];
    },
    ways() {
      return [{
        value: 'code',
        label: tr('UiEmbedWay_code')
      }, {
        value: 'tagManager',
        label: 'Matomo Tag Manager'
      }];
    },
    scriptExample() {
      return `<script type="text/plain" data-fw-consent="${this.target}" ` + `data-fw-src="https://example.org/script.js">${END}`;
    },
    iframeExample() {
      return `<iframe data-fw-consent="${this.target}" data-fw-src="https://example.org/video" ` + 'width="560" height="315"></iframe>';
    },
    footerExample() {
      const text = this.config.texts[this.config.defaultLanguage].reopen;
      const field = document.createElement('i');
      field.textContent = text;
      return `<a href="#fw-consent">${field.innerHTML}</a>`;
    },
    jsExample() {
      return ['window.fwConsent = window.fwConsent || [];', `fwConsent.push(['whenGranted', '${this.target}', function () {`, '  // ...', '}]);', `fwConsent.push(['on', 'revoked', '${this.target}', function () {`, '  // ...', '}]);'].join('\n');
    }
  },
  watch: {
    'banner.liveVersion': {
      immediate: true,
      handler() {
        this.load();
      }
    }
  },
  created() {
    const [first] = this.targets;
    const optional = this.config.categories.find(c => !c.required);
    this.target = (first || optional || {
      id: ''
    }).id;
  },
  methods: {
    besideRetry: besideRetry,
    tr: tr,
    categoryName: categoryName,
    serviceName: serviceName,
    /** The check of the website has found code that has to wait for this service or category. */
    showMarking(target) {
      this.target = target;
      const title = this.$refs.marking;
      title.focus({
        preventScroll: true
      });
      title.scrollIntoView({
        block: 'start'
      });
    },
    async load() {
      this.error = '';
      try {
        this.code = await api.embedCode(this.banner);
      } catch (e) {
        this.error = errorText(e);
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/EmbedTab.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/EmbedTab.vue



EmbedTabvue_type_script_lang_ts.render = EmbedTabvue_type_template_id_3332a7a8_render

/* harmony default export */ var EmbedTab = (EmbedTabvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/HistoryTab.vue?vue&type=template&id=180ba909

const HistoryTabvue_type_template_id_180ba909_hoisted_1 = {
  class: "fwcc-tab"
};
const HistoryTabvue_type_template_id_180ba909_hoisted_2 = {
  key: 0,
  class: "fwcc-note is-error",
  role: "alert"
};
const HistoryTabvue_type_template_id_180ba909_hoisted_3 = {
  key: 0
};
const HistoryTabvue_type_template_id_180ba909_hoisted_4 = {
  key: 1
};
const HistoryTabvue_type_template_id_180ba909_hoisted_5 = {
  key: 2,
  class: "fwcc-scroll"
};
const HistoryTabvue_type_template_id_180ba909_hoisted_6 = {
  class: "entityTable fwcc-cards"
};
const HistoryTabvue_type_template_id_180ba909_hoisted_7 = {
  class: "fwcc-sr"
};
const HistoryTabvue_type_template_id_180ba909_hoisted_8 = {
  class: "fwcc-cards__label"
};
const HistoryTabvue_type_template_id_180ba909_hoisted_9 = {
  key: 0,
  class: "fwcc-badge is-live"
};
const HistoryTabvue_type_template_id_180ba909_hoisted_10 = {
  key: 0,
  class: "fwcc-muted"
};
const HistoryTabvue_type_template_id_180ba909_hoisted_11 = {
  class: "fwcc-actions"
};
const HistoryTabvue_type_template_id_180ba909_hoisted_12 = ["title", "onClick"];
const HistoryTabvue_type_template_id_180ba909_hoisted_13 = ["onClick"];
const HistoryTabvue_type_template_id_180ba909_hoisted_14 = {
  key: 0
};
const HistoryTabvue_type_template_id_180ba909_hoisted_15 = {
  key: 1
};
const HistoryTabvue_type_template_id_180ba909_hoisted_16 = ["placeholder", "aria-label"];
const HistoryTabvue_type_template_id_180ba909_hoisted_17 = {
  type: "submit",
  class: "btn btn-outline"
};
const HistoryTabvue_type_template_id_180ba909_hoisted_18 = {
  key: 3,
  role: "status"
};
const HistoryTabvue_type_template_id_180ba909_hoisted_19 = {
  key: 4,
  class: "fwcc-scroll"
};
const HistoryTabvue_type_template_id_180ba909_hoisted_20 = {
  class: "entityTable fwcc-cards"
};
const HistoryTabvue_type_template_id_180ba909_hoisted_21 = {
  key: 0
};
const HistoryTabvue_type_template_id_180ba909_hoisted_22 = {
  class: "fwcc-cards__label"
};
const HistoryTabvue_type_template_id_180ba909_hoisted_23 = {
  class: "fwcc-cards__label"
};
const HistoryTabvue_type_template_id_180ba909_hoisted_24 = {
  key: 0
};
const HistoryTabvue_type_template_id_180ba909_hoisted_25 = {
  key: 0
};
const HistoryTabvue_type_template_id_180ba909_hoisted_26 = {
  key: 5
};
const HistoryTabvue_type_template_id_180ba909_hoisted_27 = {
  key: 6,
  class: "fwcc-buttons"
};
const _hoisted_28 = ["disabled"];
const _hoisted_29 = ["disabled"];
function HistoryTabvue_type_template_id_180ba909_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_ConfirmDialog = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ConfirmDialog");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", HistoryTabvue_type_template_id_180ba909_hoisted_1, [_ctx.unread || _ctx.error ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", HistoryTabvue_type_template_id_180ba909_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.besideRetry(_ctx.unread) || _ctx.error) + " ", 1), _ctx.unread ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: "fwcc-link",
    onClick: _cache[0] || (_cache[0] = (...args) => _ctx.start && _ctx.start(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiTryAgain')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("section", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiVersions')), 1), _ctx.loading && !_ctx.versions.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", HistoryTabvue_type_template_id_180ba909_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiLoading')), 1)) : _ctx.hasVersions && !_ctx.versions.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", HistoryTabvue_type_template_id_180ba909_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiNoVersions')), 1)) : _ctx.versions.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", HistoryTabvue_type_template_id_180ba909_hoisted_5, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("table", HistoryTabvue_type_template_id_180ba909_hoisted_6, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("thead", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tr", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiVersion')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiPublished')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiPublishedBy')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiNote')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", HistoryTabvue_type_template_id_180ba909_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiActions')), 1)])])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tbody", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.versions, version => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("tr", {
      key: version.version
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", HistoryTabvue_type_template_id_180ba909_hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiVersion')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(version.version) + " ", 1), version.live ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", HistoryTabvue_type_template_id_180ba909_hoisted_9, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiLive')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.dateTime(version.publishedAt, _ctx.uiLanguage)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(version.publishedBy), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(version.note) + " ", 1), version.askedAgain && version.version > 1 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", HistoryTabvue_type_template_id_180ba909_hoisted_10, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiAskedAgain')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", HistoryTabvue_type_template_id_180ba909_hoisted_11, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "fwcc-link",
      title: _ctx.tr('UiWordingHelp'),
      onClick: $event => _ctx.downloadWording(version.version)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiWording')), 9, HistoryTabvue_type_template_id_180ba909_hoisted_12), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "fwcc-link",
      onClick: $event => _ctx.$emit('restore', version.version)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiRestore')), 9, HistoryTabvue_type_template_id_180ba909_hoisted_13)])]);
  }), 128))])])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("section", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiProof')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.proofMode === 'off' ? 'UiProofIsOff' : 'UiProofIntro')), 1), _ctx.counts.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", HistoryTabvue_type_template_id_180ba909_hoisted_14, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("strong", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.sums), 1)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.sum('unlisted') !== '0' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", HistoryTabvue_type_template_id_180ba909_hoisted_15, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiUnlisted', _ctx.sum('unlisted'))), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.proofMode === 'id' || _ctx.id ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("form", {
    key: 2,
    class: "fwcc-search",
    onSubmit: _cache[3] || (_cache[3] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])((...args) => _ctx.search && _ctx.search(...args), ["prevent"]))
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => _ctx.id = $event),
    type: "search",
    maxlength: "22",
    class: "browser-default fwcc-input",
    placeholder: _ctx.tr('UiSearchId'),
    "aria-label": _ctx.tr('UiSearchId')
  }, null, 8, HistoryTabvue_type_template_id_180ba909_hoisted_16), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.id, void 0, {
    trim: true
  }]]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", HistoryTabvue_type_template_id_180ba909_hoisted_17, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiSearch')), 1), _ctx.searched && _ctx.decisions.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: "btn btn-outline",
    onClick: _cache[2] || (_cache[2] = $event => _ctx.asking = true)
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiDeleteFound')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 32)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.note ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", HistoryTabvue_type_template_id_180ba909_hoisted_18, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.note), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.decisions.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", HistoryTabvue_type_template_id_180ba909_hoisted_19, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("table", HistoryTabvue_type_template_id_180ba909_hoisted_20, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("thead", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tr", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiTime')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiVersion')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiDecision')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiServices')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiLanguage')), 1), _ctx.hasIds ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("th", HistoryTabvue_type_template_id_180ba909_hoisted_21, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiId')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tbody", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.decisions, decision => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("tr", {
      key: decision.decision
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.dateTime(decision.time, _ctx.uiLanguage)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", HistoryTabvue_type_template_id_180ba909_hoisted_22, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiVersion')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(decision.version), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`UiKind_${decision.kind}`)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.namesOf(decision.services, _ctx.config)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", HistoryTabvue_type_template_id_180ba909_hoisted_23, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiLanguage')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(decision.language), 1)]), _ctx.hasIds ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("td", HistoryTabvue_type_template_id_180ba909_hoisted_24, [decision.id ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("code", HistoryTabvue_type_template_id_180ba909_hoisted_25, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(decision.id), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]);
  }), 128))])])])) : !_ctx.loading && _ctx.hasRecord && _ctx.proofMode !== 'off' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", HistoryTabvue_type_template_id_180ba909_hoisted_26, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.searched ? 'UiNothingFound' : 'UiNoDecisions')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.decisions.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", HistoryTabvue_type_template_id_180ba909_hoisted_27, [_ctx.more ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: "btn btn-outline",
    disabled: _ctx.reading,
    onClick: _cache[4] || (_cache[4] = $event => _ctx.load(true))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiMore')), 9, _hoisted_28)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn btn-outline",
    disabled: _ctx.exporting,
    onClick: _cache[5] || (_cache[5] = (...args) => _ctx.download && _ctx.download(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiExport')), 9, _hoisted_29)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ConfirmDialog, {
    question: _ctx.asking ? _ctx.tr('UiDeleteFoundQuestion', _ctx.searched) : '',
    text: _ctx.tr('UiNoWayBack'),
    yes: _ctx.tr('UiDelete'),
    onYes: _ctx.removeFound,
    onClose: _cache[6] || (_cache[6] = $event => _ctx.asking = false)
  }, null, 8, ["question", "text", "yes", "onYes"])]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/HistoryTab.vue?vue&type=template&id=180ba909

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/HistoryTab.vue?vue&type=script&lang=ts





const PAGE = 50;
const EXPORT_PAGE = 1000;
/** the longest time a record is kept */
const FIVE_YEARS = 5 * 366 * 86400000;
/* harmony default export */ var HistoryTabvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    ConfirmDialog: ConfirmDialog
  },
  props: {
    banner: {
      type: Object,
      required: true
    },
    /** names the services in the record */
    config: {
      type: Object,
      required: true
    },
    proofMode: {
      type: String,
      required: true
    },
    uiLanguage: {
      type: String,
      required: true
    }
  },
  emits: ['restore'],
  data() {
    return {
      versions: [],
      counts: [],
      decisions: [],
      /** rows read for the list: more than it shows when new consents moved some on */
      read: 0,
      more: false,
      id: '',
      /** the ID the list shows now */
      searched: '',
      loading: true,
      /** the server has answered: only then an empty list says that there is nothing */
      hasVersions: false,
      hasRecord: false,
      reading: false,
      /** number of the newest request for the record; an older answer is dropped */
      asked: 0,
      exporting: false,
      asking: false,
      note: '',
      error: '',
      /** why versions or record are missing; stays until they could be read */
      unread: ''
    };
  },
  computed: {
    hasIds() {
      return this.decisions.some(d => !!d.id);
    },
    sums() {
      return tr('UiSums', this.sum('all'), this.sum('selection'), this.sum('refused'));
    }
  },
  watch: {
    'banner.liveVersion': {
      immediate: true,
      handler() {
        this.start();
      }
    }
  },
  methods: {
    besideRetry: besideRetry,
    tr: tr,
    dateTime: dateTime,
    namesOf: namesOf,
    sum(name) {
      const total = this.counts.reduce((before, day) => before + Number(day[name]), 0);
      return number(total, this.uiLanguage);
    },
    async attempt(work) {
      this.error = '';
      this.note = '';
      try {
        await work();
      } catch (e) {
        this.error = errorText(e);
      }
    },
    async start() {
      this.loading = true;
      this.unread = '';
      this.hasVersions = false;
      this.hasRecord = false;
      const {
        banner
      } = this;
      const read = async () => {
        const [versions, counts] = await Promise.all([api.versions(banner), api.counts(banner)]);
        this.versions = versions;
        this.counts = counts;
        this.hasVersions = true;
      };
      let failed = '';
      await Promise.all([read().catch(e => {
        failed = errorText(e);
      }), this.load(false)]);
      this.unread = failed || (this.hasRecord ? '' : this.error);
      this.loading = false;
    },
    fetch(id, limit, offset) {
      const from = new Date(Date.now() - FIVE_YEARS).toISOString().slice(0, 10);
      return api.decisions(this.banner, id, limit, offset, from);
    },
    /** New consents move the rows of the next page: what is known already is left out. */
    unknown(rows, known) {
      return rows.filter(row => !known.has(row.decision) && !!known.add(row.decision));
    },
    /** search: the ID to look for from now on, left out: the one the list shows */
    async load(next, search) {
      this.asked += 1;
      const {
        asked
      } = this;
      const id = search === undefined ? this.searched : search;
      this.reading = true;
      await this.attempt(async () => {
        const rows = await this.fetch(id, PAGE + 1, next ? this.read : 0);
        if (asked === this.asked) {
          const before = next ? this.decisions : [];
          const known = new Set(before.map(d => d.decision));
          this.searched = id;
          this.hasRecord = true;
          this.more = rows.length > PAGE;
          this.read = (next ? this.read : 0) + Math.min(rows.length, PAGE);
          this.decisions = before.concat(this.unknown(rows.slice(0, PAGE), known)).sort((a, b) => b.time.localeCompare(a.time) || b.decision - a.decision);
        }
      });
      if (asked === this.asked) {
        this.reading = false;
      }
    },
    search() {
      return this.load(false, this.id);
    },
    removeFound() {
      this.asking = false;
      return this.attempt(async () => {
        const {
          deleted
        } = await api.deleteDecisions(this.banner, this.searched);
        this.asked += 1; // an answer still on the way would bring them back
        this.reading = false;
        this.decisions = [];
        this.read = 0;
        this.more = false;
        this.note = tr('UiDeletedRows', deleted);
      });
    },
    async download() {
      this.exporting = true;
      await this.attempt(async () => {
        const rows = [['time_utc', 'banner', 'version', 'decision', 'services', 'language', 'source', 'id']];
        const {
          searched
        } = this;
        const known = new Set();
        let page = [];
        let read = 0;
        do {
          // one page after the other, a long record must not load the server
          // eslint-disable-next-line no-await-in-loop
          page = await this.fetch(searched, EXPORT_PAGE, read);
          read += page.length;
          this.unknown(page, known).forEach(d => rows.push([d.time, this.banner.publicId, d.version, d.kind, d.services, d.language, d.source, d.id]));
        } while (page.length === EXPORT_PAGE);
        this.keep(csv(rows), 'text/csv', `consents-${this.banner.publicId}.csv`);
      });
      this.exporting = false;
    },
    /** A file for the record: which version this was, how the file was made, and the texts. */
    downloadWording(version) {
      return this.attempt(async () => {
        const {
          name,
          publicId
        } = this.banner;
        const w = await api.wording(this.banner, version);
        const head = [[tr('UiWebsite'), `${w.website} (${w.websiteUrl})`], [tr('UiBannerName'), `${name} (${publicId})`], [tr('UiVersion'), w.version], [tr('UiPublished'), `${w.publishedAt} UTC`], [tr('UiPublishedBy'), w.publishedBy]].map(row => row.join(': ')).join('\n');
        const made = tr('UiWordingMade', w.createdAt, w.createdWith, w.publishedWith);
        const line = '='.repeat(60);
        const texts = w.texts.map(({
          language,
          text
        }) => `\n\n${line}\n${tr('UiLanguage')}: ${language}\n${line}\n\n${text}`);
        this.keep(`${head}\n\n${made}${texts.join('')}`, 'text/plain', `banner-${publicId}-version-${w.version}.txt`);
      });
    },
    keep(content, type, name) {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([`\ufeff${content}`], {
        type
      }));
      link.download = name;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(link.href), 10000);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/HistoryTab.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/HistoryTab.vue



HistoryTabvue_type_script_lang_ts.render = HistoryTabvue_type_template_id_180ba909_render

/* harmony default export */ var HistoryTab = (HistoryTabvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/IssueList.vue?vue&type=template&id=62816f14

const IssueListvue_type_template_id_62816f14_hoisted_1 = {
  key: 0,
  class: "fwcc-issues__line",
  role: "status"
};
const IssueListvue_type_template_id_62816f14_hoisted_2 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "icon-ok",
  "aria-hidden": "true"
}, null, -1);
const IssueListvue_type_template_id_62816f14_hoisted_3 = ["aria-expanded"];
const IssueListvue_type_template_id_62816f14_hoisted_4 = {
  class: "fwcc-issues__toggle"
};
const IssueListvue_type_template_id_62816f14_hoisted_5 = {
  key: 0
};
const IssueListvue_type_template_id_62816f14_hoisted_6 = ["onClick"];
function IssueListvue_type_template_id_62816f14_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcc-issues", {
      'has-stops': _ctx.stops.length > 0
    }])
  }, [!_ctx.issues.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", IssueListvue_type_template_id_62816f14_hoisted_1, [IssueListvue_type_template_id_62816f14_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiNoIssues')), 1)])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 1
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwcc-issues__line",
    "aria-expanded": _ctx.open ? 'true' : 'false',
    onClick: _cache[0] || (_cache[0] = $event => _ctx.open = !_ctx.open)
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(_ctx.stops.length ? 'icon-warning' : 'icon-info'),
    "aria-hidden": "true"
  }, null, 2), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.summary), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", IssueListvue_type_template_id_62816f14_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.open ? 'UiHide' : 'UiShow')), 1)], 8, IssueListvue_type_template_id_62816f14_hoisted_3), _ctx.open ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("ul", IssueListvue_type_template_id_62816f14_hoisted_5, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.issues, issue => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: `${issue.path} ${issue.text}`,
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(`is-${issue.level}`)
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "fwcc-link",
      onClick: $event => _ctx.$emit('go', issue.path)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(issue.text), 9, IssueListvue_type_template_id_62816f14_hoisted_6)], 2);
  }), 128))])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 64))], 2);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/IssueList.vue?vue&type=template&id=62816f14

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/IssueList.vue?vue&type=script&lang=ts


/* harmony default export */ var IssueListvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    issues: {
      type: Array,
      required: true
    }
  },
  emits: ['go'],
  data() {
    return {
      open: false
    };
  },
  computed: {
    stops() {
      return this.issues.filter(i => i.level !== 'warn');
    },
    summary() {
      const stops = this.stops.length;
      const hints = this.issues.length - stops;
      if (!stops) {
        return tr('UiIssuesHints', hints);
      }
      return hints ? tr('UiIssuesBoth', stops, hints) : tr('UiIssuesStops', stops);
    }
  },
  methods: {
    tr: tr
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/IssueList.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/IssueList.vue



IssueListvue_type_script_lang_ts.render = IssueListvue_type_template_id_62816f14_render

/* harmony default export */ var IssueList = (IssueListvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/LanguagesPanel.vue?vue&type=template&id=8a32eaa4

const LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_1 = {
  key: 0,
  class: "fwcc-note is-error",
  role: "alert"
};
const LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_2 = {
  class: "fwcc-list"
};
const LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_3 = {
  class: "fwcc-list__main"
};
const LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_4 = {
  class: "fwcc-list__name"
};
const LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_5 = {
  key: 0,
  class: "fwcc-badge"
};
const LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_6 = ["disabled", "onClick"];
const LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_7 = ["disabled", "title", "aria-label", "onClick"];
const LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_8 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "icon-delete",
  "aria-hidden": "true"
}, null, -1);
const LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_9 = [LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_8];
const LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_10 = {
  class: "fwcc-search"
};
const LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_11 = ["id"];
const LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_12 = {
  value: ""
};
const LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_13 = ["value"];
const LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_14 = ["disabled"];
function LanguagesPanelvue_type_template_id_8a32eaa4_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_FormRow = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FormRow");
  const _component_SidePanel = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SidePanel");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_SidePanel, {
    open: _ctx.open,
    size: "narrow",
    title: _ctx.tr('UiManageLanguages'),
    "close-label": _ctx.tr('UiClose'),
    "onUpdate:open": _cache[2] || (_cache[2] = $event => _ctx.$emit('close'))
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [_ctx.error ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_1, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.error), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiLanguagesIntro')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_2, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.languages, l => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
        key: l
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.names[l] || l), 1)]), l === _ctx.config.defaultLanguage ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiDefaultLanguage')), 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
        key: 1
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
        type: "button",
        class: "fwcc-link",
        disabled: _ctx.busy,
        onClick: $event => _ctx.$emit('standard', l)
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiMakeDefault')), 9, LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_6), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
        type: "button",
        class: "fwcc-icon",
        disabled: _ctx.busy,
        title: _ctx.tr('UiRemoveNamed', _ctx.names[l] || l),
        "aria-label": _ctx.tr('UiRemoveNamed', _ctx.names[l] || l),
        onClick: $event => _ctx.$emit('remove', l)
      }, LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_9, 8, LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_7)], 64))]);
    }), 128))]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
      label: _ctx.tr('UiAddLanguage'),
      help: _ctx.tr('UiAddLanguageHelp'),
      wide: ""
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_10, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
        id: id,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.added = $event),
        class: "browser-default fwcc-input"
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("option", LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_12, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiChoose')), 1), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.others, l => {
        return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("option", {
          key: l,
          value: l
        }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.names[l]), 9, LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_13);
      }), 128))], 8, LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_11), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelSelect"], _ctx.added]]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
        type: "button",
        class: "btn btn-outline",
        disabled: !_ctx.added || _ctx.busy,
        onClick: _cache[1] || (_cache[1] = (...args) => _ctx.add && _ctx.add(...args))
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiAdd')), 9, LanguagesPanelvue_type_template_id_8a32eaa4_hoisted_14)])]),
      _: 1
    }, 8, ["label", "help"])]),
    _: 1
  }, 8, ["open", "title", "close-label"]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/LanguagesPanel.vue?vue&type=template&id=8a32eaa4

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/LanguagesPanel.vue?vue&type=script&lang=ts




/* harmony default export */ var LanguagesPanelvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    FormRow: FormRow,
    SidePanel: SidePanel
  },
  props: {
    open: {
      type: Boolean,
      required: true
    },
    config: {
      type: Object,
      required: true
    },
    languages: {
      type: Array,
      required: true
    },
    names: {
      type: Object,
      required: true
    },
    busy: {
      type: Boolean,
      required: true
    },
    error: {
      type: String,
      default: ''
    }
  },
  emits: ['close', 'add', 'remove', 'standard'],
  data() {
    return {
      added: ''
    };
  },
  computed: {
    others() {
      return Object.keys(this.names).filter(l => this.languages.indexOf(l) < 0);
    }
  },
  methods: {
    tr: tr,
    add() {
      this.$emit('add', this.added);
      this.added = '';
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/LanguagesPanel.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/LanguagesPanel.vue



LanguagesPanelvue_type_script_lang_ts.render = LanguagesPanelvue_type_template_id_8a32eaa4_render

/* harmony default export */ var LanguagesPanel = (LanguagesPanelvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/PreviewPane.vue?vue&type=template&id=b4a0369a

const PreviewPanevue_type_template_id_b4a0369a_hoisted_1 = ["aria-label"];
const PreviewPanevue_type_template_id_b4a0369a_hoisted_2 = {
  class: "fwcc-preview__tools"
};
const PreviewPanevue_type_template_id_b4a0369a_hoisted_3 = {
  key: 0,
  class: "fwcc-row__help fwcc-preview__height"
};
const PreviewPanevue_type_template_id_b4a0369a_hoisted_4 = ["src", "title"];
const PreviewPanevue_type_template_id_b4a0369a_hoisted_5 = {
  key: 1,
  class: "fwcc-row__help"
};
const PreviewPanevue_type_template_id_b4a0369a_hoisted_6 = {
  key: 2,
  class: "fwcc-row__help"
};
function PreviewPanevue_type_template_id_b4a0369a_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_SegmentedSwitch = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SegmentedSwitch");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", {
    ref: "pane",
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcc-preview", {
      'is-open': _ctx.open
    }]),
    "aria-label": _ctx.tr('UiPreview'),
    onKeydown: [_cache[5] || (_cache[5] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withKeys"])($event => _ctx.$emit('close'), ["esc"])), _cache[6] || (_cache[6] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withKeys"])((...args) => _ctx.stay && _ctx.stay(...args), ["tab"]))]
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", PreviewPanevue_type_template_id_b4a0369a_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    ref: "close",
    type: "button",
    class: "btn btn-outline fwcc-small fwcc-preview__close",
    onClick: _cache[0] || (_cache[0] = $event => _ctx.$emit('close'))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiClose')), 513), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_SegmentedSwitch, {
    modelValue: _ctx.view,
    "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => _ctx.view = $event),
    label: _ctx.tr('UiPreviewView'),
    options: _ctx.views
  }, null, 8, ["modelValue", "label", "options"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_SegmentedSwitch, {
    modelValue: _ctx.device,
    "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => _ctx.device = $event),
    label: _ctx.tr('UiPreviewDevice'),
    options: _ctx.devices
  }, null, 8, ["modelValue", "label", "options"]), _ctx.colorMode === 'auto' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_SegmentedSwitch, {
    key: 0,
    modelValue: _ctx.mode,
    "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => _ctx.mode = $event),
    label: _ctx.tr('UiPreviewMode'),
    options: _ctx.modes
  }, null, 8, ["modelValue", "label", "options"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.places.length > 1 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_SegmentedSwitch, {
    key: 1,
    modelValue: _ctx.chosenPlace,
    "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => _ctx.chosenPlace = $event),
    label: _ctx.tr('UiPreviewPlace'),
    options: _ctx.places
  }, null, 8, ["modelValue", "label", "options"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), _ctx.heightText ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", PreviewPanevue_type_template_id_b4a0369a_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.heightText), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
    ref: "stage",
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcc-preview__stage", {
      'is-phone': _ctx.device === 'phone'
    }]),
    style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])({
      height: `${Math.round(_ctx.size.height * _ctx.scale)}px`
    })
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("iframe", {
    ref: "frame",
    class: "fwcc-preview__frame",
    sandbox: "allow-scripts",
    tabindex: "-1",
    src: _ctx.url,
    title: _ctx.tr('UiPreview'),
    style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])(_ctx.frameStyle)
  }, null, 12, PreviewPanevue_type_template_id_b4a0369a_hoisted_4)], 6), _ctx.remark ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", PreviewPanevue_type_template_id_b4a0369a_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.remark)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.config ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", PreviewPanevue_type_template_id_b4a0369a_hoisted_6, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiPreviewHelp')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 42, PreviewPanevue_type_template_id_b4a0369a_hoisted_1);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/PreviewPane.vue?vue&type=template&id=b4a0369a

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/PreviewPane.vue?vue&type=script&lang=ts



/** the exception for the signal of the browser, also the visitor who sends it */
const SIGNAL = 'us-gpc';
const SIZES = {
  desktop: {
    width: 1000,
    height: 720
  },
  phone: {
    width: 375,
    height: 700
  }
};
/* harmony default export */ var PreviewPanevue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    SegmentedSwitch: SegmentedSwitch
  },
  props: {
    url: {
      type: String,
      required: true
    },
    config: {
      type: Object,
      default: null
    },
    colorMode: {
      type: String,
      required: true
    },
    language: {
      type: String,
      required: true
    },
    /** of the user, not of the banner */
    uiLanguage: {
      type: String,
      default: ''
    },
    /** on a narrow window the preview covers the form while it is open */
    open: {
      type: Boolean,
      default: false
    },
    /** what to show for the text somebody writes, null: what was there before */
    look: {
      type: Object,
      default: null
    }
  },
  emits: ['close'],
  data() {
    return {
      view: 'first',
      device: window.innerWidth < 800 ? 'phone' : 'desktop',
      mode: 'light',
      /** the exception of the visitor who looks at the banner, empty: the rule for everybody */
      chosenPlace: '',
      /** the choice before the look of a text took its place */
      before: null,
      ready: false,
      /** what the banner in the frame needs, in its own pixels; 0: it shows none */
      height: 0,
      width: 500,
      observer: null
    };
  },
  computed: {
    views() {
      return [{
        value: 'first',
        label: tr('UiPreviewFirst')
      }, {
        value: 'settings',
        label: tr('UiPreviewSettings')
      }];
    },
    devices() {
      return [{
        value: 'desktop',
        label: tr('UiPreviewDesktop')
      }, {
        value: 'phone',
        label: tr('UiPreviewPhone')
      }];
    },
    modes() {
      return [{
        value: 'light',
        label: tr('UiPreviewLight')
      }, {
        value: 'dark',
        label: tr('UiPreviewDark')
      }];
    },
    /** the exceptions that change something in this banner */
    places() {
      const isEverywhere = (this.config || {}).gpc === 'reject';
      return [{
        value: '',
        label: tr('UiPlace_all')
      }, ...(isEverywhere ? [{
        value: SIGNAL,
        label: tr('UiPlace_signal')
      }] : []), ...this.regions.map(id => ({
        value: id,
        label: tr(`UiPlace_${id.slice(0, 2)}`)
      }))];
    },
    regions() {
      return (this.config || {}).regions || [];
    },
    /** A bar covers the page over its whole width, so its height says how much stays free. */
    heightText() {
      const design = (this.config || {}).design || {};
      if (design.layout !== 'bar' || this.view !== 'first' || !this.height) {
        return '';
      }
      const {
        width,
        height
      } = this.size;
      if (this.height > height) {
        return tr('UiPreviewHeightFull', this.height, height);
      }
      return tr('UiPreviewHeight', this.height, percent(this.height / height, this.uiLanguage), width, height);
    },
    /** what the picture alone does not say */
    remark() {
      if (this.view !== 'first') {
        return '';
      }
      if (this.place !== SIGNAL && (this.config || {}).quiet) {
        return 'UiPreviewQuiet';
      }
      const isLater = !!(this.config || {}).later;
      return {
        [SIGNAL]: 'UiPreviewNoBanner',
        'fr-cnil': 'UiPreviewExempt'
      }[this.place] || (isLater ? 'UiPreviewLater' : '');
    },
    place() {
      return this.places.some(p => p.value === this.chosenPlace) ? this.chosenPlace : '';
    },
    size() {
      return SIZES[this.device];
    },
    scale() {
      return Math.min(1, this.width / this.size.width);
    },
    frameStyle() {
      return {
        width: `${this.size.width}px`,
        height: `${this.size.height}px`,
        transform: `scale(${this.scale})`
      };
    },
    /** what the frame gets; a string, so that only a real change sends it again */
    message() {
      if (!this.config) {
        return '';
      }
      const design = this.config.design;
      const matomo = this.config.matomo || {};
      const place = {
        rules: this.place ? [this.place] : [],
        hybrid: !!matomo.hybrid
      };
      // where the signal counts everywhere it is no exception, but its visitor needs one here
      const regions = this.regions.filter(id => id !== this.place).concat(place.rules);
      const colorMode = this.colorMode === 'auto' ? this.mode : this.colorMode;
      return JSON.stringify({
        fwConsentPreview: {
          language: this.language,
          config: Object.assign(Object.assign({}, this.config), {}, {
            design: Object.assign(Object.assign({}, design), {}, {
              colorMode
            }),
            preview: this.view,
            place,
            regions
          })
        }
      });
    }
  },
  watch: {
    message() {
      this.send();
    },
    look(look, last) {
      const isUntouched = !!last && this.chosenPlace === last.place && this.view === last.view;
      const now = {
        place: this.chosenPlace,
        view: this.view
      };
      const next = look || isUntouched && this.before || now;
      this.before = look ? isUntouched && this.before || now : null;
      this.chosenPlace = next.place;
      this.view = next.view;
    },
    open(open) {
      if (open) {
        this.$nextTick(() => this.$refs.close.focus());
      }
    }
  },
  mounted() {
    window.addEventListener('message', this.onMessage);
    const stage = this.$refs.stage;
    this.width = stage.clientWidth || this.width;
    if (typeof ResizeObserver === 'function') {
      this.observer = new ResizeObserver(() => {
        this.width = stage.clientWidth || this.width;
        // a wide window shows form and preview side by side: nothing is left to close
        if (this.open && getComputedStyle(this.$refs.close).display === 'none') {
          this.$emit('close');
        }
      });
      this.observer.observe(stage);
    }
  },
  beforeUnmount() {
    window.removeEventListener('message', this.onMessage);
    if (this.observer) {
      this.observer.disconnect();
    }
  },
  methods: {
    tr: tr,
    /** While the preview covers the form the focus stays in it, so Escape always works. */
    stay(event) {
      if (!this.open) {
        return;
      }
      const pane = this.$refs.pane;
      const all = Array.from(pane.querySelectorAll('button')).filter(button => button.tabIndex >= 0 && button.getClientRects().length > 0);
      const last = all[all.length - 1];
      const [from, to] = event.shiftKey ? [all[0], last] : [last, all[0]];
      if (document.activeElement === from) {
        event.preventDefault();
        to.focus();
      }
    },
    onMessage(event) {
      const frame = this.$refs.frame;
      if (!frame || event.source !== frame.contentWindow) {
        return;
      }
      const [, height] = /^fwConsentPreviewHeight:(\d{1,5})$/.exec(String(event.data)) || [];
      if (height) {
        this.height = Number(height);
      } else if (event.data === 'fwConsentPreviewReady') {
        this.ready = true;
        this.send();
      }
    },
    send() {
      const frame = this.$refs.frame;
      if (this.ready && this.message && frame && frame.contentWindow) {
        // the frame is sandboxed, so it has no origin of its own that could be named here
        frame.contentWindow.postMessage(this.message, '*');
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/PreviewPane.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/PreviewPane.vue



PreviewPanevue_type_script_lang_ts.render = PreviewPanevue_type_template_id_b4a0369a_render

/* harmony default export */ var PreviewPane = (PreviewPanevue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/PublishPanel.vue?vue&type=template&id=0c3a1bbf

const PublishPanelvue_type_template_id_0c3a1bbf_hoisted_1 = {
  key: 0,
  class: "fwcc-note is-error",
  role: "alert"
};
const PublishPanelvue_type_template_id_0c3a1bbf_hoisted_2 = {
  class: "fwcc-bullets"
};
const PublishPanelvue_type_template_id_0c3a1bbf_hoisted_3 = ["onClick"];
const PublishPanelvue_type_template_id_0c3a1bbf_hoisted_4 = {
  key: 0,
  class: "fwcc-bullets"
};
const PublishPanelvue_type_template_id_0c3a1bbf_hoisted_5 = {
  key: 1
};
const PublishPanelvue_type_template_id_0c3a1bbf_hoisted_6 = {
  key: 2,
  class: "fwcc-note is-warn"
};
const PublishPanelvue_type_template_id_0c3a1bbf_hoisted_7 = {
  key: 3,
  class: "fwcc-note is-warn"
};
const PublishPanelvue_type_template_id_0c3a1bbf_hoisted_8 = ["open"];
const PublishPanelvue_type_template_id_0c3a1bbf_hoisted_9 = {
  class: "fwcc-bullets"
};
const PublishPanelvue_type_template_id_0c3a1bbf_hoisted_10 = ["onClick"];
const PublishPanelvue_type_template_id_0c3a1bbf_hoisted_11 = ["id"];
const PublishPanelvue_type_template_id_0c3a1bbf_hoisted_12 = ["disabled"];
function PublishPanelvue_type_template_id_0c3a1bbf_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_CheckBox = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("CheckBox");
  const _component_FormRow = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FormRow");
  const _component_SidePanel = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SidePanel");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_SidePanel, {
    open: _ctx.open,
    size: "narrow",
    "initial-focus": "panel",
    title: _ctx.tr('UiPublishTitle'),
    "close-label": _ctx.tr('UiClose'),
    "onUpdate:open": _cache[5] || (_cache[5] = $event => _ctx.$emit('close'))
  }, {
    footer: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [!_ctx.stops.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_CheckBox, {
      key: 0,
      modelValue: _ctx.confirmed,
      "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => _ctx.confirmed = $event),
      class: "fwcc-confirm",
      label: _ctx.tr('ConfirmationText')
    }, null, 8, ["modelValue", "label"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline",
      onClick: _cache[3] || (_cache[3] = $event => _ctx.$emit('close'))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCancel')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn fwci-primary",
      disabled: _ctx.stops.length > 0 || !_ctx.confirmed || _ctx.busy,
      onClick: _cache[4] || (_cache[4] = $event => _ctx.$emit('publish', {
        askAgain: !!_ctx.banner.lastVersion && _ctx.askAgain,
        note: _ctx.note
      }))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.busy ? 'UiPublishing' : 'UiPublish')), 9, PublishPanelvue_type_template_id_0c3a1bbf_hoisted_12)]),
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [_ctx.error ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", PublishPanelvue_type_template_id_0c3a1bbf_hoisted_1, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.error), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.stops.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 1
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiPublishStops')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", PublishPanelvue_type_template_id_0c3a1bbf_hoisted_2, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.stops, issue => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
        key: issue.path
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
        type: "button",
        class: "fwcc-link",
        onClick: $event => _ctx.$emit('go', issue.path)
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(issue.text), 9, PublishPanelvue_type_template_id_0c3a1bbf_hoisted_3)]);
    }), 128))])], 64)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 2
    }, [_ctx.banner.lastVersion ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 0
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiPublishChanges', _ctx.banner.lastVersion)), 1), _ctx.shown.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("ul", PublishPanelvue_type_template_id_0c3a1bbf_hoisted_4, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.shown, change => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
        key: `${change.code} ${change.name}`
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.changeText(change)), 1);
    }), 128))])) : !_ctx.changes.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", PublishPanelvue_type_template_id_0c3a1bbf_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiNoChanges')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.banner.newMatomoUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", PublishPanelvue_type_template_id_0c3a1bbf_hoisted_6, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiPublishMoved', _ctx.banner.matomoUrl, _ctx.banner.newMatomoUrl)), 1)) : _ctx.replaceCode ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", PublishPanelvue_type_template_id_0c3a1bbf_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiPublishReplace')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CheckBox, {
      modelValue: _ctx.askAgain,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.askAgain = $event),
      label: _ctx.tr('UiAskAgain'),
      help: _ctx.tr(_ctx.recommended ? 'UiAskAgainYes' : 'UiAskAgainNo')
    }, null, 8, ["modelValue", "label", "help"])], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.hints.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("details", {
      key: 1,
      class: "fwcc-fold",
      open: !_ctx.banner.lastVersion
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("summary", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiIssuesHints', _ctx.hints.length)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", PublishPanelvue_type_template_id_0c3a1bbf_hoisted_9, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.hints, issue => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
        key: `${issue.path} ${issue.text}`
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
        type: "button",
        class: "fwcc-link",
        onClick: $event => _ctx.$emit('go', issue.path)
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(issue.text), 9, PublishPanelvue_type_template_id_0c3a1bbf_hoisted_10)]);
    }), 128))])], 8, PublishPanelvue_type_template_id_0c3a1bbf_hoisted_8)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
      label: _ctx.tr('UiNoteOptional'),
      wide: ""
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
        id: id,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => _ctx.note = $event),
        type: "text",
        maxlength: "500",
        class: "browser-default fwcc-input"
      }, null, 8, PublishPanelvue_type_template_id_0c3a1bbf_hoisted_11), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.note]])]),
      _: 1
    }, 8, ["label"])], 64))]),
    _: 1
  }, 8, ["open", "title", "close-label"]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/PublishPanel.vue?vue&type=template&id=0c3a1bbf

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/PublishPanel.vue?vue&type=script&lang=ts





/* harmony default export */ var PublishPanelvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    CheckBox: CheckBox,
    FormRow: FormRow,
    SidePanel: SidePanel
  },
  props: {
    open: {
      type: Boolean,
      required: true
    },
    banner: {
      type: Object,
      required: true
    },
    issues: {
      type: Array,
      required: true
    },
    changes: {
      type: Array,
      required: true
    },
    recommended: {
      type: Boolean,
      required: true
    },
    replaceCode: {
      type: Boolean,
      required: true
    },
    busy: {
      type: Boolean,
      required: true
    },
    error: {
      type: String,
      default: ''
    }
  },
  emits: ['close', 'publish', 'go'],
  data() {
    return {
      askAgain: false,
      confirmed: false,
      note: ''
    };
  },
  computed: {
    stops() {
      return this.issues.filter(i => i.level !== 'warn');
    },
    /** a new address has a note of its own */
    shown() {
      return this.changes.filter(c => c.code !== 'address');
    },
    hints() {
      return this.issues.filter(i => i.level === 'warn');
    }
  },
  watch: {
    open: {
      immediate: true,
      handler(open) {
        if (open) {
          this.askAgain = this.recommended;
          this.confirmed = false;
          this.note = '';
        }
      }
    }
  },
  methods: {
    tr: tr,
    changeText: changeText
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/PublishPanel.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/PublishPanel.vue



PublishPanelvue_type_script_lang_ts.render = PublishPanelvue_type_template_id_0c3a1bbf_render

/* harmony default export */ var PublishPanel = (PublishPanelvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/RegionsTab.vue?vue&type=template&id=7faf6616

const RegionsTabvue_type_template_id_7faf6616_hoisted_1 = {
  class: "fwcc-tab"
};
const RegionsTabvue_type_template_id_7faf6616_hoisted_2 = {
  class: "fwcc-place",
  "data-path": "regions",
  tabindex: "-1"
};
const RegionsTabvue_type_template_id_7faf6616_hoisted_3 = {
  key: 0,
  class: "fwcc-note is-error",
  role: "alert"
};
const RegionsTabvue_type_template_id_7faf6616_hoisted_4 = {
  class: "fwcc-region"
};
const RegionsTabvue_type_template_id_7faf6616_hoisted_5 = ["id"];
const RegionsTabvue_type_template_id_7faf6616_hoisted_6 = ["value", "disabled"];
const RegionsTabvue_type_template_id_7faf6616_hoisted_7 = {
  role: "status"
};
const RegionsTabvue_type_template_id_7faf6616_hoisted_8 = ["id"];
const RegionsTabvue_type_template_id_7faf6616_hoisted_9 = {
  value: "",
  disabled: ""
};
const RegionsTabvue_type_template_id_7faf6616_hoisted_10 = ["value"];
const RegionsTabvue_type_template_id_7faf6616_hoisted_11 = ["id"];
const RegionsTabvue_type_template_id_7faf6616_hoisted_12 = ["value"];
const RegionsTabvue_type_template_id_7faf6616_hoisted_13 = {
  class: "fwcc-row fwcc-row--wide",
  "data-path": "regions.fr-cnil"
};
const RegionsTabvue_type_template_id_7faf6616_hoisted_14 = {
  class: "fwcc-duty"
};
function RegionsTabvue_type_template_id_7faf6616_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_PageLink = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PageLink");
  const _component_FormRow = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FormRow");
  const _component_StayNote = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("StayNote");
  const _component_RegionCard = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("RegionCard");
  const _component_CheckBox = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("CheckBox");
  const _component_ReportLink = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ReportLink");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", RegionsTabvue_type_template_id_7faf6616_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", RegionsTabvue_type_template_id_7faf6616_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiRegionsIntro')), 1), _ctx.error ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", RegionsTabvue_type_template_id_7faf6616_hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.error) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwcc-link",
    onClick: _cache[0] || (_cache[0] = (...args) => _ctx.load && _ctx.load(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiTryAgain')), 1)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.lacksPlace ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", {
    key: 1,
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcc-note", {
      'is-warn': _ctx.signal === 'law' || _ctx.isExempt
    }])
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiNeed_noPlace')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_PageLink, {
    page: _ctx.page('place')
  }, null, 8, ["page"])], 2)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("section", RegionsTabvue_type_template_id_7faf6616_hoisted_4, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiRegionBase')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`UiRegionBase${_ctx.config.behaviour.opens === 'never' ? 'Quiet' : 'Text'}`)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
    label: _ctx.tr('UiMatomoMode'),
    help: _ctx.tr(`UiMatomoMode_${_ctx.measuring}Help`),
    path: "matomo.mode",
    wide: ""
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
      id
    }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
      id: id,
      "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => _ctx.measuring = $event),
      class: "browser-default fwcc-input"
    }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(['consent', 'cookieless', 'stay', 'off'], mode => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("option", {
        key: mode,
        value: mode,
        disabled: ['consent', 'cookieless'].includes(mode) && !_ctx.hasServices
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`UiMatomoMode_${mode}`)), 9, RegionsTabvue_type_template_id_7faf6616_hoisted_6);
    }), 64))], 8, RegionsTabvue_type_template_id_7faf6616_hoisted_5), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelSelect"], _ctx.measuring]])]),
    _: 1
  }, 8, ["label", "help"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", RegionsTabvue_type_template_id_7faf6616_hoisted_7, [_ctx.parted && _ctx.isGone && _ctx.measuring === 'stay' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_StayNote, {
    key: 0,
    parted: _ctx.parted,
    language: _ctx.language,
    "can-undo": _ctx.canUndo,
    onUndo: _ctx.undo
  }, null, 8, ["parted", "language", "can-undo", "onUndo"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), ['consent', 'cookieless'].includes(_ctx.measuring) && !_ctx.isObvious ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_FormRow, {
    key: 0,
    label: _ctx.tr('UiMatomoService'),
    help: _ctx.lacksService ? _ctx.tr('UiMatomoServiceNone') : '',
    path: "matomo.service",
    wide: ""
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
      id
    }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
      id: id,
      "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => _ctx.draft.matomo.service = $event),
      class: "browser-default fwcc-input"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("option", RegionsTabvue_type_template_id_7faf6616_hoisted_9, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiChoose')), 1), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.config.services, service => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("option", {
        key: service.id,
        value: service.id
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.serviceName(service, _ctx.language)), 9, RegionsTabvue_type_template_id_7faf6616_hoisted_10);
    }), 128))], 8, RegionsTabvue_type_template_id_7faf6616_hoisted_8), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelSelect"], _ctx.draft.matomo.service]])]),
    _: 1
  }, 8, ["label", "help"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_RegionCard, {
    title: _ctx.tr('UiGpc'),
    "laws-title": _ctx.tr('UiGpcLaws'),
    "is-on": _ctx.signal === 'law',
    needs: _ctx.signal === 'law' && _ctx.known ? _ctx.needsOfUsa(_ctx.known) : [],
    "lacks-place": _ctx.signal === 'law' && _ctx.lacksPlace,
    rule: _ctx.ruleOf('us-gpc'),
    "ui-language": _ctx.uiLanguage
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiGpcText')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
      label: _ctx.tr('UiGpcCounts'),
      path: "behaviour.gpc",
      wide: ""
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
        id: id,
        "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => _ctx.signal = $event),
        class: "browser-default fwcc-input"
      }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(['law', 'everywhere', 'nowhere'], where => {
        return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("option", {
          key: where,
          value: where
        }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`UiGpc_${where}`)), 9, RegionsTabvue_type_template_id_7faf6616_hoisted_12);
      }), 64))], 8, RegionsTabvue_type_template_id_7faf6616_hoisted_11), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelSelect"], _ctx.signal]])]),
      _: 1
    }, 8, ["label"])]),
    _: 1
  }, 8, ["title", "laws-title", "is-on", "needs", "lacks-place", "rule", "ui-language"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_RegionCard, {
    title: _ctx.tr('UiFrance'),
    "laws-title": _ctx.tr('UiFranceLaws'),
    "is-on": _ctx.isExempt,
    needs: _ctx.known ? _ctx.needsOfFrance(_ctx.known) : [],
    "lacks-place": _ctx.lacksPlace,
    rule: _ctx.ruleOf('fr-cnil'),
    "ui-language": _ctx.uiLanguage
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(['Who', 'What', 'Then'], part => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", {
        key: part
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("strong", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`UiFrance${part}Title`)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`UiFrance${part}`)), 1)]);
    }), 64)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", RegionsTabvue_type_template_id_7faf6616_hoisted_13, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CheckBox, {
      "model-value": _ctx.isExempt,
      label: _ctx.tr('UiFranceSwitch'),
      "onUpdate:modelValue": _ctx.setExempt
    }, null, 8, ["model-value", "label", "onUpdate:modelValue"])])]),
    _: 1
  }, 8, ["title", "laws-title", "is-on", "needs", "lacks-place", "rule", "ui-language"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ReportLink, {
    place: "regions",
    topic: "region"
  }), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", RegionsTabvue_type_template_id_7faf6616_hoisted_14, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiRegionsDuty')), 1)]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/RegionsTab.vue?vue&type=template&id=7faf6616

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/PageLink.vue?vue&type=template&id=9d4db136

const PageLinkvue_type_template_id_9d4db136_hoisted_1 = ["href"];
const PageLinkvue_type_template_id_9d4db136_hoisted_2 = {
  key: 1
};
function PageLinkvue_type_template_id_9d4db136_render(_ctx, _cache, $props, $setup, $data, $options) {
  return _ctx.page.url ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 0,
    href: _ctx.page.url,
    target: "_blank",
    rel: "noreferrer noopener"
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.page.name), 9, PageLinkvue_type_template_id_9d4db136_hoisted_1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PageLinkvue_type_template_id_9d4db136_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiNeedSuperuser', _ctx.page.name)), 1));
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/PageLink.vue?vue&type=template&id=9d4db136

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/PageLink.vue?vue&type=script&lang=ts


/* harmony default export */ var PageLinkvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    page: {
      type: Object,
      required: true
    }
  },
  methods: {
    tr: tr
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/PageLink.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/PageLink.vue



PageLinkvue_type_script_lang_ts.render = PageLinkvue_type_template_id_9d4db136_render

/* harmony default export */ var PageLink = (PageLinkvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/RegionCard.vue?vue&type=template&id=1f3340ae

const RegionCardvue_type_template_id_1f3340ae_hoisted_1 = {
  class: "fwcc-region"
};
const RegionCardvue_type_template_id_1f3340ae_hoisted_2 = ["aria-label"];
const RegionCardvue_type_template_id_1f3340ae_hoisted_3 = {
  key: 1,
  class: "fwcc-fold"
};
const RegionCardvue_type_template_id_1f3340ae_hoisted_4 = {
  class: "fwcc-bullets"
};
const RegionCardvue_type_template_id_1f3340ae_hoisted_5 = ["href"];
const RegionCardvue_type_template_id_1f3340ae_hoisted_6 = {
  class: "fwcc-muted"
};
function RegionCardvue_type_template_id_1f3340ae_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_PageLink = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PageLink");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", RegionCardvue_type_template_id_1f3340ae_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.title) + " ", 1), _ctx.isOn && (_ctx.lacksPlace || _ctx.needs.length) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
    key: 0,
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcc-badge", _ctx.isWaiting ? 'is-warn' : 'is-live'])
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.isWaiting ? 'UiNeedsWaiting' : 'UiNeedsReady')), 3)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "default"), _ctx.needs.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("ul", {
    key: 0,
    class: "fwcc-needs",
    "aria-label": _ctx.tr('UiNeeds')
  }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.needs, need => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: need.texts[0]
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcc-badge", {
        'is-live': need.state === 'ok',
        'is-warn': _ctx.isOn && need.state === 'missing'
      }])
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`UiNeed_${need.state}`)), 3), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(' ') + " "), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(need.texts.map(text => _ctx.tr(text)).join(' ')) + " ", 1), need.page ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_PageLink, {
      key: 0,
      page: need.page
    }, null, 8, ["page"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])]);
  }), 128))], 8, RegionCardvue_type_template_id_1f3340ae_hoisted_2)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.rule && _ctx.laws.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("details", RegionCardvue_type_template_id_1f3340ae_hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("summary", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.lawsTitle), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", RegionCardvue_type_template_id_1f3340ae_hoisted_4, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.laws, law => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: law.source + law.law
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
      href: law.source,
      target: "_blank",
      rel: "noreferrer noopener"
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(law.law), 9, RegionCardvue_type_template_id_1f3340ae_hoisted_5), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(law.from > _ctx.today ? _ctx.tr('UiLawFrom', _ctx.date(law.from)) : ''), 1)]);
  }), 128))]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", RegionCardvue_type_template_id_1f3340ae_hoisted_6, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiLawsChecked', _ctx.date(_ctx.rule.checked))), 1)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/RegionCard.vue?vue&type=template&id=1f3340ae

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/RegionCard.vue?vue&type=script&lang=ts



/* harmony default export */ var RegionCardvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    PageLink: PageLink
  },
  props: {
    title: {
      type: String,
      required: true
    },
    lawsTitle: {
      type: String,
      required: true
    },
    isOn: {
      type: Boolean,
      required: true
    },
    needs: {
      type: Array,
      required: true
    },
    /** Matomo cannot tell where visitors come from: the tab says so once for all exceptions */
    lacksPlace: {
      type: Boolean,
      default: false
    },
    /** the laws and their places, once the server has answered */
    rule: {
      type: Object,
      default: null
    },
    uiLanguage: {
      type: String,
      required: true
    }
  },
  computed: {
    isWaiting() {
      return this.lacksPlace || this.needs.some(need => need.state === 'missing' || need.blocks);
    },
    today() {
      return new Date().toISOString().slice(0, 10);
    },
    /** Places that share a law have one line. */
    laws() {
      const places = this.rule ? this.rule.places : [];
      return places.filter((p, i) => places.findIndex(other => other.law === p.law) === i);
    }
  },
  methods: {
    tr: tr,
    date(iso) {
      return day(iso, this.uiLanguage);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/RegionCard.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/RegionCard.vue



RegionCardvue_type_script_lang_ts.render = RegionCardvue_type_template_id_1f3340ae_render

/* harmony default export */ var RegionCard = (RegionCardvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/StayNote.vue?vue&type=template&id=67211e0c

const StayNotevue_type_template_id_67211e0c_hoisted_1 = {
  class: "fwcc-note"
};
const StayNotevue_type_template_id_67211e0c_hoisted_2 = {
  key: 0,
  class: "fwcc-note__text"
};
function StayNotevue_type_template_id_67211e0c_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", StayNotevue_type_template_id_67211e0c_hoisted_1, [_ctx.$slots.default ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", StayNotevue_type_template_id_67211e0c_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "default")])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiStayRemoved', _ctx.names)) + " ", 1), _ctx.canUndo ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 1,
    type: "button",
    class: "fwcc-link",
    onClick: _cache[0] || (_cache[0] = $event => _ctx.$emit('undo'))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiUndo')), 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 2
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiNoUndo', _ctx.category)), 1)], 64))]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/StayNote.vue?vue&type=template&id=67211e0c

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/StayNote.vue?vue&type=script&lang=ts



/* harmony default export */ var StayNotevue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    parted: {
      type: Object,
      required: true
    },
    language: {
      type: String,
      required: true
    },
    canUndo: {
      type: Boolean,
      required: true
    }
  },
  emits: ['undo'],
  computed: {
    category() {
      return categoryName(this.parted.category, this.language);
    },
    names() {
      const names = [serviceName(this.parted.service, this.language)];
      return names.concat(this.parted.isCategoryGone ? this.category : []).join(', ');
    }
  },
  methods: {
    tr: tr
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/StayNote.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/StayNote.vue



StayNotevue_type_script_lang_ts.render = StayNotevue_type_template_id_67211e0c_render

/* harmony default export */ var StayNote = (StayNotevue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/RegionsTab.vue?vue&type=script&lang=ts










const USA = 'us-gpc';
const FRANCE = 'fr-cnil';
/* harmony default export */ var RegionsTabvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    CheckBox: CheckBox,
    FormRow: FormRow,
    PageLink: PageLink,
    RegionCard: RegionCard,
    ReportLink: ReportLink,
    StayNote: StayNote
  },
  props: {
    config: {
      type: Object,
      required: true
    },
    language: {
      type: String,
      required: true
    },
    uiLanguage: {
      type: String,
      required: true
    },
    idSite: {
      type: Number,
      required: true
    },
    pages: {
      type: Object,
      required: true
    },
    /** what left the banner with the choice "always without cookies" */
    parted: {
      type: Object,
      default: null
    }
  },
  /** fill: the exception needs these texts, where the banner has none yet */
  emits: ['fill', 'parted'],
  data() {
    return {
      known: null,
      error: '',
      /** cookies after the consent were chosen here; the service that asks may still be missing */
      isOpen: false
    };
  },
  computed: {
    /** the editor's draft: the tabs change it in place, the editor watches it */
    draft() {
      return this.config;
    },
    /** where the signal of the browser counts as a refusal */
    signal: {
      get() {
        if (this.config.behaviour.gpc === 'reject') {
          return 'everywhere';
        }
        return this.config.regions.indexOf(USA) >= 0 ? 'law' : 'nowhere';
      },
      set(where) {
        this.draft.behaviour.gpc = where === 'everywhere' ? 'reject' : 'ask';
        this.set(USA, where === 'law');
        if (where !== 'nowhere') {
          this.$emit('fill', ['gpcNote', 'gpcDone']);
        }
      }
    },
    lacksPlace() {
      return !!this.known && this.known.matomo.place === '';
    },
    isExempt() {
      return this.config.regions.indexOf(FRANCE) >= 0;
    },
    /** "stay": without cookies for good. Then no service stands for Matomo, and nobody is asked. */
    measuring: {
      get() {
        const {
          mode,
          service
        } = this.config.matomo;
        return mode === 'cookieless' && !service && !this.isOpen ? 'stay' : mode;
      },
      set(mode) {
        if (mode === 'stay') {
          const parted = stopAsking(this.draft);
          if (parted) {
            this.$emit('parted', parted);
          }
        } else {
          if (!this.config.matomo.service) {
            this.putBack();
          }
          this.draft.matomo.mode = mode;
          fitMatomo(this.draft);
        }
        this.isOpen = mode === 'cookieless';
      }
    },
    canUndo() {
      return !!this.parted && canAskAgain(this.config, this.parted);
    },
    isGone() {
      return !!this.parted && isStillGone(this.config, this.parted);
    },
    hasServices() {
      return this.config.services.length > 0 || this.canUndo;
    },
    lacksService() {
      return this.measuring === 'cookieless' && !this.config.matomo.service;
    },
    /** only one service can stand for Matomo, and it does: nothing to choose */
    isObvious() {
      const fitting = this.config.services.filter(isMatomo);
      return fitting.length === 1 && fitting[0].id === this.config.matomo.service;
    }
  },
  mounted() {
    this.load();
  },
  methods: {
    tr: tr,
    serviceName: serviceName,
    async load() {
      this.error = '';
      try {
        this.known = await api.regions(this.idSite);
      } catch (e) {
        this.error = tr('UiRegionsFailed', besideRetry(errorText(e)));
      }
    },
    putBack() {
      if (this.parted && this.canUndo) {
        askAgain(this.draft, this.parted);
        this.$emit('parted', null);
      }
    },
    undo() {
      this.putBack();
      // the button is gone: on to the choice it took back
      const row = this.$el.querySelector('[data-path="matomo.mode"] select');
      if (row) {
        row.focus();
      }
    },
    set(id, isOn) {
      const others = this.config.regions.filter(other => other !== id);
      this.draft.regions = isOn ? others.concat(id) : others;
    },
    setExempt(isOn) {
      this.set(FRANCE, isOn);
      if (isOn) {
        this.$emit('fill', ['exemptTitle', 'exemptIntro', 'exemptNote']);
      }
    },
    ruleOf(id) {
      return this.known && this.known.rules.find(rule => rule.id === id) || null;
    },
    /** The page where a superuser changes it, for this website. */
    page(name) {
      const page = this.pages[name] || {
        name: '',
        url: ''
      };
      return Object.assign(Object.assign({}, page), {}, {
        url: page.url && `${page.url}&idSite=${this.idSite}`
      });
    },
    /** Matomo's page for this can change every website, and does not always choose this one. */
    enforced(state, text) {
      const page = this.page('exempt');
      return {
        state,
        texts: page.url ? [text, 'UiNeed_onlyHere'] : [text],
        page
      };
    },
    needsOfUsa({
      matomo
    }) {
      if (matomo.place === 'region') {
        return [{
          state: 'ok',
          texts: ['UiNeed_region']
        }];
      }
      return matomo.place ? [{
        state: 'note',
        texts: ['UiNeed_country'],
        page: this.page('place')
      }] : [];
    },
    /** What is missing comes first, what is there shares one line. */
    needsOfFrance({
      matomo
    }) {
      const {
        mode,
        service
      } = this.config.matomo;
      const needs = [];
      const ready = [];
      if (matomo.place) {
        ready.push('UiNeed_place');
      }
      if (this.measuring === 'stay') {
        return [{
          state: 'note',
          texts: ['UiNeed_stays'],
          blocks: true
        }];
      }
      if (mode === 'off' || !service) {
        needs.push({
          state: 'missing',
          texts: ['UiNeed_noMatomo']
        });
      }
      if (matomo.exempt) {
        ready.push('UiNeed_exempt');
      } else {
        needs.push(this.enforced('missing', 'UiNeed_notExempt'));
      }
      const notes = [];
      if (matomo.hybrid && mode === 'consent') {
        needs.push({
          state: 'missing',
          texts: ['UiNeed_hybridWaits']
        });
      } else if (matomo.hybrid) {
        ready.push('UiNeed_hybrid');
      } else if (this.isExempt) {
        notes.push(matomo.hybridAvailable ? this.enforced('note', 'UiNeed_hybridOff') : {
          state: 'note',
          texts: ['UiNeed_hybridLater']
        });
      }
      if (ready.length) {
        needs.push({
          state: 'ok',
          texts: ready
        });
      }
      return needs.concat(notes);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/RegionsTab.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/RegionsTab.vue



RegionsTabvue_type_script_lang_ts.render = RegionsTabvue_type_template_id_7faf6616_render

/* harmony default export */ var RegionsTab = (RegionsTabvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/ServicePanel.vue?vue&type=template&id=311eae3a

const ServicePanelvue_type_template_id_311eae3a_hoisted_1 = {
  key: 0,
  class: "fwcc-note"
};
const ServicePanelvue_type_template_id_311eae3a_hoisted_2 = {
  key: 1,
  class: "fwcc-note"
};
const ServicePanelvue_type_template_id_311eae3a_hoisted_3 = {
  class: "fwcc-grid"
};
const ServicePanelvue_type_template_id_311eae3a_hoisted_4 = ["id"];
const ServicePanelvue_type_template_id_311eae3a_hoisted_5 = ["id"];
const ServicePanelvue_type_template_id_311eae3a_hoisted_6 = ["value"];
const ServicePanelvue_type_template_id_311eae3a_hoisted_7 = ["id"];
const ServicePanelvue_type_template_id_311eae3a_hoisted_8 = ["id"];
const ServicePanelvue_type_template_id_311eae3a_hoisted_9 = ["id"];
const ServicePanelvue_type_template_id_311eae3a_hoisted_10 = ["id"];
const ServicePanelvue_type_template_id_311eae3a_hoisted_11 = ["id"];
const ServicePanelvue_type_template_id_311eae3a_hoisted_12 = ["id", "onUpdate:modelValue"];
const ServicePanelvue_type_template_id_311eae3a_hoisted_13 = {
  key: 0,
  class: "entityTable fwcc-storage"
};
const ServicePanelvue_type_template_id_311eae3a_hoisted_14 = {
  class: "fwcc-sr"
};
const ServicePanelvue_type_template_id_311eae3a_hoisted_15 = ["data-label"];
const ServicePanelvue_type_template_id_311eae3a_hoisted_16 = ["onUpdate:modelValue", "aria-label"];
const ServicePanelvue_type_template_id_311eae3a_hoisted_17 = ["value"];
const ServicePanelvue_type_template_id_311eae3a_hoisted_18 = ["data-label"];
const ServicePanelvue_type_template_id_311eae3a_hoisted_19 = ["onUpdate:modelValue", "aria-label"];
const ServicePanelvue_type_template_id_311eae3a_hoisted_20 = ["value"];
const ServicePanelvue_type_template_id_311eae3a_hoisted_21 = ["data-label"];
const ServicePanelvue_type_template_id_311eae3a_hoisted_22 = ["onUpdate:modelValue", "aria-label"];
const ServicePanelvue_type_template_id_311eae3a_hoisted_23 = ["data-label"];
const ServicePanelvue_type_template_id_311eae3a_hoisted_24 = ["onUpdate:modelValue", "aria-label"];
const ServicePanelvue_type_template_id_311eae3a_hoisted_25 = ["data-label"];
const ServicePanelvue_type_template_id_311eae3a_hoisted_26 = ["onUpdate:modelValue", "aria-label"];
const ServicePanelvue_type_template_id_311eae3a_hoisted_27 = ["title", "aria-label", "onClick"];
const ServicePanelvue_type_template_id_311eae3a_hoisted_28 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "icon-delete",
  "aria-hidden": "true"
}, null, -1);
const ServicePanelvue_type_template_id_311eae3a_hoisted_29 = [ServicePanelvue_type_template_id_311eae3a_hoisted_28];
const _hoisted_30 = {
  ref: "fold",
  class: "fwcc-fold"
};
const _hoisted_31 = ["id", "onUpdate:modelValue", "readonly", "placeholder"];
const _hoisted_32 = ["id", "readonly"];
const _hoisted_33 = ["id"];
function ServicePanelvue_type_template_id_311eae3a_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_LanguageTabs = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("LanguageTabs");
  const _component_FormRow = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FormRow");
  const _component_CheckBox = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("CheckBox");
  const _component_CodeFields = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("CodeFields");
  const _component_EditPanel = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("EditPanel");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_EditPanel, {
    open: _ctx.service !== null,
    title: _ctx.title,
    changed: _ctx.changed,
    onClose: _cache[14] || (_cache[14] = $event => _ctx.$emit('close')),
    onApply: _ctx.apply
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [_ctx.copy ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 0
    }, [_ctx.copy.template ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", ServicePanelvue_type_template_id_311eae3a_hoisted_1, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiTemplateNote')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.signal ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", ServicePanelvue_type_template_id_311eae3a_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.signal)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.languages.length > 1 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_LanguageTabs, {
      key: 2,
      modelValue: _ctx.shown,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.shown = $event),
      languages: _ctx.languages,
      names: _ctx.names
    }, null, 8, ["modelValue", "languages", "names"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", ServicePanelvue_type_template_id_311eae3a_hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
      label: _ctx.tr('UiServiceName'),
      path: _ctx.textPath('name')
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
        id: id,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => _ctx.texts.name = $event),
        type: "text",
        maxlength: "120",
        class: "browser-default fwcc-input"
      }, null, 8, ServicePanelvue_type_template_id_311eae3a_hoisted_4), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.texts.name]])]),
      _: 1
    }, 8, ["label", "path"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
      label: _ctx.tr('UiCategory'),
      path: `services.${_ctx.index}.category`
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
        id: id,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => _ctx.copy.category = $event),
        class: "browser-default fwcc-input"
      }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.categories, category => {
        return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("option", {
          key: category.id,
          value: category.id
        }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.isNew(category) ? _ctx.tr('UiNewCategory', _ctx.categoryName(category, _ctx.shown)) : _ctx.categoryName(category, _ctx.shown)), 9, ServicePanelvue_type_template_id_311eae3a_hoisted_6);
      }), 128))], 8, ServicePanelvue_type_template_id_311eae3a_hoisted_5), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelSelect"], _ctx.copy.category]])]),
      _: 1
    }, 8, ["label", "path"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
      label: _ctx.tr('UiPurpose'),
      help: _ctx.tr('UiPurposeHelp'),
      path: _ctx.textPath('purpose'),
      wide: ""
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("textarea", {
        id: id,
        "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => _ctx.texts.purpose = $event),
        rows: "3",
        class: "browser-default fwcc-input"
      }, null, 8, ServicePanelvue_type_template_id_311eae3a_hoisted_7), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.texts.purpose]])]),
      _: 1
    }, 8, ["label", "help", "path"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
      label: _ctx.tr('UiProvider'),
      path: `services.${_ctx.index}.provider`
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
        id: id,
        "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => _ctx.copy.provider = $event),
        type: "text",
        class: "browser-default fwcc-input"
      }, null, 8, ServicePanelvue_type_template_id_311eae3a_hoisted_8), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.copy.provider]])]),
      _: 1
    }, 8, ["label", "path"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
      label: _ctx.tr('UiAddress'),
      path: `services.${_ctx.index}.address`
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
        id: id,
        "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => _ctx.copy.address = $event),
        type: "text",
        class: "browser-default fwcc-input"
      }, null, 8, ServicePanelvue_type_template_id_311eae3a_hoisted_9), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.copy.address]])]),
      _: 1
    }, 8, ["label", "path"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
      label: _ctx.tr('UiCountries'),
      help: _ctx.tr('UiCountriesHelp'),
      path: `services.${_ctx.index}.countries`
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
        id: id,
        "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => _ctx.countries = $event),
        type: "text",
        class: "browser-default fwcc-input"
      }, null, 8, ServicePanelvue_type_template_id_311eae3a_hoisted_10), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.countries]])]),
      _: 1
    }, 8, ["label", "help", "path"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
      label: _ctx.tr('UiServicePrivacyUrl'),
      path: `services.${_ctx.index}.privacyUrl`
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
        id: id,
        "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => _ctx.copy.privacyUrl = $event),
        type: "url",
        placeholder: "https://",
        class: "browser-default fwcc-input"
      }, null, 8, ServicePanelvue_type_template_id_311eae3a_hoisted_11), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.copy.privacyUrl, void 0, {
        trim: true
      }]])]),
      _: 1
    }, 8, ["label", "path"]), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(['retention', 'recipients', 'transfer', 'intro'], name => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
        key: name,
        label: _ctx.tr(`UiService_${name}`),
        help: _ctx.tr(`UiService_${name}Help`),
        path: _ctx.textPath(name),
        wide: ""
      }, {
        default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
          id
        }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("textarea", {
          id: id,
          "onUpdate:modelValue": $event => _ctx.texts[name] = $event,
          rows: "2",
          class: "browser-default fwcc-input"
        }, null, 8, ServicePanelvue_type_template_id_311eae3a_hoisted_12), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.texts[name]]])]),
        _: 2
      }, 1032, ["label", "help", "path"]);
    }), 64))]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CheckBox, {
      modelValue: _ctx.copy.profiles,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => _ctx.copy.profiles = $event),
      label: _ctx.tr('UiProfiles'),
      help: _ctx.tr('UiProfilesHelp')
    }, null, 8, ["modelValue", "label", "help"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiStorage')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
      class: "fwcc-storagerow",
      help: _ctx.tr('UiStorageHelp'),
      path: `services.${_ctx.index}.storage`,
      group: "",
      wide: ""
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [_ctx.copy.storage.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("table", ServicePanelvue_type_template_id_311eae3a_hoisted_13, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("thead", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tr", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(['Type', 'Match', 'Name', 'Domain', 'Duration'], column => {
        return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", {
          key: column
        }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`UiStorage${column}`)), 1);
      }), 64)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", ServicePanelvue_type_template_id_311eae3a_hoisted_14, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiRemove')), 1)])])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tbody", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.copy.storage, (entry, i) => {
        return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("tr", {
          key: i
        }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
          "data-label": _ctx.tr('UiStorageType')
        }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
          "onUpdate:modelValue": $event => entry.type = $event,
          class: "browser-default fwcc-input",
          "aria-label": _ctx.tr('UiStorageType')
        }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(['cookie', 'local', 'session', 'indexeddb'], type => {
          return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("option", {
            key: type,
            value: type
          }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`UiStorage_${type}`)), 9, ServicePanelvue_type_template_id_311eae3a_hoisted_17);
        }), 64))], 8, ServicePanelvue_type_template_id_311eae3a_hoisted_16), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelSelect"], entry.type]])], 8, ServicePanelvue_type_template_id_311eae3a_hoisted_15), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
          "data-label": _ctx.tr('UiStorageMatch')
        }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
          "onUpdate:modelValue": $event => entry.match = $event,
          class: "browser-default fwcc-input",
          "aria-label": _ctx.tr('UiStorageMatch')
        }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(['exact', 'wildcard', 'regex'], match => {
          return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("option", {
            key: match,
            value: match
          }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`UiMatch_${match}`)), 9, ServicePanelvue_type_template_id_311eae3a_hoisted_20);
        }), 64))], 8, ServicePanelvue_type_template_id_311eae3a_hoisted_19), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelSelect"], entry.match]])], 8, ServicePanelvue_type_template_id_311eae3a_hoisted_18), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
          "data-label": _ctx.tr('UiStorageName')
        }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
          "onUpdate:modelValue": $event => entry.name = $event,
          type: "text",
          class: "browser-default fwcc-input",
          "aria-label": _ctx.tr('UiStorageName')
        }, null, 8, ServicePanelvue_type_template_id_311eae3a_hoisted_22), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], entry.name, void 0, {
          trim: true
        }]])], 8, ServicePanelvue_type_template_id_311eae3a_hoisted_21), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
          "data-label": _ctx.tr('UiStorageDomain')
        }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
          "onUpdate:modelValue": $event => entry.domain = $event,
          type: "text",
          class: "browser-default fwcc-input",
          "aria-label": _ctx.tr('UiStorageDomain')
        }, null, 8, ServicePanelvue_type_template_id_311eae3a_hoisted_24), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], entry.domain, void 0, {
          trim: true
        }]])], 8, ServicePanelvue_type_template_id_311eae3a_hoisted_23), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
          "data-label": _ctx.tr('UiStorageDuration')
        }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
          "onUpdate:modelValue": $event => entry.duration = $event,
          type: "text",
          size: "6",
          placeholder: "13mo",
          class: "browser-default fwcc-input",
          "aria-label": _ctx.tr('UiStorageDuration')
        }, null, 8, ServicePanelvue_type_template_id_311eae3a_hoisted_26), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], entry.duration, void 0, {
          trim: true
        }]])], 8, ServicePanelvue_type_template_id_311eae3a_hoisted_25), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
          type: "button",
          class: "fwcc-icon",
          title: _ctx.tr('UiRemoveNamed', entry.name),
          "aria-label": _ctx.tr('UiRemoveNamed', entry.name),
          onClick: $event => _ctx.copy.storage.splice(i, 1)
        }, ServicePanelvue_type_template_id_311eae3a_hoisted_29, 8, ServicePanelvue_type_template_id_311eae3a_hoisted_27)])]);
      }), 128))])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]),
      _: 1
    }, 8, ["help", "path"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline fwcc-small",
      onClick: _cache[9] || (_cache[9] = (...args) => _ctx.addStorage && _ctx.addStorage(...args))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiAddEntry')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("details", _hoisted_30, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("summary", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiStarting')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
      label: _ctx.tr('UiIdentifier'),
      help: _ctx.tr('UiIdentifierHelp'),
      path: `services.${_ctx.index}.id`,
      error: _ctx.idError
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
        id: id,
        ref: "identifier",
        "onUpdate:modelValue": $event => _ctx.copy.id = $event,
        type: "text",
        maxlength: "32",
        readonly: _ctx.fixed,
        placeholder: _ctx.suggestedId,
        class: "browser-default fwcc-input"
      }, null, 8, _hoisted_31), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.copy.id, void 0, {
        trim: true
      }]])]),
      _: 1
    }, 8, ["label", "help", "path", "error"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
      label: _ctx.tr('UiScripts'),
      help: _ctx.tr('UiScriptsHelp'),
      path: `services.${_ctx.index}.scripts`,
      wide: ""
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("textarea", {
        id: id,
        "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => _ctx.scripts = $event),
        rows: "2",
        spellcheck: "false",
        readonly: !_ctx.mayEditCode,
        class: "browser-default fwcc-input fwcc-input--code"
      }, null, 8, _hoisted_32), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.scripts]])]),
      _: 1
    }, 8, ["label", "help", "path"]), _ctx.others.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_FormRow, {
      key: 0,
      label: _ctx.tr('UiDependsOn'),
      help: _ctx.tr('UiDependsOnHelp'),
      path: `services.${_ctx.index}.dependsOn`,
      group: "",
      wide: ""
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.others, other => {
        return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_CheckBox, {
          key: other.id,
          "model-value": _ctx.copy.dependsOn.indexOf(other.id) >= 0,
          label: _ctx.serviceName(other, _ctx.shown),
          "onUpdate:modelValue": $event => _ctx.depend(other.id, $event)
        }, null, 8, ["model-value", "label", "onUpdate:modelValue"]);
      }), 128))]),
      _: 1
    }, 8, ["label", "help", "path"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
      label: _ctx.tr('UiPriority'),
      help: _ctx.tr('UiPriorityHelp'),
      path: `services.${_ctx.index}.priority`
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
        id: id,
        "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => _ctx.copy.priority = $event),
        type: "number",
        min: "0",
        max: "1000",
        class: "browser-default fwcc-input"
      }, null, 8, _hoisted_33), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.copy.priority, void 0, {
        number: true
      }]])]),
      _: 1
    }, 8, ["label", "help", "path"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CheckBox, {
      modelValue: _ctx.copy.reloadOnRevoke,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => _ctx.copy.reloadOnRevoke = $event),
      label: _ctx.tr('UiReload'),
      help: _ctx.tr('UiReloadHelp')
    }, null, 8, ["modelValue", "label", "help"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h4", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiOwnCode')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CodeFields, {
      modelValue: _ctx.copy.code,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => _ctx.copy.code = $event),
      "may-edit-code": _ctx.mayEditCode,
      "may-remove-code": _ctx.mayRemoveCode,
      "code-delivered": _ctx.codeDelivered,
      path: `services.${_ctx.index}.code`
    }, null, 8, ["modelValue", "may-edit-code", "may-remove-code", "code-delivered", "path"])], 512)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]),
    _: 1
  }, 8, ["open", "title", "changed", "onApply"]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/ServicePanel.vue?vue&type=template&id=311eae3a

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/LanguageTabs.vue?vue&type=template&id=03f92318

const LanguageTabsvue_type_template_id_03f92318_hoisted_1 = {
  class: "fwcc-languages"
};
const LanguageTabsvue_type_template_id_03f92318_hoisted_2 = ["value", "aria-label"];
const LanguageTabsvue_type_template_id_03f92318_hoisted_3 = ["value"];
function LanguageTabsvue_type_template_id_03f92318_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_SegmentedSwitch = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SegmentedSwitch");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", LanguageTabsvue_type_template_id_03f92318_hoisted_1, [_ctx.languages.length <= 5 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_SegmentedSwitch, {
    key: 0,
    "model-value": _ctx.modelValue,
    label: _ctx.tr('UiLanguage'),
    options: _ctx.options,
    "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.$emit('update:modelValue', $event))
  }, null, 8, ["model-value", "label", "options"])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("select", {
    key: 1,
    class: "browser-default fwcc-input",
    value: _ctx.modelValue,
    "aria-label": _ctx.tr('UiLanguage'),
    onChange: _cache[1] || (_cache[1] = $event => _ctx.$emit('update:modelValue', _ctx.valueOf($event)))
  }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.options, option => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("option", {
      key: option.value,
      value: option.value
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(option.label), 9, LanguageTabsvue_type_template_id_03f92318_hoisted_3);
  }), 128))], 40, LanguageTabsvue_type_template_id_03f92318_hoisted_2)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "default")]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/LanguageTabs.vue?vue&type=template&id=03f92318

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/LanguageTabs.vue?vue&type=script&lang=ts



/* harmony default export */ var LanguageTabsvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    SegmentedSwitch: SegmentedSwitch
  },
  props: {
    modelValue: {
      type: String,
      required: true
    },
    languages: {
      type: Array,
      required: true
    },
    names: {
      type: Object,
      required: true
    }
  },
  emits: ['update:modelValue'],
  computed: {
    options() {
      return this.languages.map(l => ({
        value: l,
        label: this.names[l] || l
      }));
    }
  },
  methods: {
    tr: tr,
    valueOf: text_valueOf
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/LanguageTabs.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/LanguageTabs.vue



LanguageTabsvue_type_script_lang_ts.render = LanguageTabsvue_type_template_id_03f92318_render

/* harmony default export */ var LanguageTabs = (LanguageTabsvue_type_script_lang_ts);
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/countries.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
/** what the browsers know and the type definitions of the build do not yet */
const INTL = Intl;
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const countries_known = {};
function namesIn(language) {
  const {
    DisplayNames
  } = INTL;
  try {
    return DisplayNames ? new DisplayNames([language, 'en'], {
      type: 'region'
    }) : null;
  } catch (e) {
    return null; // an older browser: codes only
  }
}
function plainName(name) {
  return name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/(?:[\0-@\[-`\{-\xA9\xAB-\xB4\xB6-\xB9\xBB-\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482\u0530\u0557\u0558\u055A-\u055F\u0589-\u0590\u05BE\u05C0\u05C3\u05C6\u05C8-\u05CF\u05EB-\u05EE\u05F3-\u060F\u061B-\u061F\u0660-\u066D\u06D4\u06DD\u06DE\u06E9\u06F0-\u06F9\u06FD\u06FE\u0700-\u070F\u074B\u074C\u07B2-\u07C9\u07F6-\u07F9\u07FB\u07FC\u07FE\u07FF\u082E-\u083F\u085C-\u085F\u086B-\u086F\u0888\u088F-\u0896\u08E2\u0964-\u0970\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA\u09BB\u09C5\u09C6\u09C9\u09CA\u09CF-\u09D6\u09D8-\u09DB\u09DE\u09E4-\u09EF\u09F2-\u09FB\u09FD\u09FF\u0A00\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A\u0A3B\u0A3D\u0A43-\u0A46\u0A49\u0A4A\u0A4E-\u0A50\u0A52-\u0A58\u0A5D\u0A5F-\u0A6F\u0A76-\u0A80\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA\u0ABB\u0AC6\u0ACA\u0ACE\u0ACF\u0AD1-\u0ADF\u0AE4-\u0AF8\u0B00\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A\u0B3B\u0B45\u0B46\u0B49\u0B4A\u0B4E-\u0B54\u0B58-\u0B5B\u0B5E\u0B64-\u0B70\u0B72-\u0B81\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BBD\u0BC3-\u0BC5\u0BC9\u0BCE\u0BCF\u0BD1-\u0BD6\u0BD8-\u0BFF\u0C0D\u0C11\u0C29\u0C3A\u0C3B\u0C45\u0C49\u0C4E-\u0C54\u0C57\u0C5B\u0C5C\u0C5E\u0C5F\u0C64-\u0C7F\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA\u0CBB\u0CC5\u0CC9\u0CCE-\u0CD4\u0CD7-\u0CDC\u0CDF\u0CE4-\u0CF0\u0CF4-\u0CFF\u0D0D\u0D11\u0D45\u0D49\u0D4F-\u0D53\u0D58-\u0D5E\u0D64-\u0D79\u0D80\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DC9\u0DCB-\u0DCE\u0DD5\u0DD7\u0DE0-\u0DF1\u0DF4-\u0E00\u0E3B-\u0E3F\u0E4F-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EBE\u0EBF\u0EC5\u0EC7\u0ECF-\u0EDB\u0EE0-\u0EFF\u0F01-\u0F17\u0F1A-\u0F34\u0F36\u0F38\u0F3A-\u0F3D\u0F48\u0F6D-\u0F70\u0F85\u0F98\u0FBD-\u0FC5\u0FC7-\u0FFF\u1040-\u104F\u1090-\u1099\u109E\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B\u135C\u1360-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16F0\u16F9-\u16FF\u1716-\u171E\u1735-\u173F\u1754-\u175F\u176D\u1771\u1774-\u177F\u17D4-\u17D6\u17D8-\u17DB\u17DE-\u180A\u180E\u1810-\u181F\u1879-\u187F\u18AB-\u18AF\u18F6-\u18FF\u191F\u192C-\u192F\u193C-\u194F\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19FF\u1A1C-\u1A1F\u1A5F\u1A7D\u1A7E\u1A80-\u1AA6\u1AA8-\u1AAF\u1ACF-\u1AFF\u1B4D-\u1B6A\u1B74-\u1B7F\u1BB0-\u1BB9\u1BF4-\u1BFF\u1C38-\u1C4C\u1C50-\u1C59\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CCF\u1CD3\u1CFB-\u1CFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u2070\u2072-\u207E\u2080-\u208F\u209D-\u20CF\u20F1-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F-\u2182\u2185-\u2BFF\u2CE5-\u2CEA\u2CF4-\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7E\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF\u2E00-\u2E2E\u2E30-\u3004\u3007-\u3029\u3030\u3036-\u303A\u303D-\u3040\u3097\u3098\u309B\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u319F\u31C0-\u31EF\u3200-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA620-\uA629\uA62C-\uA63F\uA673\uA67E\uA6E6-\uA6EF\uA6F2-\uA716\uA720\uA721\uA789\uA78A\uA7CE\uA7CF\uA7D2\uA7D4\uA7DD-\uA7F1\uA828-\uA82B\uA82D-\uA83F\uA874-\uA87F\uA8C6-\uA8DF\uA8F8-\uA8FA\uA8FC\uA900-\uA909\uA92E\uA92F\uA954-\uA95F\uA97D-\uA97F\uA9C1-\uA9CE\uA9D0-\uA9DF\uA9F0-\uA9F9\uA9FF\uAA37-\uAA3F\uAA4E-\uAA5F\uAA77-\uAA79\uAAC3-\uAADA\uAADE\uAADF\uAAF0\uAAF1\uAAF7-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABEB\uABEE-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFDFF\uFE10-\uFE1F\uFE30-\uFE6F\uFE75\uFEFD-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDDFC\uDDFE-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEDF\uDEE1-\uDEFF\uDF20-\uDF2C\uDF41\uDF4A-\uDF4F\uDF7B-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0-\uDFFF]|\uD801[\uDC9E-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56-\uDC5F\uDC77-\uDC7F\uDC9F-\uDCDF\uDCF3\uDCF6-\uDCFF\uDD16-\uDD1F\uDD3A-\uDD7F\uDDB8-\uDDBD\uDDC0-\uDDFF\uDE04\uDE07-\uDE0B\uDE14\uDE18\uDE36\uDE37\uDE3B-\uDE3E\uDE40-\uDE5F\uDE7D-\uDE7F\uDE9D-\uDEBF\uDEC8\uDEE7-\uDEFF\uDF36-\uDF3F\uDF56-\uDF5F\uDF73-\uDF7F\uDF92-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCFF\uDD28-\uDD49\uDD66-\uDD68\uDD6E\uDD86-\uDE7F\uDEAA\uDEAD-\uDEAF\uDEB2-\uDEC1\uDEC5-\uDEFB\uDF1D-\uDF26\uDF28-\uDF2F\uDF51-\uDF6F\uDF86-\uDFAF\uDFC5-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC47-\uDC6F\uDC76-\uDC7E\uDCBB-\uDCC1\uDCC3-\uDCCF\uDCE9-\uDCFF\uDD35-\uDD43\uDD48-\uDD4F\uDD74\uDD75\uDD77-\uDD7F\uDDC5-\uDDC8\uDDCD\uDDD0-\uDDD9\uDDDB\uDDDD-\uDDFF\uDE12\uDE38-\uDE3D\uDE42-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEEB-\uDEFF\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A\uDF45\uDF46\uDF49\uDF4A\uDF4E\uDF4F\uDF51-\uDF56\uDF58-\uDF5C\uDF64\uDF65\uDF6D-\uDF6F\uDF75-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFC1\uDFC3\uDFC4\uDFC6\uDFCB\uDFD4-\uDFE0\uDFE3-\uDFFF]|\uD805[\uDC4B-\uDC5D\uDC62-\uDC7F\uDCC6\uDCC8-\uDD7F\uDDB6\uDDB7\uDDC1-\uDDD7\uDDDE-\uDDFF\uDE41-\uDE43\uDE45-\uDE7F\uDEB9-\uDEFF\uDF1B\uDF1C\uDF2C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC3B-\uDC9F\uDCE0-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD36\uDD39\uDD3A\uDD44-\uDD9F\uDDA8\uDDA9\uDDD8\uDDD9\uDDE2\uDDE5-\uDDFF\uDE3F-\uDE46\uDE48-\uDE4F\uDE9A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFFF]|\uD807[\uDC09\uDC37\uDC41-\uDC71\uDC90\uDC91\uDCA8\uDCB7-\uDCFF\uDD07\uDD0A\uDD37-\uDD39\uDD3B\uDD3E\uDD48-\uDD5F\uDD66\uDD69\uDD8F\uDD92\uDD99-\uDEDF\uDEF7-\uDEFF\uDF11\uDF3B-\uDF3D\uDF43-\uDF59\uDF5B-\uDFAF\uDFB1-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC00-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD83C-\uD83F\uD87C\uD87D\uD87F\uD889-\uDB3F\uDB41-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC3F\uDC56-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD30-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F-\uDE6F\uDEBF-\uDECF\uDEEE\uDEEF\uDEF5-\uDEFF\uDF37-\uDF3F\uDF44-\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDE3F\uDE80-\uDEFF\uDF4B-\uDF4E\uDF88-\uDF8E\uDFA0-\uDFDF\uDFE2\uDFE5-\uDFEF\uDFF2-\uDFFF]|\uD821[\uDFF8-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD09-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDC9C\uDC9F-\uDFFF]|\uD833[\uDC00-\uDEFF\uDF2E\uDF2F\uDF47-\uDFFF]|\uD834[\uDC00-\uDD64\uDD6A-\uDD6C\uDD73-\uDD7A\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDE41\uDE45-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC-\uDFFF]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85-\uDE9A\uDEA0\uDEB0-\uDFFF]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC07\uDC19\uDC1A\uDC22\uDC25\uDC2B-\uDC2F\uDC6E-\uDC8E\uDC90-\uDCFF\uDD2D-\uDD2F\uDD3E-\uDD4D\uDD4F-\uDE8F\uDEAF-\uDEBF\uDEF0-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCF0-\uDDCF\uDDF1-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5-\uDCCF\uDCD7-\uDCFF\uDD4C-\uDFFF]|\uD83B[\uDC00-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86D[\uDF3A-\uDF3F]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEA2-\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD888[\uDFB0-\uDFFF]|\uDB40[\uDC00-\uDCFF\uDDF0-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])+/g, ' ').trim();
}
/** A former code such as DD or UK gives the one in use today. */
function today(code) {
  try {
    return INTL.getCanonicalLocales(`und-${code}`)[0].split('-')[1] || code;
  } catch (e) {
    return code;
  }
}
function codesByName(language) {
  if (!countries_known[language]) {
    const codes = new Map([['usa', 'US']]);
    [language, 'en'].forEach(l => {
      const names = namesIn(l);
      LETTERS.forEach(a => LETTERS.forEach(b => {
        const code = a + b;
        const name = names ? names.of(code) : code;
        const words = name && name !== code ? plainName(name) : '';
        if (words && !codes.has(words)) {
          codes.set(words, today(code));
        }
      }));
    });
    countries_known[language] = codes;
  }
  return countries_known[language];
}
/** The codes for what was typed; what is no country stays as it is, the check names it. */
function countryCodes(text, language) {
  const codes = [];
  text.split(/[,;\n]/).map(part => part.trim()).filter(Boolean).forEach(part => {
    const words = part.split(/\s+/);
    if (words.every(word => /^[a-z]{2}$/i.test(word))) {
      words.forEach(word => codes.push(today(word.toUpperCase())));
    } else {
      codes.push(codesByName(language).get(plainName(part)) || part);
    }
  });
  return codes.filter((code, i) => codes.indexOf(code) === i);
}
/** The names of the codes, separated as they can be typed. */
function countryNames(codes, language) {
  const names = namesIn(language);
  return codes.map(code => {
    const name = names && /^[A-Z]{2}$/.test(code) ? names.of(code) : code;
    return name && countryCodes(name, language).join() === code ? name : code;
  }).join(', ');
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/ServicePanel.vue?vue&type=script&lang=ts









/* harmony default export */ var ServicePanelvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    CheckBox: CheckBox,
    CodeFields: CodeFields,
    EditPanel: EditPanel,
    FormRow: FormRow,
    LanguageTabs: LanguageTabs
  },
  props: {
    config: {
      type: Object,
      required: true
    },
    /** those of the banner and the known ones it could get */
    categories: {
      type: Array,
      required: true
    },
    /** null: the panel is closed */
    service: {
      type: Object,
      default: null
    },
    /** place in the configuration, -1 for a new service */
    index: {
      type: Number,
      required: true
    },
    /** the identifier has been saved: scripts on the website may use it */
    fixed: {
      type: Boolean,
      required: true
    },
    language: {
      type: String,
      required: true
    },
    /** the language of the page, for the names of countries */
    uiLanguage: {
      type: String,
      required: true
    },
    languages: {
      type: Array,
      required: true
    },
    names: {
      type: Object,
      required: true
    },
    mayEditCode: {
      type: Boolean,
      required: true
    },
    mayRemoveCode: {
      type: Boolean,
      required: true
    },
    codeDelivered: {
      type: Boolean,
      required: true
    }
  },
  emits: ['close', 'apply', 'changed'],
  data() {
    return {
      copy: null,
      shown: this.language,
      countries: '',
      scripts: '',
      /** what the panel held when it opened */
      before: '',
      idError: ''
    };
  },
  computed: {
    entered() {
      return JSON.stringify([this.copy, this.countries, this.scripts]);
    },
    changed() {
      return this.copy !== null && this.entered !== this.before;
    },
    title() {
      if (this.index < 0) {
        return tr('UiAddService');
      }
      return this.service ? serviceName(this.service, this.language) : '';
    },
    texts() {
      return this.copy ? this.copy.texts[this.shown] : emptyServiceTexts();
    },
    /** what the banner tells the script of this service by itself */
    signal() {
      const {
        copy
      } = this;
      const category = this.categories.find(c => copy && c.id === copy.category);
      if (!copy || !category || category.required) {
        return ''; // nobody is asked, so there is nothing to tell
      }
      const template = copy.template.split(':')[0];
      if (template === 'microsoft-ads-uet') {
        return 'UiSignalUet';
      }
      return template === 'microsoft-clarity' ? 'UiSignalClarity' : '';
    },
    others() {
      return this.config.services.filter((_, i) => i !== this.index);
    },
    suggestedId() {
      const name = this.copy ? serviceName(this.copy, this.config.defaultLanguage) : '';
      return newId(name, this.config, 'service');
    }
  },
  watch: {
    service: {
      immediate: true,
      handler(service) {
        this.copy = service ? clone(service) : null;
        this.shown = this.language;
        this.countries = service ? countryNames(service.countries, this.uiLanguage) : '';
        this.scripts = service ? service.scripts.join('\n') : '';
        this.before = this.entered;
        this.idError = '';
      }
    },
    changed(changed) {
      this.$emit('changed', changed);
    },
    'copy.id': function forgetError() {
      this.idError = '';
    }
  },
  methods: {
    tr: tr,
    categoryName: categoryName,
    serviceName: serviceName,
    textPath(name) {
      return `services.${this.index}.texts.${this.shown}.${name}`;
    },
    isNew(category) {
      return this.config.categories.indexOf(category) < 0;
    },
    addStorage() {
      if (this.copy) {
        this.copy.storage.push(emptyStorage());
      }
    },
    depend(id, on) {
      if (this.copy) {
        this.copy.dependsOn = this.copy.dependsOn.filter(o => o !== id).concat(on ? [id] : []);
      }
    },
    apply() {
      if (!this.copy) {
        return;
      }
      const result = clone(this.copy);
      result.id = result.id || this.suggestedId;
      const broken = this.fixed ? '' : idRule(result.id, this.config, 'services', this.index);
      if (broken) {
        this.idError = tr(`Rule_${broken}`);
        this.$refs.fold.open = true;
        this.$nextTick(() => this.$refs.identifier.focus());
        return;
      }
      result.countries = countryCodes(this.countries, this.uiLanguage);
      result.scripts = this.scripts.split(/\s+/).filter(Boolean);
      result.storage = result.storage.filter(entry => entry.name);
      if (typeof result.priority !== 'number') {
        result.priority = 100;
      }
      this.$emit('apply', result);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/ServicePanel.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/ServicePanel.vue



ServicePanelvue_type_script_lang_ts.render = ServicePanelvue_type_template_id_311eae3a_render

/* harmony default export */ var ServicePanel = (ServicePanelvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/ServicesTab.vue?vue&type=template&id=fdfa6b76

const ServicesTabvue_type_template_id_fdfa6b76_hoisted_1 = {
  class: "fwcc-tab"
};
const ServicesTabvue_type_template_id_fdfa6b76_hoisted_2 = {
  class: "fwcc-lead"
};
const ServicesTabvue_type_template_id_fdfa6b76_hoisted_3 = {
  class: "fwcc-group__head"
};
const ServicesTabvue_type_template_id_fdfa6b76_hoisted_4 = {
  key: 0,
  class: "fwcc-badge"
};
const ServicesTabvue_type_template_id_fdfa6b76_hoisted_5 = ["onClick"];
const ServicesTabvue_type_template_id_fdfa6b76_hoisted_6 = {
  key: 0,
  class: "fwcc-list"
};
const ServicesTabvue_type_template_id_fdfa6b76_hoisted_7 = ["onClick"];
const ServicesTabvue_type_template_id_fdfa6b76_hoisted_8 = {
  class: "fwcc-list__name"
};
const ServicesTabvue_type_template_id_fdfa6b76_hoisted_9 = {
  class: "fwcc-list__more"
};
const ServicesTabvue_type_template_id_fdfa6b76_hoisted_10 = {
  key: 0,
  class: "fwcc-badge is-error"
};
const ServicesTabvue_type_template_id_fdfa6b76_hoisted_11 = {
  key: 1,
  class: "fwcc-badge is-warn"
};
const ServicesTabvue_type_template_id_fdfa6b76_hoisted_12 = ["title", "aria-label", "onClick"];
const ServicesTabvue_type_template_id_fdfa6b76_hoisted_13 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "icon-delete",
  "aria-hidden": "true"
}, null, -1);
const ServicesTabvue_type_template_id_fdfa6b76_hoisted_14 = [ServicesTabvue_type_template_id_fdfa6b76_hoisted_13];
const ServicesTabvue_type_template_id_fdfa6b76_hoisted_15 = {
  key: 1,
  class: "fwcc-empty"
};
function ServicesTabvue_type_template_id_fdfa6b76_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", ServicesTabvue_type_template_id_fdfa6b76_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", ServicesTabvue_type_template_id_fdfa6b76_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiServicesIntro')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn btn-outline fwcc-add",
    onClick: _cache[0] || (_cache[0] = $event => _ctx.$emit('add'))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiAddService')), 1)]), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.config.categories, (category, index) => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", {
      key: category.id,
      class: "fwcc-group"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("header", ServicesTabvue_type_template_id_fdfa6b76_hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.categoryName(category, _ctx.language)), 1), category.required ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", ServicesTabvue_type_template_id_fdfa6b76_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiAlwaysOn')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "fwcc-link",
      onClick: $event => _ctx.$emit('category', index)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiEditCategory')), 9, ServicesTabvue_type_template_id_fdfa6b76_hoisted_5)]), _ctx.servicesOf(category.id).length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("ul", ServicesTabvue_type_template_id_fdfa6b76_hoisted_6, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.servicesOf(category.id), entry => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
        key: entry.index
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
        type: "button",
        class: "fwcc-list__main",
        onClick: $event => _ctx.$emit('service', entry.index)
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", ServicesTabvue_type_template_id_fdfa6b76_hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.serviceName(entry.service, _ctx.language)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", ServicesTabvue_type_template_id_fdfa6b76_hoisted_9, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(entry.service.provider || _ctx.tr('UiNoProvider')), 1)], 8, ServicesTabvue_type_template_id_fdfa6b76_hoisted_7), _ctx.stops(entry.index).length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", ServicesTabvue_type_template_id_fdfa6b76_hoisted_10, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiIssuesToDo', _ctx.stops(entry.index).length)), 1)) : _ctx.problems(entry.index).length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", ServicesTabvue_type_template_id_fdfa6b76_hoisted_11, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiIssuesHints', _ctx.problems(entry.index).length)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
        type: "button",
        class: "fwcc-icon",
        title: _ctx.tr('UiRemoveNamed', _ctx.serviceName(entry.service, _ctx.language)),
        "aria-label": _ctx.tr('UiRemoveNamed', _ctx.serviceName(entry.service, _ctx.language)),
        onClick: $event => _ctx.$emit('remove', entry.index)
      }, ServicesTabvue_type_template_id_fdfa6b76_hoisted_14, 8, ServicesTabvue_type_template_id_fdfa6b76_hoisted_12)]);
    }), 128))])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", ServicesTabvue_type_template_id_fdfa6b76_hoisted_15, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(category.required ? 'UiNoServicesRequired' : 'UiNoServices')), 1))]);
  }), 128)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwcc-link fwcc-add",
    onClick: _cache[1] || (_cache[1] = $event => _ctx.$emit('category', -1))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiAddCategory')), 1)]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/ServicesTab.vue?vue&type=template&id=fdfa6b76

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/ServicesTab.vue?vue&type=script&lang=ts



/* harmony default export */ var ServicesTabvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    config: {
      type: Object,
      required: true
    },
    language: {
      type: String,
      required: true
    },
    issues: {
      type: Array,
      required: true
    }
  },
  emits: ['service', 'category', 'add', 'remove'],
  methods: {
    tr: tr,
    categoryName: categoryName,
    serviceName: serviceName,
    servicesOf(id) {
      return this.config.services.map((service, index) => ({
        service,
        index
      })).filter(entry => entry.service.category === id);
    },
    problems(index) {
      return this.issues.filter(i => i.path.indexOf(`services.${index}.`) === 0);
    },
    /** what has to be done before the banner can be published */
    stops(index) {
      return this.problems(index).filter(i => i.level !== 'warn');
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/ServicesTab.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/ServicesTab.vue



ServicesTabvue_type_script_lang_ts.render = ServicesTabvue_type_template_id_fdfa6b76_render

/* harmony default export */ var ServicesTab = (ServicesTabvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/SettingsTab.vue?vue&type=template&id=07e75eca

const SettingsTabvue_type_template_id_07e75eca_hoisted_1 = {
  class: "fwcc-tab"
};
const SettingsTabvue_type_template_id_07e75eca_hoisted_2 = ["id"];
const SettingsTabvue_type_template_id_07e75eca_hoisted_3 = ["value"];
const SettingsTabvue_type_template_id_07e75eca_hoisted_4 = {
  ref: "stay",
  class: "fwcc-place",
  role: "status",
  tabindex: "-1"
};
const SettingsTabvue_type_template_id_07e75eca_hoisted_5 = {
  key: 0,
  class: "fwcc-note is-warn"
};
const SettingsTabvue_type_template_id_07e75eca_hoisted_6 = {
  class: "fwcc-note__ways"
};
const SettingsTabvue_type_template_id_07e75eca_hoisted_7 = {
  class: "fwcc-grid"
};
const SettingsTabvue_type_template_id_07e75eca_hoisted_8 = ["id", "onUpdate:modelValue"];
const SettingsTabvue_type_template_id_07e75eca_hoisted_9 = {
  class: "fwcc-bullets"
};
const SettingsTabvue_type_template_id_07e75eca_hoisted_10 = {
  class: "fwcc-fold"
};
const SettingsTabvue_type_template_id_07e75eca_hoisted_11 = {
  class: "fwcc-grid"
};
const SettingsTabvue_type_template_id_07e75eca_hoisted_12 = ["id", "value", "onChange"];
const SettingsTabvue_type_template_id_07e75eca_hoisted_13 = {
  value: ""
};
const SettingsTabvue_type_template_id_07e75eca_hoisted_14 = ["label"];
const SettingsTabvue_type_template_id_07e75eca_hoisted_15 = ["value"];
const SettingsTabvue_type_template_id_07e75eca_hoisted_16 = ["label"];
const SettingsTabvue_type_template_id_07e75eca_hoisted_17 = ["value"];
const SettingsTabvue_type_template_id_07e75eca_hoisted_18 = ["id"];
const SettingsTabvue_type_template_id_07e75eca_hoisted_19 = ["id"];
const SettingsTabvue_type_template_id_07e75eca_hoisted_20 = ["value"];
const SettingsTabvue_type_template_id_07e75eca_hoisted_21 = ["id"];
const SettingsTabvue_type_template_id_07e75eca_hoisted_22 = {
  class: "fwcc-fold"
};
const SettingsTabvue_type_template_id_07e75eca_hoisted_23 = ["id"];
const SettingsTabvue_type_template_id_07e75eca_hoisted_24 = {
  value: "cookie"
};
const SettingsTabvue_type_template_id_07e75eca_hoisted_25 = {
  value: "local"
};
const SettingsTabvue_type_template_id_07e75eca_hoisted_26 = ["id"];
const SettingsTabvue_type_template_id_07e75eca_hoisted_27 = ["id"];
function SettingsTabvue_type_template_id_07e75eca_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_OpenTriggers = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("OpenTriggers");
  const _component_FormRow = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FormRow");
  const _component_StayNote = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("StayNote");
  const _component_CheckBox = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("CheckBox");
  const _component_CodeFields = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("CodeFields");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", SettingsTabvue_type_template_id_07e75eca_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("section", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiAskTitle')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
    label: _ctx.tr('UiOpens'),
    help: _ctx.tr(`UiOpens_${_ctx.opens}Help`),
    path: "behaviour.opens",
    wide: ""
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
      id
    }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
      id: id,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.opens = $event),
      class: "browser-default fwcc-input"
    }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(['visit', 'later', 'never'], when => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("option", {
        key: when,
        value: when
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`UiOpens_${when}`)), 9, SettingsTabvue_type_template_id_07e75eca_hoisted_3);
    }), 64))], 8, SettingsTabvue_type_template_id_07e75eca_hoisted_2), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelSelect"], _ctx.opens]])]),
    more: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [_ctx.opens === 'later' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_OpenTriggers, {
      key: 0,
      behaviour: _ctx.draft.behaviour
    }, null, 8, ["behaviour"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]),
    _: 1
  }, 8, ["label", "help"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", SettingsTabvue_type_template_id_07e75eca_hoisted_4, [_ctx.opens === 'never' && _ctx.isWaiting ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", SettingsTabvue_type_template_id_07e75eca_hoisted_5, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Hint_quietMatomo')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", SettingsTabvue_type_template_id_07e75eca_hoisted_6, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn btn-outline",
    onClick: _cache[1] || (_cache[1] = (...args) => _ctx.stay && _ctx.stay(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiStay')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwcc-link",
    onClick: _cache[2] || (_cache[2] = $event => _ctx.$emit('matomo'))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiStayOther')), 1)])])) : _ctx.parted && _ctx.isGone && _ctx.config.matomo.mode === 'cookieless' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_StayNote, {
    key: 1,
    parted: _ctx.parted,
    language: _ctx.language,
    "can-undo": _ctx.canUndo,
    onUndo: _ctx.undo
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Hint_matomoAlways')), 1)]),
    _: 1
  }, 8, ["parted", "language", "can-undo", "onUndo"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 512)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("section", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiChoiceTitle')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", SettingsTabvue_type_template_id_07e75eca_hoisted_7, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.days, name => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_FormRow, {
      key: name,
      label: _ctx.tr(`UiBehaviour_${name}`),
      help: _ctx.tr(`UiBehaviour_${name}Help`),
      path: `behaviour.${name}`
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
        id: id,
        "onUpdate:modelValue": $event => _ctx.draft.behaviour[name] = $event,
        type: "number",
        min: "1",
        max: "400",
        class: "browser-default fwcc-input"
      }, null, 8, SettingsTabvue_type_template_id_07e75eca_hoisted_8), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.draft.behaviour[name], void 0, {
        number: true
      }]])]),
      _: 2
    }, 1032, ["label", "help", "path"]);
  }), 128))])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("section", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiMatomoAndCountries')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiSettingsRegions')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwcc-link",
    onClick: _cache[3] || (_cache[3] = $event => _ctx.$emit('regions'))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiTab_regions')), 1)])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("section", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiGoogle')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CheckBox, {
    modelValue: _ctx.draft.google.enabled,
    "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => _ctx.draft.google.enabled = $event),
    class: "fwcc-place",
    "data-path": "google.enabled",
    label: _ctx.tr('UiGoogleEnabled'),
    help: _ctx.tr('UiGoogleEnabledHelp')
  }, null, 8, ["modelValue", "label", "help"]), _ctx.config.google.enabled ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiGoogleMap')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", SettingsTabvue_type_template_id_07e75eca_hoisted_9, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.googleGroups, group => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: group.target
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiGoogleGroup', group.name, group.types.join(', '))), 1);
  }), 128))]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("details", SettingsTabvue_type_template_id_07e75eca_hoisted_10, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("summary", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiGoogleAdjust')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", SettingsTabvue_type_template_id_07e75eca_hoisted_11, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.googleTypes, type => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_FormRow, {
      key: type,
      label: type,
      path: `google.map.${type}`
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
        id: id,
        class: "browser-default fwcc-input",
        value: _ctx.config.google.map[type] || '',
        onChange: $event => _ctx.draft.google.map[type] = _ctx.valueOf($event)
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("option", SettingsTabvue_type_template_id_07e75eca_hoisted_13, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiGoogleNever')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("optgroup", {
        label: _ctx.tr('UiCategories')
      }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.config.categories, category => {
        return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("option", {
          key: category.id,
          value: category.id
        }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.categoryName(category, _ctx.language)), 9, SettingsTabvue_type_template_id_07e75eca_hoisted_15);
      }), 128))], 8, SettingsTabvue_type_template_id_07e75eca_hoisted_14), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("optgroup", {
        label: _ctx.tr('UiServices')
      }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.config.services, service => {
        return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("option", {
          key: service.id,
          value: service.id
        }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.serviceName(service, _ctx.language)), 9, SettingsTabvue_type_template_id_07e75eca_hoisted_17);
      }), 128))], 8, SettingsTabvue_type_template_id_07e75eca_hoisted_16)], 40, SettingsTabvue_type_template_id_07e75eca_hoisted_12)]),
      _: 2
    }, 1032, ["label", "path"]);
  }), 128))]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CheckBox, {
    modelValue: _ctx.draft.google.adsDataRedaction,
    "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => _ctx.draft.google.adsDataRedaction = $event),
    label: _ctx.tr('UiGoogleRedaction'),
    help: _ctx.tr('UiGoogleRedactionHelp')
  }, null, 8, ["modelValue", "label", "help"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CheckBox, {
    modelValue: _ctx.draft.google.urlPassthrough,
    "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => _ctx.draft.google.urlPassthrough = $event),
    label: _ctx.tr('UiGooglePassthrough'),
    help: _ctx.tr('UiGooglePassthroughHelp')
  }, null, 8, ["modelValue", "label", "help"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
    label: _ctx.tr('UiGoogleWait'),
    help: _ctx.tr('UiGoogleWaitHelp'),
    path: "google.waitForUpdate"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
      id
    }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      id: id,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => _ctx.draft.google.waitForUpdate = $event),
      type: "number",
      min: "0",
      max: "5000",
      class: "browser-default fwcc-input"
    }, null, 8, SettingsTabvue_type_template_id_07e75eca_hoisted_18), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.draft.google.waitForUpdate, void 0, {
      number: true
    }]])]),
    _: 1
  }, 8, ["label", "help"])])], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("section", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiProof')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
    label: _ctx.tr('UiProofMode'),
    help: _ctx.tr(`UiProofMode_${_ctx.config.proof.mode}Help`),
    path: "proof.mode",
    wide: ""
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
      id
    }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
      id: id,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => _ctx.draft.proof.mode = $event),
      class: "browser-default fwcc-input"
    }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(['anonymous', 'id', 'off'], mode => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("option", {
        key: mode,
        value: mode
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`UiProofMode_${mode}`)), 9, SettingsTabvue_type_template_id_07e75eca_hoisted_20);
    }), 64))], 8, SettingsTabvue_type_template_id_07e75eca_hoisted_19), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelSelect"], _ctx.draft.proof.mode]])]),
    _: 1
  }, 8, ["label", "help"]), _ctx.config.proof.mode !== 'off' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_FormRow, {
    key: 0,
    label: _ctx.tr('UiProofMonths'),
    help: _ctx.tr('UiProofMonthsHelp'),
    path: "proof.retentionMonths"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
      id
    }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      id: id,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => _ctx.draft.proof.retentionMonths = $event),
      type: "number",
      min: "1",
      max: "60",
      class: "browser-default fwcc-input"
    }, null, 8, SettingsTabvue_type_template_id_07e75eca_hoisted_21), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.draft.proof.retentionMonths, void 0, {
      number: true
    }]])]),
    _: 1
  }, 8, ["label", "help"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("details", SettingsTabvue_type_template_id_07e75eca_hoisted_22, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("summary", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiAdvanced')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
    label: _ctx.tr('UiChoiceStorage'),
    help: _ctx.tr('UiChoiceStorageHelp'),
    path: "behaviour.storage"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
      id
    }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
      id: id,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => _ctx.draft.behaviour.storage = $event),
      class: "browser-default fwcc-input"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("option", SettingsTabvue_type_template_id_07e75eca_hoisted_24, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiStorage_cookie')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("option", SettingsTabvue_type_template_id_07e75eca_hoisted_25, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiStorage_local')), 1)], 8, SettingsTabvue_type_template_id_07e75eca_hoisted_23), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelSelect"], _ctx.draft.behaviour.storage]])]),
    _: 1
  }, 8, ["label", "help"]), _ctx.config.behaviour.storage === 'cookie' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_FormRow, {
    key: 0,
    label: _ctx.tr('UiCookieDomain'),
    help: _ctx.tr('UiCookieDomainHelp'),
    path: "behaviour.cookieDomain"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
      id
    }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      id: id,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => _ctx.draft.behaviour.cookieDomain = $event),
      type: "text",
      placeholder: "example.org",
      class: "browser-default fwcc-input"
    }, null, 8, SettingsTabvue_type_template_id_07e75eca_hoisted_26), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.draft.behaviour.cookieDomain, void 0, {
      trim: true
    }]])]),
    _: 1
  }, 8, ["label", "help"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
    label: _ctx.tr('UiCallbackTimeout'),
    help: _ctx.tr('UiCallbackTimeoutHelp'),
    path: "behaviour.callbackTimeout"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
      id
    }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      id: id,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => _ctx.draft.behaviour.callbackTimeout = $event),
      type: "number",
      min: "500",
      max: "10000",
      step: "500",
      class: "browser-default fwcc-input"
    }, null, 8, SettingsTabvue_type_template_id_07e75eca_hoisted_27), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.draft.behaviour.callbackTimeout, void 0, {
      number: true
    }]])]),
    _: 1
  }, 8, ["label", "help"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h4", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiOwnCodeAll')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CodeFields, {
    modelValue: _ctx.draft.code,
    "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => _ctx.draft.code = $event),
    "may-edit-code": _ctx.mayEditCode,
    "may-remove-code": _ctx.mayRemoveCode,
    "code-delivered": _ctx.codeDelivered,
    path: "code"
  }, null, 8, ["modelValue", "may-edit-code", "may-remove-code", "code-delivered"])])]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/SettingsTab.vue?vue&type=template&id=07e75eca

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/OpenTriggers.vue?vue&type=template&id=7ea5d801

const OpenTriggersvue_type_template_id_7ea5d801_hoisted_1 = {
  class: "fwcc-triggers",
  role: "group",
  "aria-labelledby": "fwcc-open-when"
};
const OpenTriggersvue_type_template_id_7ea5d801_hoisted_2 = {
  id: "fwcc-open-when",
  class: "fwcc-row__label"
};
const OpenTriggersvue_type_template_id_7ea5d801_hoisted_3 = {
  class: "fwcc-trigger"
};
const OpenTriggersvue_type_template_id_7ea5d801_hoisted_4 = ["id", "value", "max", "aria-label", "onInput"];
function OpenTriggersvue_type_template_id_7ea5d801_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_CheckBox = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("CheckBox");
  const _component_FormRow = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FormRow");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", OpenTriggersvue_type_template_id_7ea5d801_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", OpenTriggersvue_type_template_id_7ea5d801_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiOpenWhen')), 1), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.numbers, ({
    field,
    text,
    max
  }) => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_FormRow, {
      key: field,
      path: `behaviour.${field}`,
      help: field === 'openScroll' ? _ctx.scrollHelp : '',
      wide: ""
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", OpenTriggersvue_type_template_id_7ea5d801_hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CheckBox, {
        "model-value": _ctx.isOn(field),
        label: _ctx.tr(text),
        name: `${_ctx.tr(text)} ${_ctx.shown(field)} ${_ctx.tr(`${text}Unit`)}`,
        "onUpdate:modelValue": $event => _ctx.draft[field] = $event ? _ctx.last[field] : 0
      }, null, 8, ["model-value", "label", "name", "onUpdate:modelValue"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
        id: id,
        value: _ctx.shown(field),
        type: "number",
        min: "1",
        max: max,
        "aria-label": _ctx.tr(`${text}Name`),
        class: "browser-default fwcc-input",
        onInput: $event => _ctx.set(field, $event)
      }, null, 40, OpenTriggersvue_type_template_id_7ea5d801_hoisted_4), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`${text}Unit`)), 1)])]),
      _: 2
    }, 1032, ["path", "help"]);
  }), 128)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
    path: "behaviour.openInteraction",
    wide: ""
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CheckBox, {
      modelValue: _ctx.draft.openInteraction,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.draft.openInteraction = $event),
      label: _ctx.tr('UiOpenInteraction')
    }, null, 8, ["modelValue", "label"])]),
    _: 1
  })]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/OpenTriggers.vue?vue&type=template&id=7ea5d801

// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/opening.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
/** the largest number the server takes; 0 means off */
const OPEN_LIMITS = {
  openSeconds: 600,
  openScroll: 100
};
/** To begin with: also who reads without scrolling is asked. */
const OPEN_DEFAULTS = {
  openSeconds: 20,
  openScroll: 25
};
function isInRange(field, value) {
  return Number.isInteger(value) && Number(value) >= 1 && Number(value) <= OPEN_LIMITS[field];
}
/** Changes when the banner opens. The triggers stay, so that they are there again with "later". */
function chooseOpening(behaviour, opens) {
  const next = Object.assign(Object.assign({}, behaviour), {}, {
    opens
  });
  if (opens !== 'later') {
    // what is wrong must not stay where nobody sees it: the draft could not be saved
    Object.keys(OPEN_LIMITS).forEach(field => {
      next[field] = isInRange(field, next[field]) ? next[field] : 0;
    });
  } else if (!next.openSeconds && !next.openScroll && !next.openInteraction) {
    Object.assign(next, OPEN_DEFAULTS);
  }
  return next;
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/OpenTriggers.vue?vue&type=script&lang=ts





/* harmony default export */ var OpenTriggersvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    CheckBox: CheckBox,
    FormRow: FormRow
  },
  props: {
    /** part of the editor's draft, changed in place */
    behaviour: {
      type: Object,
      required: true
    }
  },
  data() {
    const numbers = [{
      field: 'openSeconds',
      text: 'UiOpenSeconds',
      max: OPEN_LIMITS.openSeconds
    }, {
      field: 'openScroll',
      text: 'UiOpenScroll',
      max: OPEN_LIMITS.openScroll
    }];
    // what comes back when it is switched on again
    const last = Object.assign({}, OPEN_DEFAULTS);
    numbers.forEach(({
      field
    }) => {
      if (isInRange(field, this.behaviour[field])) {
        last[field] = this.behaviour[field];
      }
    });
    return {
      numbers,
      last
    };
  },
  computed: {
    draft() {
      return this.behaviour;
    },
    scrollHelp() {
      const {
        openScroll,
        openInteraction
      } = this.behaviour;
      return tr(openScroll && openInteraction ? 'UiOpenScrollNoEffect' : 'UiOpenScrollHelp');
    }
  },
  methods: {
    tr: tr,
    /** what is no valid number stays as it was typed and is on: the check says what is wrong */
    isOn(field) {
      return this.behaviour[field] !== 0;
    },
    shown(field) {
      return this.isOn(field) ? this.behaviour[field] : this.last[field];
    },
    /** whoever types a number wants it to count */
    set(field, event) {
      const {
        value
      } = event.target;
      const isGood = isInRange(field, Number(value));
      this.draft[field] = isGood ? Number(value) : value;
      if (isGood) {
        this.last[field] = Number(value);
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/OpenTriggers.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/OpenTriggers.vue



OpenTriggersvue_type_script_lang_ts.render = OpenTriggersvue_type_template_id_7ea5d801_render

/* harmony default export */ var OpenTriggers = (OpenTriggersvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/SettingsTab.vue?vue&type=script&lang=ts









/* harmony default export */ var SettingsTabvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    CheckBox: CheckBox,
    CodeFields: CodeFields,
    FormRow: FormRow,
    OpenTriggers: OpenTriggers,
    StayNote: StayNote
  },
  props: {
    config: {
      type: Object,
      required: true
    },
    language: {
      type: String,
      required: true
    },
    mayEditCode: {
      type: Boolean,
      required: true
    },
    mayRemoveCode: {
      type: Boolean,
      required: true
    },
    codeDelivered: {
      type: Boolean,
      required: true
    },
    /** what left the banner with the choice "always without cookies" */
    parted: {
      type: Object,
      default: null
    }
  },
  /** the ways to the tab that holds the rest, and to the field for Matomo in it */
  emits: ['regions', 'matomo', 'parted'],
  data() {
    const days = ['acceptDays', 'rejectDays'];
    return {
      days,
      googleTypes: GOOGLE_TYPES
    };
  },
  computed: {
    /** the editor's draft: the tabs change it in place, the editor watches it */
    draft() {
      return this.config;
    },
    opens: {
      get() {
        return this.config.behaviour.opens;
      },
      set(opens) {
        this.draft.behaviour = chooseOpening(this.draft.behaviour, opens);
      }
    },
    canUndo() {
      return !!this.parted && canAskAgain(this.config, this.parted);
    },
    isGone() {
      return !!this.parted && !this.config.matomo.service && isStillGone(this.config, this.parted);
    },
    isWaiting() {
      return waitsForConsent(this.config);
    },
    /** which signals follow the same decision; those that are always denied come last */
    googleGroups() {
      const {
        categories,
        services,
        google
      } = this.config;
      const groups = [];
      const add = (target, name) => {
        const types = this.googleTypes.filter(type => (google.map[type] || '') === target);
        if (types.length) {
          groups.push({
            target,
            name,
            types
          });
        }
      };
      categories.forEach(c => add(c.id, categoryName(c, this.language)));
      services.forEach(s => add(s.id, serviceName(s, this.language)));
      add('', tr('UiGoogleNever'));
      return groups;
    }
  },
  methods: {
    tr: tr,
    valueOf: text_valueOf,
    categoryName: categoryName,
    serviceName: serviceName,
    stay() {
      const parted = stopAsking(this.draft);
      if (parted) {
        this.$emit('parted', parted);
      }
      this.focusStay();
    },
    undo() {
      if (this.parted) {
        askAgain(this.draft, this.parted);
      }
      this.$emit('parted', null);
      this.focusStay();
    },
    /** The button is gone with what it changed. */
    focusStay() {
      this.$nextTick(() => this.$refs.stay.focus());
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/SettingsTab.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/SettingsTab.vue



SettingsTabvue_type_script_lang_ts.render = SettingsTabvue_type_template_id_07e75eca_render

/* harmony default export */ var SettingsTab = (SettingsTabvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/StatusBadge.vue?vue&type=template&id=78cf1280

function StatusBadgevue_type_template_id_78cf1280_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcc-badge", {
      'is-live': _ctx.banner.liveVersion > 0
    }])
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.text), 3);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/StatusBadge.vue?vue&type=template&id=78cf1280

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/StatusBadge.vue?vue&type=script&lang=ts


/* harmony default export */ var StatusBadgevue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    banner: {
      type: Object,
      required: true
    }
  },
  computed: {
    text() {
      if (!this.banner.liveVersion) {
        return tr('UiStatusDraft');
      }
      const changed = this.banner.hasChanges ? 'UiStatusChanged' : 'UiStatusLive';
      return tr(this.banner.newMatomoUrl ? 'UiStatusMoved' : changed, this.banner.liveVersion);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/StatusBadge.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/StatusBadge.vue



StatusBadgevue_type_script_lang_ts.render = StatusBadgevue_type_template_id_78cf1280_render

/* harmony default export */ var StatusBadge = (StatusBadgevue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/TextsTab.vue?vue&type=template&id=035b5219

const TextsTabvue_type_template_id_035b5219_hoisted_1 = {
  class: "fwcc-tab"
};
const TextsTabvue_type_template_id_035b5219_hoisted_2 = ["id"];
const TextsTabvue_type_template_id_035b5219_hoisted_3 = {
  key: 0,
  class: "fwcc-row__help fwcc-textgroup__help"
};
const TextsTabvue_type_template_id_035b5219_hoisted_4 = {
  class: "fwcc-grid"
};
const TextsTabvue_type_template_id_035b5219_hoisted_5 = ["id", "onUpdate:modelValue", "rows"];
const TextsTabvue_type_template_id_035b5219_hoisted_6 = ["id", "onUpdate:modelValue", "type", "placeholder"];
function TextsTabvue_type_template_id_035b5219_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_ReportLink = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ReportLink");
  const _component_LanguageTabs = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("LanguageTabs");
  const _component_FormRow = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FormRow");
  const _component_RichField = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("RichField");
  const _component_CheckBox = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("CheckBox");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", TextsTabvue_type_template_id_035b5219_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_LanguageTabs, {
    "model-value": _ctx.language,
    languages: _ctx.languages,
    names: _ctx.names,
    "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => _ctx.$emit('language', $event))
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "fwcc-link",
      onClick: _cache[0] || (_cache[0] = $event => _ctx.$emit('languages'))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiManageLanguages')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "fwcc-link",
      onClick: _cache[1] || (_cache[1] = $event => _ctx.$emit('reset'))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiResetTexts')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ReportLink, {
      place: "texts",
      topic: "text",
      detail: `${_ctx.names[_ctx.language] || _ctx.language} (${_ctx.language})`
    }, null, 8, ["detail"])]),
    _: 1
  }, 8, ["model-value", "languages", "names"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
    label: _ctx.tr('UiOperator'),
    help: _ctx.tr('UiOperatorHelp'),
    path: "operator",
    wide: ""
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
      id
    }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      id: id,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => _ctx.draft.operator = $event),
      type: "text",
      maxlength: "200",
      class: "browser-default fwcc-input"
    }, null, 8, TextsTabvue_type_template_id_035b5219_hoisted_2), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.draft.operator]])]),
    _: 1
  }, 8, ["label", "help"]), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.groups, group => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveDynamicComponent"])(group.fold ? 'details' : 'section'), {
      key: group.key,
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcc-textgroup", {
        'fwcc-fold': group.fold
      }]),
      open: group.fold && _ctx.open[group.key] ? true : undefined,
      onToggle: $event => _ctx.open[group.key] = $event.target.open
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveDynamicComponent"])(group.fold ? 'summary' : 'h3'), null, {
        default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`UiTexts_${group.key}`)), 1)]),
        _: 2
      }, 1024)), group.key === 'notes' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", TextsTabvue_type_template_id_035b5219_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiTextsNotesHelp')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", TextsTabvue_type_template_id_035b5219_hoisted_4, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(group.fields, field => {
        return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_FormRow, {
          key: field.name,
          label: _ctx.tr(`UiText_${field.name}`),
          help: _ctx.helpOf(field.name),
          path: `texts.${_ctx.language}.${field.name}`,
          wide: !!field.rows,
          onFocusin: $event => _ctx.$emit('look', field.look || null)
        }, {
          default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
            id
          }) => [field.rich ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_RichField, {
            key: 0,
            id: id,
            modelValue: _ctx.draft.texts[_ctx.language][field.name],
            "onUpdate:modelValue": $event => _ctx.draft.texts[_ctx.language][field.name] = $event,
            rows: field.rows,
            placeholders: field.placeholders,
            "settings-link": field.name === 'intro'
          }, null, 8, ["id", "modelValue", "onUpdate:modelValue", "rows", "placeholders", "settings-link"])) : field.rows ? Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])((Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("textarea", {
            key: 1,
            id: id,
            "onUpdate:modelValue": $event => _ctx.draft.texts[_ctx.language][field.name] = $event,
            rows: field.rows,
            class: "browser-default fwcc-input"
          }, null, 8, TextsTabvue_type_template_id_035b5219_hoisted_5)), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.draft.texts[_ctx.language][field.name]]]) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])((Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("input", {
            key: 2,
            id: id,
            "onUpdate:modelValue": $event => _ctx.draft.texts[_ctx.language][field.name] = $event,
            type: field.url ? 'url' : 'text',
            placeholder: field.url ? 'https://' : undefined,
            class: "browser-default fwcc-input"
          }, null, 8, TextsTabvue_type_template_id_035b5219_hoisted_6)), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelDynamic"], _ctx.draft.texts[_ctx.language][field.name]]])]),
          more: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [field.note && _ctx.mayCover(field.name) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_CheckBox, {
            key: 0,
            "model-value": _ctx.isCovered(field.name),
            label: _ctx.tr('UiIntroCovers'),
            name: `${_ctx.tr(`UiText_${field.name}`)}: ${_ctx.tr('UiIntroCovers')}`,
            "onUpdate:modelValue": $event => _ctx.cover(field.name, $event)
          }, null, 8, ["model-value", "label", "name", "onUpdate:modelValue"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]),
          _: 2
        }, 1032, ["label", "help", "path", "wide", "onFocusin"]);
      }), 128))])]),
      _: 2
    }, 1064, ["class", "open", "onToggle"]);
  }), 128))]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/TextsTab.vue?vue&type=template&id=035b5219

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/RichField.vue?vue&type=template&id=4f6bff92

const RichFieldvue_type_template_id_4f6bff92_hoisted_1 = {
  class: "fwcc-rich"
};
const RichFieldvue_type_template_id_4f6bff92_hoisted_2 = {
  class: "fwcc-rich__tools"
};
const RichFieldvue_type_template_id_4f6bff92_hoisted_3 = {
  class: "fwcc-muted"
};
const RichFieldvue_type_template_id_4f6bff92_hoisted_4 = ["title", "aria-label"];
const RichFieldvue_type_template_id_4f6bff92_hoisted_5 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("b", null, "B", -1);
const RichFieldvue_type_template_id_4f6bff92_hoisted_6 = [RichFieldvue_type_template_id_4f6bff92_hoisted_5];
const RichFieldvue_type_template_id_4f6bff92_hoisted_7 = ["title", "onClick"];
const RichFieldvue_type_template_id_4f6bff92_hoisted_8 = ["id", "rows", "value"];
function RichFieldvue_type_template_id_4f6bff92_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", RichFieldvue_type_template_id_4f6bff92_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", RichFieldvue_type_template_id_4f6bff92_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", RichFieldvue_type_template_id_4f6bff92_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiInsert')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwcc-chip",
    title: _ctx.tr('UiBold'),
    "aria-label": _ctx.tr('UiBold'),
    onClick: _cache[0] || (_cache[0] = $event => _ctx.wrap('<b>', '</b>'))
  }, RichFieldvue_type_template_id_4f6bff92_hoisted_6, 8, RichFieldvue_type_template_id_4f6bff92_hoisted_4), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwcc-chip",
    onClick: _cache[1] || (_cache[1] = $event => _ctx.wrap('<a href="https://">', '</a>'))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiLink')), 1), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.placeholders, name => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: name,
      type: "button",
      class: "fwcc-chip",
      title: `${_ctx.tr(`UiPlaceholder_${name}`)}, {${name}\}`,
      onClick: $event => _ctx.wrap(`{${name}}`, '')
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`UiInsert_${name}`)), 9, RichFieldvue_type_template_id_4f6bff92_hoisted_7);
  }), 128)), _ctx.settingsLink ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: "fwcc-chip",
    onClick: _cache[2] || (_cache[2] = $event => _ctx.wrap('<a href="#fw-consent">', '</a>'))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiInsert_settings')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("textarea", {
    id: _ctx.id,
    ref: "field",
    class: "browser-default fwcc-input",
    rows: _ctx.rows,
    value: _ctx.modelValue,
    onInput: _cache[3] || (_cache[3] = $event => _ctx.$emit('update:modelValue', _ctx.valueOf($event)))
  }, null, 40, RichFieldvue_type_template_id_4f6bff92_hoisted_8)]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/RichField.vue?vue&type=template&id=4f6bff92

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/RichField.vue?vue&type=script&lang=ts


/* harmony default export */ var RichFieldvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    id: {
      type: String,
      required: true
    },
    modelValue: {
      type: String,
      required: true
    },
    rows: {
      type: Number,
      default: 5
    },
    /** offers a link that opens the settings of the banner */
    settingsLink: {
      type: Boolean,
      default: false
    },
    placeholders: {
      type: Array,
      default: () => []
    }
  },
  emits: ['update:modelValue'],
  methods: {
    tr: tr,
    valueOf: text_valueOf,
    wrap(before, after) {
      const field = this.$refs.field;
      const {
        selectionStart: from,
        selectionEnd: to,
        value
      } = field;
      const inside = after ? value.slice(from, to) : '';
      this.$emit('update:modelValue', value.slice(0, from) + before + inside + after + value.slice(to));
      this.$nextTick(() => {
        field.focus();
        const at = from + before.length + inside.length;
        field.setSelectionRange(from + before.length, at);
      });
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/RichField.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/RichField.vue



RichFieldvue_type_script_lang_ts.render = RichFieldvue_type_template_id_4f6bff92_render

/* harmony default export */ var RichField = (RichFieldvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/TextsTab.vue?vue&type=script&lang=ts







const TextsTabvue_type_script_lang_ts_words = (...names) => names.map(name => ({
  name
}));
const GROUPS = [{
  key: 'first',
  fields: [{
    name: 'title',
    rows: 1
  }, {
    name: 'intro',
    rows: 9,
    rich: true,
    placeholders: ['operator', 'purposes', 'providers']
  }, ...TextsTabvue_type_script_lang_ts_words('accept', 'reject', 'settings')]
}, {
  key: 'links',
  fields: [{
    name: 'privacyLabel'
  }, {
    name: 'privacyUrl',
    url: true
  }, {
    name: 'imprintLabel'
  }, {
    name: 'imprintUrl',
    url: true
  }]
}, {
  key: 'notes',
  fields: [{
    name: 'transferNote',
    rows: 3,
    rich: true,
    note: true
  }, {
    name: 'profilesNote',
    rows: 2,
    rich: true,
    note: true
  }, {
    name: 'closeNote',
    rows: 2,
    rich: true,
    note: true
  }, {
    name: 'gpcNote',
    rows: 3,
    look: {
      place: 'us-gpc',
      view: 'settings'
    }
  }, {
    name: 'gpcDone',
    rows: 1,
    look: {
      place: 'us-gpc',
      view: 'first'
    }
  }]
}, {
  key: 'exempt',
  region: 'fr-cnil',
  fields: [{
    name: 'exemptIntro',
    rows: 3,
    rich: true,
    look: {
      place: 'fr-cnil',
      view: 'first'
    }
  }, {
    name: 'exemptTitle',
    rows: 1,
    look: {
      place: 'fr-cnil',
      view: 'settings'
    }
  }, {
    name: 'exemptNote',
    rows: 4,
    rich: true,
    look: {
      place: 'fr-cnil',
      view: 'settings'
    }
  }]
}, {
  key: 'settings',
  fields: [{
    name: 'settingsTitle',
    rows: 1
  }, {
    name: 'settingsIntro',
    rows: 3,
    rich: true,
    placeholders: ['days']
  }, ...TextsTabvue_type_script_lang_ts_words('save', 'close', 'closeReject', 'required', 'reopen')]
}, {
  key: 'placeholder',
  fold: true,
  fields: [{
    name: 'placeholderTitle',
    rows: 1
  }, {
    name: 'placeholderText',
    rows: 3
  }, ...TextsTabvue_type_script_lang_ts_words('once', 'always')]
}, {
  key: 'words',
  fold: true,
  fields: TextsTabvue_type_script_lang_ts_words('servicesLabel', 'provider', 'purpose', 'retention', 'recipients', 'country', 'transfer', 'storage', 'privacyPolicy', 'session', 'persistent', 'proofId')
}];
/* harmony default export */ var TextsTabvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    CheckBox: CheckBox,
    FormRow: FormRow,
    LanguageTabs: LanguageTabs,
    ReportLink: ReportLink,
    RichField: RichField
  },
  props: {
    config: {
      type: Object,
      required: true
    },
    language: {
      type: String,
      required: true
    },
    languages: {
      type: Array,
      required: true
    },
    names: {
      type: Object,
      required: true
    },
    issues: {
      type: Array,
      required: true
    }
  },
  /** look: what the preview has to show for the field somebody writes in */
  emits: ['language', 'languages', 'reset', 'look'],
  data() {
    return {
      open: {},
      /** the notes whose tick was taken back: it stays until the hint is there again */
      offered: []
    };
  },
  computed: {
    groups() {
      const {
        regions
      } = this.config;
      return GROUPS.filter(group => !group.region || regions.indexOf(group.region) >= 0);
    },
    /** the editor's draft: the tabs change it in place, the editor watches it */
    draft() {
      return this.config;
    },
    /** the folded groups in which something is missing */
    missing() {
      return GROUPS.filter(group => group.fold && group.fields.some(f => this.issues.some(i => i.path === `texts.${this.language}.${f.name}`))).map(g => g.key).join(' ');
    }
  },
  watch: {
    /** Opens a group when something in it goes missing; closing it is up to the user. */
    missing: {
      immediate: true,
      handler(now, before = '') {
        now.split(' ').filter(key => key && before.split(' ').indexOf(key) < 0).forEach(key => {
          this.open[key] = true;
        });
      }
    }
  },
  methods: {
    tr: tr,
    isCovered(name) {
      return this.config.introCovers[this.language].indexOf(name) >= 0;
    },
    /** Only where the empty field was a problem: with the hint, and afterwards to take it back. */
    mayCover(name) {
      const {
        language
      } = this;
      const path = `texts.${language}.${name}`;
      return !(this.config.texts[language][name] || '').trim() && (this.isCovered(name) || this.offered.indexOf(path) >= 0 || this.issues.some(issue => issue.path === path));
    },
    cover(name, isCovered) {
      const {
        introCovers
      } = this.draft;
      const others = introCovers[this.language].filter(other => other !== name);
      introCovers[this.language] = isCovered ? others.concat(name) : others;
      this.offered.push(`texts.${this.language}.${name}`);
    },
    helpOf(name) {
      const {
        layout,
        compact
      } = this.config.design;
      if (name === 'title' && layout === 'bar' && compact) {
        return tr('UiWordingSpoken');
      }
      return name === 'intro' ? tr('UiParagraphHelp') : '';
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/TextsTab.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/TextsTab.vue



TextsTabvue_type_script_lang_ts.render = TextsTabvue_type_template_id_035b5219_render

/* harmony default export */ var TextsTab = (TextsTabvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/BannerEditor.vue?vue&type=script&lang=ts





















/** what a hint can lead to: a field, or a note that stands for a whole tab */
const FIELDS = '.fwcc-row[data-path], .fwcc-place[data-path]';
const TABS = ['services', 'texts', 'design', 'regions', 'settings', 'embed', 'history'];
/** quiet time after the last change before the server checks the draft (ms) */
const PAUSE = 500;
/* harmony default export */ var BannerEditorvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    AddServicePanel: AddServicePanel,
    CategoryPanel: CategoryPanel,
    ConfirmDialog: ConfirmDialog,
    DesignTab: DesignTab,
    EmbedTab: EmbedTab,
    HistoryTab: HistoryTab,
    IssueList: IssueList,
    LanguagesPanel: LanguagesPanel,
    PreviewPane: PreviewPane,
    PublishPanel: PublishPanel,
    RegionsTab: RegionsTab,
    ServicePanel: ServicePanel,
    ServicesTab: ServicesTab,
    SettingsTab: SettingsTab,
    StatusBadge: StatusBadge,
    TextsTab: TextsTab
  },
  provide() {
    return {
      fwccIssues: () => this.fieldIssues
    };
  },
  props: {
    app: {
      type: Object,
      required: true
    },
    initial: {
      type: Object,
      required: true
    },
    initialTab: {
      type: String,
      default: ''
    }
  },
  emits: ['close', 'tab', 'dirty'],
  data() {
    return {
      tabs: TABS,
      tab: TABS.indexOf(this.initialTab) >= 0 ? this.initialTab : TABS[0],
      banner: this.initial,
      config: clone(this.initial.config),
      name: this.initial.name,
      /** the last saved state, to tell whether something changed */
      saved: JSON.stringify([this.initial.name, this.initial.config]),
      language: languageFor(this.initial.config, this.app.language),
      templates: [],
      /** the categories the templates know, whether the banner has them or not */
      presets: [],
      /** the languages the templates were loaded for */
      templatesFor: '',
      templatesError: '',
      /** every hint, for the fields; and the same for lists, languages put together */
      issues: [],
      listed: [],
      changes: [],
      recommended: false,
      replaceCode: false,
      preview: null,
      checked: false,
      checkNumber: 0,
      timer: 0,
      busy: false,
      /** from the click on "Publish" until the panel is there */
      preparing: false,
      error: '',
      /** the last check got no answer; goes with the next one that does */
      checkError: '',
      conflict: false,
      /** what was sent without hearing an answer: the server may have done it */
      unheardDraft: '',
      unheardPublish: '',
      published: false,
      /** containers of the Tag Manager that still hold the old state */
      failed: [],
      /** the list of services to add is open */
      adding: false,
      /** what left the banner with "always without cookies", until the banner is read again */
      parted: null,
      /** which signals of Google follow a category that was added */
      mapped: '',
      /** narrow windows only: the preview covers the form */
      previewOpen: false,
      /** what the preview shows for the text somebody writes */
      look: null,
      service: null,
      serviceIndex: -1,
      category: null,
      categoryIndex: -1,
      /** something was entered in the open panel and not applied yet */
      panelChanged: false,
      languagesOpen: false,
      publishOpen: false,
      publishError: '',
      /** goes on while another tab of the editor is open */
      websiteCheck: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["markRaw"])(new websiteCheck_WebsiteCheck()),
      /** what the dialog asks: leave, reset, remove:<index>, restore:<version> */
      confirming: ''
    };
  },
  computed: {
    /** what the fields say; the list above the tabs waits for the server's next answer */
    fieldIssues() {
      return this.issues.filter(i => i.level !== 'warn' || !isCovered(this.config, i.path));
    },
    invalid() {
      return this.issues.some(i => i.level === 'error');
    },
    current() {
      return JSON.stringify([this.name, this.config]);
    },
    dirty() {
      return this.current !== this.saved || !!this.unheardDraft;
    },
    unsaved() {
      return this.dirty || this.panelChanged;
    },
    /** what visitors see is this draft */
    nothingNew() {
      return this.banner.liveVersion > 0 && !this.dirty && !this.banner.hasChanges;
    },
    /** the code on the website is from an older version and does not fit this one */
    codeChanged() {
      return this.banner.liveVersion > 1 && this.banner.codeVersion === this.banner.liveVersion;
    },
    /** live, but the code on the website seems to be missing or old */
    codeNote() {
      return codeNote(this.banner, this.app.language);
    },
    /** where a service can go: the categories of the banner, then the known ones it lacks */
    categories() {
      const own = this.config.categories;
      return own.concat(this.presets.filter(p => !own.some(c => c.id === p.id)));
    },
    savedIds() {
      const config = JSON.parse(this.saved)[1];
      return [...config.services, ...config.categories].map(entry => entry.id);
    },
    languages() {
      return languagesOf(this.config);
    },
    languageSet() {
      return this.languages.slice().sort().join(',');
    },
    withPreview() {
      return ['services', 'texts', 'design', 'regions', 'settings'].indexOf(this.tab) >= 0;
    },
    state() {
      if (this.busy || this.preparing) {
        return tr('UiSaving');
      }
      return tr(this.dirty ? 'UiUnsaved' : 'UiSaved');
    },
    question() {
      const [kind, value] = this.confirming.split(':');
      if (kind === 'leave') {
        return {
          title: tr('UiLeaveQuestion'),
          text: tr('UiLeaveText'),
          yes: tr('UiLeaveYes')
        };
      }
      if (kind === 'reset') {
        const names = this.app.languages;
        return {
          title: tr('UiResetQuestion', names[this.language] || this.language),
          text: tr('UiResetText'),
          yes: tr('UiResetYes')
        };
      }
      if (kind === 'remove') {
        const service = this.config.services[Number(value)];
        const {
          mode,
          service: id
        } = this.config.matomo;
        const isMeasured = !!service && mode !== 'off' && id === service.id;
        const ofMatomo = mode === 'cookieless' ? 'UiRemoveMatomoStays' : 'UiRemoveMatomoText';
        return {
          title: tr('UiRemoveQuestion', service ? serviceName(service, this.language) : ''),
          text: tr(isMeasured ? ofMatomo : 'UiRemoveText'),
          yes: tr('UiRemove')
        };
      }
      if (kind === 'restore') {
        return {
          title: tr('UiRestoreQuestion', value),
          text: tr('UiRestoreText'),
          yes: tr('UiRestore')
        };
      }
      return {
        title: '',
        text: '',
        yes: ''
      };
    }
  },
  watch: {
    current() {
      this.published = false;
      window.clearTimeout(this.timer);
      this.timer = window.setTimeout(() => {
        this.check();
      }, PAUSE);
    },
    unsaved(unsaved) {
      this.$emit('dirty', unsaved);
    },
    languageSet() {
      this.loadTemplates();
    },
    /** the address asks for another tab: the way back in the browser */
    initialTab(tab) {
      this.tab = TABS.indexOf(tab) >= 0 ? tab : TABS[0];
    },
    tab(tab) {
      this.$emit('tab', tab);
      this.previewOpen = false;
      this.mapped = '';
      this.showTab();
    }
  },
  mounted() {
    this.check();
    this.loadTemplates();
    this.showTab();
  },
  beforeUnmount() {
    window.clearTimeout(this.timer);
    this.checkNumber = -1;
    this.websiteCheck.end();
  },
  methods: {
    besideRetry: besideRetry,
    tr: tr,
    /** The templates hold the texts of the languages they were loaded for. */
    async loadTemplates() {
      const wanted = this.languageSet;
      if (wanted === this.templatesFor) {
        return;
      }
      try {
        const {
          services,
          texts
        } = await this.readTemplates(wanted.split(','));
        if (wanted === this.languageSet) {
          this.templates = services;
          this.presets = categoriesOf(texts);
          this.templatesFor = wanted;
          if (this.error === this.templatesError) {
            this.error = '';
          }
        }
      } catch (e) {
        this.templatesError = errorText(e);
        this.error = this.templatesError;
      }
    },
    async readTemplates(languages) {
      const {
        idSite
      } = this.banner;
      const [services, texts] = await Promise.all([api.serviceTemplates(idSite, languages), api.textTemplates(idSite, languages)]);
      return {
        services,
        texts
      };
    },
    /** The banner says something new with an exception: older banners have no text for it yet. */
    async fill(names) {
      const isMissing = l => names.some(n => !(this.config.texts[l][n] || '').trim());
      const languages = this.languages.filter(isMissing);
      if (!languages.length) {
        return;
      }
      try {
        fillTexts(this.config, names, await api.textTemplates(this.banner.idSite, languages));
      } catch (e) {
        this.error = errorText(e);
      }
    },
    /** On a phone the row of tabs scrolls: the current one stays in sight. */
    showTab() {
      this.$nextTick(() => {
        const button = document.getElementById(`fwcc-tab-${this.tab}`);
        if (button && button.parentElement) {
          button.parentElement.scrollLeft = button.offsetLeft - 24;
        }
      });
    },
    /** Whether there was one to close. */
    closePreview() {
      if (!this.previewOpen) {
        return false;
      }
      this.previewOpen = false;
      this.$refs.previewButton.focus();
      return true;
    },
    /** Only the answer to the newest question counts; an older one is 'late'. */
    async check() {
      this.checkNumber += 1;
      const asked = this.checkNumber;
      try {
        const answer = await api.check(this.banner, this.config);
        if (asked !== this.checkNumber) {
          return 'late';
        }
        const hints = answer.hints.map(hintIssue);
        this.issues = answer.errors.map(e => errorIssue(e, this.config)).concat(hints);
        this.listed = answer.errors.map(e => errorLine(e, this.config)).concat(summary(answer.hints));
        this.checkError = '';
        this.changes = answer.changes;
        this.recommended = answer.recommendAskAgain;
        this.replaceCode = answer.replaceCode;
        this.preview = answer.preview || this.preview;
        this.checked = true;
        if (!this.invalid && this.error === tr('UiErrorsFirst')) {
          this.error = '';
        }
        return 'done';
      } catch (e) {
        if (asked !== this.checkNumber) {
          return 'late';
        }
        this.checkError = errorText(e);
        return 'failed';
      }
    },
    take(banner) {
      this.banner = banner;
      this.config = clone(banner.config);
      this.name = banner.name;
      this.saved = JSON.stringify([banner.name, banner.config]);
      this.unheardDraft = '';
      this.unheardPublish = '';
      if (!banner.config.texts[this.language]) {
        this.language = banner.config.defaultLanguage;
      }
      this.check();
    },
    async attempt(work) {
      this.busy = true;
      this.error = '';
      this.conflict = false;
      try {
        await work();
        return true;
      } catch (e) {
        this.error = errorText(e);
        this.conflict = this.error === tr('ErrorConflict');
        return false;
      } finally {
        this.busy = false;
      }
    },
    /** The answer of the server to what was sent; something typed meanwhile stays, unsaved. */
    moveOn(banner, sent) {
      if (this.current === sent) {
        this.take(banner);
      } else {
        this.banner = banner;
        this.saved = sent;
        this.unheardDraft = '';
        this.unheardPublish = '';
      }
    },
    /**
     * Before the next change: did the last one get through, and only its answer got lost? Then the
     * banner has moved on, and without this its user would be in conflict with nobody else. While
     * the server does not tell, it stays open, and nothing follows.
     */
    async catchUp() {
      if (!this.unheardDraft && !this.unheardPublish) {
        return;
      }
      const {
        idSite,
        idBanner,
        draftRevision
      } = this.banner;
      const now = await api.banner(idSite, idBanner);
      if (this.unheardDraft && now.draftRevision !== draftRevision) {
        // the same once more: the server knows its content and tells whether it was this one
        const [name, config] = JSON.parse(this.unheardDraft);
        try {
          this.banner = await api.save(this.banner, config, name);
          this.saved = this.unheardDraft;
        } catch (e) {
          if (isUnanswered(e) || errorText(e) === tr('ErrorConflict')) {
            throw e;
          }
          // refused, so it was somebody else: the next change is told so
        }
      } else if (this.unheardPublish && now.draftRevision === draftRevision + 1 && now.lastVersion === this.banner.lastVersion + 1) {
        this.banner = now; // publishing raises both by one, nothing else does
      }
      this.unheardDraft = '';
      this.unheardPublish = '';
    },
    async save() {
      const sent = this.current;
      return this.attempt(async () => {
        await this.catchUp();
        let {
          banner
        } = this;
        try {
          if (this.saved !== sent) {
            const [name, config] = JSON.parse(sent);
            banner = await api.save(banner, config, name);
          }
        } catch (e) {
          if (isUnanswered(e)) {
            this.unheardDraft = sent;
            throw e; // a check would not be answered either
          }
          // the list names the fields, in the language of the user
          if (errorText(e) !== tr('ErrorConflict') && (await this.check()) === 'done' && this.invalid) {
            throw new Error(tr('UiErrorsFirst'));
          }
          throw e;
        }
        this.moveOn(banner, sent);
      });
    },
    reload() {
      return this.attempt(async () => {
        this.take(await api.banner(this.banner.idSite, this.banner.idBanner));
        this.parted = null;
      });
    },
    /** Saves and checks until nothing is open: the panel shows what will be published. */
    async settle() {
      if (this.dirty && !(await this.save())) {
        return false;
      }
      window.clearTimeout(this.timer);
      const answer = await this.check();
      if (answer === 'done' && !this.dirty) {
        return true;
      }
      return answer !== 'failed' && this.settle();
    },
    async preparePublish() {
      this.preparing = true;
      try {
        if (await this.settle()) {
          this.publishError = '';
          this.publishOpen = true;
        }
      } finally {
        this.preparing = false;
      }
    },
    async publish(choice) {
      const sent = this.saved;
      const wish = JSON.stringify(choice);
      const isRepeated = this.unheardPublish === wish;
      const {
        lastVersion
      } = this.banner;
      const done = await this.attempt(async () => {
        await this.catchUp();
        let {
          banner
        } = this;
        // the click before this one may have done it, just as it is wanted now
        if (!isRepeated || banner.lastVersion === lastVersion || banner.liveVersion !== banner.lastVersion) {
          try {
            banner = await api.publish(banner, choice.askAgain, choice.note);
          } catch (e) {
            this.unheardPublish = isUnanswered(e) ? wish : '';
            throw e;
          }
        }
        this.failed = banner.failedContainers || [];
        this.moveOn(banner, sent);
      });
      if (done) {
        this.publishOpen = false;
        this.published = true;
      } else {
        this.publishError = this.error;
      }
    },
    /** An identifier that was saved stays: scripts and tags on the website may use it. */
    isSaved(index, entry) {
      return index >= 0 && !!entry && this.savedIds.indexOf(entry.id) >= 0;
    },
    /** A hint can be older than the list: what it is about may be gone. */
    openService(index) {
      if (this.config.services[index]) {
        this.serviceIndex = index;
        this.service = this.config.services[index];
      }
    },
    openCategory(index) {
      const category = index < 0 ? emptyCategory(this.languages) : this.config.categories[index];
      if (category) {
        this.categoryIndex = index;
        this.category = category;
      }
    },
    async pick(template) {
      this.adding = false;
      if (template) {
        // a template is complete: it is there at once, one click opens it
        this.include(fitLanguages(clone(template), this.languages));
        return;
      }
      // an own service waits for the consent unless somebody decides otherwise: it never starts in
      // a category that is always on, not even while the templates with the others are on the way
      const optional = () => this.categories.filter(c => !c.required);
      if (!optional().length) {
        await this.loadTemplates();
        if (this.service || this.category || this.languagesOpen || this.publishOpen || this.confirming) {
          return; // something else was opened meanwhile
        }
      }
      const category = optional().find(c => c.id === 'marketing') || optional()[0];
      if (category) {
        this.serviceIndex = -1;
        this.service = emptyService(category.id, this.languages);
      }
    },
    /** The check of the website has found a service that is not in the banner. */
    addTemplate(id) {
      const template = this.templates.find(t => t.id === id);
      if (template && !this.config.services.some(s => s.id === id)) {
        this.pick(template);
      }
    },
    /** Adds a service, and its category when the banner does not have it yet. */
    include(service) {
      this.needCategory(service.category);
      addService(this.config, service);
    },
    needCategory(id) {
      const preset = this.presets.find(p => p.id === id);
      if (preset && !this.config.categories.some(c => c.id === id)) {
        // the presets may still be those of the languages before
        this.newCategory(fitLanguages(clone(preset), this.languages));
      }
    },
    newCategory(category) {
      const types = addCategory(this.config, category, this.presets.map(p => p.id));
      this.mapped = types.length && this.config.google.enabled ? tr('UiGoogleMapped', types.join(', '), categoryName(category, this.language)) : '';
    },
    applyService(service) {
      const former = this.config.services[this.serviceIndex];
      if (!former) {
        this.include(service);
      } else {
        this.needCategory(service.category);
        this.config.services.splice(this.serviceIndex, 1, service);
        if (former.id !== service.id) {
          moveReferences(this.config, former.id, service.id);
        }
      }
      this.service = null;
    },
    applyCategory(category) {
      const former = this.config.categories[this.categoryIndex];
      if (!former) {
        this.newCategory(category);
      } else {
        this.config.categories.splice(this.categoryIndex, 1, category);
        if (former.id !== category.id) {
          moveReferences(this.config, former.id, category.id);
        }
      }
      this.category = null;
    },
    dropCategory(id) {
      if (removeCategory(this.config, id)) {
        this.category = null;
      }
    },
    askRemove(index) {
      this.confirming = `remove:${index}`;
    },
    askRestore(version) {
      this.confirming = `restore:${version}`;
    },
    leave() {
      if (this.unsaved) {
        this.confirming = 'leave';
      } else {
        this.$emit('close');
      }
    },
    confirmed() {
      const [kind, value] = this.confirming.split(':');
      this.confirming = '';
      if (kind === 'leave') {
        this.$emit('close');
      } else if (kind === 'remove') {
        removeService(this.config, Number(value));
      } else if (kind === 'reset') {
        this.resetTexts();
      } else if (kind === 'restore') {
        this.attempt(async () => {
          await this.catchUp();
          this.take(await api.restore(this.banner, Number(value)));
          this.parted = null;
          this.tab = 'services';
        });
      }
    },
    resetTexts() {
      const {
        language
      } = this;
      return this.attempt(async () => {
        const templates = await api.textTemplates(this.banner.idSite, [language]);
        const {
          privacyUrl,
          imprintUrl
        } = this.config.texts[language];
        this.config.texts[language] = Object.assign(Object.assign({}, templates[language].texts), {}, {
          privacyUrl,
          imprintUrl
        });
        this.config.introCovers[language] = [];
      });
    },
    manageLanguages() {
      this.error = '';
      this.languagesOpen = true;
    },
    includeLanguage(language) {
      return this.attempt(async () => {
        const wanted = this.languages.concat(language);
        const {
          services,
          texts
        } = await this.readTemplates(wanted);
        addLanguage(this.config, language, texts[language], services);
        this.templates = services;
        this.presets = categoriesOf(texts);
        this.templatesFor = wanted.sort().join(',');
        this.language = language;
      });
    },
    excludeLanguage(language) {
      removeLanguage(this.config, language);
      if (this.language === language) {
        this.language = this.config.defaultLanguage;
      }
    },
    /** Leads to the field of a hint: its tab, its panel, its language; then the focus. */
    go(path) {
      const place = placeOf(path);
      this.publishOpen = false;
      this.tab = place.tab;
      if (place.language && this.config.texts[place.language]) {
        this.language = place.language;
      }
      if (place.index >= 0 && path.indexOf('services.') === 0) {
        this.openService(place.index);
      } else if (place.index >= 0) {
        this.openCategory(place.index);
      }
      // a panel takes the focus when it opens, the field comes after it
      this.$nextTick(() => window.setTimeout(() => this.focusField(path), 60));
    },
    focusField(path) {
      // the one that names the place most exactly
      const pathOf = el => el.dataset.path || '';
      const [field] = Array.from(document.querySelectorAll(FIELDS)).filter(el => covers(pathOf(el), path)).sort((a, b) => pathOf(b).length - pathOf(a).length);
      if (!field) {
        return;
      }
      for (let el = field; el; el = el.parentElement) {
        if (el instanceof HTMLDetailsElement) {
          el.open = true;
        }
      }
      field.scrollIntoView({
        block: 'center'
      });
      // a text field has the buttons of its toolbar in front of it
      const control = field.querySelector('input, select, textarea') || field.querySelector('button, a');
      (control || field).focus();
    },
    onTabKey(event) {
      const step = {
        ArrowRight: 1,
        ArrowLeft: -1
      };
      if (step[event.key]) {
        event.preventDefault();
        const next = (this.tabs.indexOf(this.tab) + step[event.key] + this.tabs.length) % this.tabs.length;
        this.lead(this.tabs[next]);
      }
    },
    /** Another tab, and the focus on it: what had the focus may be gone with the old one. */
    lead(tab) {
      this.tab = tab;
      this.$nextTick(() => {
        const button = document.getElementById(`fwcc-tab-${tab}`);
        if (button) {
          button.focus();
          button.scrollIntoView({
            block: 'nearest',
            inline: 'nearest'
          });
        }
      });
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/BannerEditor.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/BannerEditor.vue



BannerEditorvue_type_script_lang_ts.render = BannerEditorvue_type_template_id_bcece6f4_render

/* harmony default export */ var BannerEditor = (BannerEditorvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/CreatePanel.vue?vue&type=template&id=77c4149b

const CreatePanelvue_type_template_id_77c4149b_hoisted_1 = {
  key: 0,
  class: "fwcc-note is-error",
  role: "alert"
};
const CreatePanelvue_type_template_id_77c4149b_hoisted_2 = ["id"];
const CreatePanelvue_type_template_id_77c4149b_hoisted_3 = ["id"];
const CreatePanelvue_type_template_id_77c4149b_hoisted_4 = ["id", "onUpdate:modelValue"];
const CreatePanelvue_type_template_id_77c4149b_hoisted_5 = ["disabled"];
function CreatePanelvue_type_template_id_77c4149b_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_FormRow = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FormRow");
  const _component_CheckBox = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("CheckBox");
  const _component_SidePanel = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SidePanel");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_SidePanel, {
    open: _ctx.open,
    size: "narrow",
    title: _ctx.tr('UiCreate'),
    "close-label": _ctx.tr('UiClose'),
    "onUpdate:open": _cache[4] || (_cache[4] = $event => _ctx.$emit('close', !!_ctx.unheard))
  }, {
    footer: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline",
      onClick: _cache[2] || (_cache[2] = $event => _ctx.$emit('close', !!_ctx.unheard))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCancel')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn fwci-primary",
      disabled: _ctx.busy || !_ctx.name.trim() || !_ctx.chosen.length,
      onClick: _cache[3] || (_cache[3] = (...args) => _ctx.create && _ctx.create(...args))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCreate')), 9, CreatePanelvue_type_template_id_77c4149b_hoisted_5)]),
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [_ctx.error ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", CreatePanelvue_type_template_id_77c4149b_hoisted_1, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.error), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
      label: _ctx.tr('UiBannerName'),
      wide: ""
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
        id: id,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.name = $event),
        type: "text",
        maxlength: "100",
        class: "browser-default fwcc-input"
      }, null, 8, CreatePanelvue_type_template_id_77c4149b_hoisted_2), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.name]])]),
      _: 1
    }, 8, ["label"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
      label: _ctx.tr('UiOperator'),
      help: _ctx.tr('UiOperatorHelp'),
      wide: ""
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
        id: id,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => _ctx.operator = $event),
        type: "text",
        maxlength: "200",
        class: "browser-default fwcc-input"
      }, null, 8, CreatePanelvue_type_template_id_77c4149b_hoisted_3), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.operator]])]),
      _: 1
    }, 8, ["label", "help"]), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.links, (_, link) => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_FormRow, {
        key: link,
        label: _ctx.tr(`UiText_${link}`),
        error: _ctx.wrong[link],
        wide: ""
      }, {
        default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
          id
        }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
          id: id,
          "onUpdate:modelValue": $event => _ctx.links[link] = $event,
          type: "url",
          placeholder: "https://",
          class: "browser-default fwcc-input"
        }, null, 8, CreatePanelvue_type_template_id_77c4149b_hoisted_4), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.links[link], void 0, {
          trim: true
        }]])]),
        _: 2
      }, 1032, ["label", "error"]);
    }), 128)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
      label: _ctx.tr('UiLanguages'),
      help: _ctx.tr('UiLanguagesHelp'),
      group: "",
      wide: ""
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.ready, l => {
        return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_CheckBox, {
          key: l,
          "model-value": _ctx.chosen.indexOf(l) >= 0,
          label: _ctx.names[l] || l,
          "onUpdate:modelValue": $event => _ctx.toggle(l, $event)
        }, null, 8, ["model-value", "label", "onUpdate:modelValue"]);
      }), 128))]),
      _: 1
    }, 8, ["label", "help"])]),
    _: 1
  }, 8, ["open", "title", "close-label"]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/CreatePanel.vue?vue&type=template&id=77c4149b

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/CreatePanel.vue?vue&type=script&lang=ts







/** languages with ready texts; more can be added in the editor */
const READY = ['de', 'en', 'fr', 'es', 'it'];
/* harmony default export */ var CreatePanelvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    CheckBox: CheckBox,
    FormRow: FormRow,
    SidePanel: SidePanel
  },
  props: {
    open: {
      type: Boolean,
      required: true
    },
    idSite: {
      type: Number,
      required: true
    },
    siteName: {
      type: String,
      required: true
    },
    /** names of the banners this website has already */
    taken: {
      type: Array,
      required: true
    },
    language: {
      type: String,
      required: true
    },
    names: {
      type: Object,
      required: true
    }
  },
  emits: ['close', 'created'],
  data() {
    return {
      ready: READY,
      name: '',
      operator: '',
      links: {
        privacyUrl: '',
        imprintUrl: ''
      },
      /** what is wrong with a link, until the next try */
      wrong: {},
      chosen: [],
      busy: false,
      error: '',
      /** what was sent without hearing an answer: the banner may be there */
      unheard: ''
    };
  },
  watch: {
    open: {
      immediate: true,
      handler(open) {
        if (open) {
          this.name = freeName(this.siteName, this.taken);
          this.operator = '';
          this.links = {
            privacyUrl: '',
            imprintUrl: ''
          };
          this.wrong = {};
          this.chosen = [READY.indexOf(this.language) >= 0 ? this.language : 'en'];
          this.error = '';
          this.unheard = '';
        }
      }
    }
  },
  methods: {
    tr: tr,
    /** The banner of the click before this one, when only the answer got lost. */
    async found(name) {
      const known = this.taken.indexOf(name) >= 0 ? undefined : (await api.banners(this.idSite)).find(b => b.name === name);
      if (!known) {
        return null;
      }
      const banner = await api.banner(this.idSite, known.idBanner);
      const {
        operator,
        texts
      } = banner.config;
      const {
        privacyUrl,
        imprintUrl
      } = this.links;
      // somebody else may have used the same name: theirs is another one, or already in work
      const isOwn = banner.draftRevision === 1 && !banner.lastVersion && operator === this.operator.trim() && Object.keys(texts).sort().join() === [...this.chosen].sort().join() && Object.values(texts).every(t => t.privacyUrl === privacyUrl.trim() && t.imprintUrl === imprintUrl.trim());
      return isOwn ? banner : null;
    },
    toggle(language, on) {
      this.chosen = this.chosen.filter(l => l !== language).concat(on ? [language] : []);
    },
    async create() {
      this.wrong = {};
      Object.keys(this.links).filter(name => this.links[name] && !isLink(this.links[name])).forEach(name => {
        this.wrong[name] = tr('Rule_link', 'https://');
      });
      if (Object.keys(this.wrong).length) {
        this.$nextTick(() => {
          var _document$querySelect;
          return (_document$querySelect = document.querySelector('.fwcc-sidepanel [aria-invalid="true"]')) === null || _document$querySelect === void 0 ? void 0 : _document$querySelect.focus();
        });
        return;
      }
      this.busy = true;
      this.error = '';
      const name = this.name.trim();
      const owner = {
        operator: this.operator,
        privacyUrl: this.links.privacyUrl,
        imprintUrl: this.links.imprintUrl
      };
      const sent = JSON.stringify([name, this.chosen, owner]);
      try {
        const banner = this.unheard === sent && (await this.found(name)) || (await api.create(this.idSite, name, this.chosen, owner));
        this.$emit('created', banner);
      } catch (e) {
        this.error = errorText(e);
        this.unheard = isUnanswered(e) ? sent : '';
      }
      this.busy = false;
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/CreatePanel.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/CreatePanel.vue



CreatePanelvue_type_script_lang_ts.render = CreatePanelvue_type_template_id_77c4149b_render

/* harmony default export */ var CreatePanel = (CreatePanelvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/FeedbackBar.vue?vue&type=template&id=bc0ade0c

const FeedbackBarvue_type_template_id_bc0ade0c_hoisted_1 = ["title"];
const FeedbackBarvue_type_template_id_bc0ade0c_hoisted_2 = ["title"];
const FeedbackBarvue_type_template_id_bc0ade0c_hoisted_3 = ["title", "aria-label", "aria-pressed", "disabled", "onClick"];
const FeedbackBarvue_type_template_id_bc0ade0c_hoisted_4 = ["d"];
const FeedbackBarvue_type_template_id_bc0ade0c_hoisted_5 = ["title"];
const FeedbackBarvue_type_template_id_bc0ade0c_hoisted_6 = {
  class: "fwcc-feedback__lead"
};
const FeedbackBarvue_type_template_id_bc0ade0c_hoisted_7 = {
  viewBox: "0 0 24 24",
  width: "14",
  height: "14",
  "aria-hidden": "true",
  focusable: "false"
};
const FeedbackBarvue_type_template_id_bc0ade0c_hoisted_8 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("circle", {
  cx: "12",
  cy: "12",
  r: "9"
}, null, -1);
const FeedbackBarvue_type_template_id_bc0ade0c_hoisted_9 = ["d"];
const FeedbackBarvue_type_template_id_bc0ade0c_hoisted_10 = {
  class: "fwcc-feedback__word"
};
function FeedbackBarvue_type_template_id_bc0ade0c_render(_ctx, _cache, $props, $setup, $data, $options) {
  return _ctx.feedback.enabled || _ctx.leads ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    key: 0,
    ref: "bar",
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcc-feedback", {
      'is-voted': _ctx.vote !== '',
      'is-narrow': _ctx.narrow,
      'has-write-link': _ctx.writes
    }])
  }, [_ctx.feedback.enabled ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    ref: "question",
    class: "fwcc-feedback__question",
    title: _ctx.question
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.question), 9, FeedbackBarvue_type_template_id_bc0ade0c_hoisted_1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    class: "fwcc-feedback__short",
    title: _ctx.question,
    "aria-hidden": "true"
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('FeedbackQuestionShort')), 9, FeedbackBarvue_type_template_id_bc0ade0c_hoisted_2), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.choices, choice => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: choice,
      ref_for: true,
      ref: "thumbs",
      type: "button",
      class: "fwcc-feedback__thumb",
      title: _ctx.vote === '' ? _ctx.label(choice) : undefined,
      "aria-label": _ctx.label(choice),
      "aria-pressed": _ctx.vote === choice ? 'true' : 'false',
      disabled: _ctx.vote !== '',
      onClick: $event => _ctx.send(choice, $event)
    }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("svg", {
      viewBox: "0 0 24 24",
      width: "14",
      height: "14",
      "aria-hidden": "true",
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(`fwcc-feedback__icon--${choice}`)
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("path", {
      d: _ctx.thumbPath
    }, null, 8, FeedbackBarvue_type_template_id_bc0ade0c_hoisted_4)], 2))], 8, FeedbackBarvue_type_template_id_bc0ade0c_hoisted_3);
  }), 128)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    ref: "thanks",
    class: "fwcc-feedback__thanks",
    role: "status",
    title: _ctx.narrow && _ctx.thanks || undefined
  }, [_ctx.writes ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", FeedbackBarvue_type_template_id_bc0ade0c_hoisted_6, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('FeedbackThanksDown')) + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(' '), 1), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveDynamicComponent"])(_ctx.reports ? 'button' : 'a'), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["mergeProps"])({
    ref: "write",
    class: "fwcc-feedback__write"
  }, _ctx.way, {
    onClick: _cache[0] || (_cache[0] = $event => _ctx.go($event, 'vote'))
  }), {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('FeedbackThanksDownLink')), 1)]),
    _: 1
  }, 16))], 64)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 1
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.thanks), 1)], 64))], 8, FeedbackBarvue_type_template_id_bc0ade0c_hoisted_5)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.leads && !_ctx.writes ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveDynamicComponent"])(_ctx.reports ? 'button' : 'a'), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["mergeProps"])({
    key: 1,
    ref: "support",
    class: "fwcc-feedback__support"
  }, _ctx.way, {
    title: _ctx.tr(_ctx.reports ? 'ReportTitle' : 'SupportTitle'),
    onClick: _cache[1] || (_cache[1] = $event => _ctx.go($event, 'support'))
  }), {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("svg", FeedbackBarvue_type_template_id_bc0ade0c_hoisted_7, [FeedbackBarvue_type_template_id_bc0ade0c_hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("path", {
      d: _ctx.helpPath
    }, null, 8, FeedbackBarvue_type_template_id_bc0ade0c_hoisted_9)])), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", FeedbackBarvue_type_template_id_bc0ade0c_hoisted_10, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Support')), 1)]),
    _: 1
  }, 16, ["title"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 2)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/FeedbackBar.vue?vue&type=template&id=bc0ade0c

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/FeedbackBar.vue?vue&type=script&lang=ts


const FeedbackBarvue_type_script_lang_ts_PLUGIN = 'FeinwerkConsentControl';
/** a thumb outline (24 x 24); the down thumb is the same, rotated */
const THUMB_PATH = 'M3 10h4v10H3zM7 10l4-7c1.3 0 2.2 1.1 2 2.4L12.4 9H19a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.8 20H7';
/** a row that leaves the question less than this and cuts it shows the short one (px) */
const ROOM = 160;
/** the support link appears where the thumb was: a second click this soon is not for it (ms) */
const DOUBLE_CLICK = 600;
/** localStorage: this browser's vote per question and plugin version (a convenience only) */
function storageKey(topic) {
  return `${FeedbackBarvue_type_script_lang_ts_PLUGIN}.feedback.${topic}`;
}
function storedVote(topic, version) {
  try {
    const stored = JSON.parse(window.localStorage.getItem(storageKey(topic)) || '{}');
    return stored.version === version && (stored.vote === 'up' || stored.vote === 'down') ? stored.vote : '';
  } catch (e) {
    return '';
  }
}
/* harmony default export */ var FeedbackBarvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    idSite: {
      type: Number,
      required: true
    },
    /** the store "topic": one of the plugin's PluginFeedback::TOPICS */
    topic: {
      type: String,
      required: true
    },
    /** the question, already translated */
    question: {
      type: String,
      required: true
    },
    feedback: {
      type: Object,
      default: () => ({
        enabled: false,
        supportUrl: '',
        version: ''
      })
    },
    /** the page has a form for a report: support and "write to us" open it (event "report") */
    reports: {
      type: Boolean,
      default: false
    }
  },
  emits: ['report'],
  data() {
    return {
      vote: storedVote(this.topic, this.feedback.version),
      /** too little room for the text beside the word "Support": the icon alone */
      narrow: false,
      votedAt: 0,
      resize: null
    };
  },
  computed: {
    choices() {
      return ['up', 'down'];
    },
    thumbPath() {
      return THUMB_PATH;
    },
    helpPath() {
      return 'M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6M12 17h.01';
    },
    thanks() {
      if (this.vote === '') {
        return '';
      }
      return this.writes ? `${this.tr('FeedbackThanksDown')} ${this.tr('FeedbackThanksDownLink')}` : this.tr('FeedbackThanks');
    },
    /**
     * After a thumb down the thanks asks what is missing and ends with the link to write it. With
     * the question switched off since then there is no thanks, and the support link stays.
     */
    writes() {
      return this.feedback.enabled && this.vote === 'down' && this.leads;
    },
    /** there is somewhere to write to: the form or the support page */
    leads() {
      return this.reports || !!this.feedback.supportUrl;
    },
    way() {
      return this.reports ? {
        type: 'button'
      } : {
        href: this.feedback.supportUrl,
        target: '_blank',
        rel: 'noopener noreferrer'
      };
    }
  },
  watch: {
    vote() {
      this.fit();
    }
  },
  mounted() {
    this.fit();
    const bar = this.$refs.bar;
    // a hidden row (a widget minimised) has no width and is measured when it appears
    if (bar && typeof ResizeObserver !== 'undefined') {
      this.resize = new ResizeObserver(() => this.fit());
      this.resize.observe(bar);
    }
  },
  beforeUnmount() {
    if (this.resize) {
      this.resize.disconnect();
    }
  },
  methods: {
    /**
     * Where the question has less than ROOM and is cut, the short one takes its place and the word
     * "Support" goes. After a vote it goes as soon as the thanks is cut; after a thumb down the
     * link in it stays alone then. Measured with all the words there; a hidden row has no width
     * and stays as it is until it appears.
     */
    fit() {
      this.narrow = false;
      this.$nextTick(() => {
        const voted = this.vote !== '';
        const text = this.$refs[voted ? 'thanks' : 'question'];
        this.narrow = !!text && (voted || text.clientWidth < ROOM) && text.scrollWidth > text.clientWidth + 1;
      });
    },
    tr(key) {
      return Object(external_CoreHome_["translate"])(`${FeedbackBarvue_type_script_lang_ts_PLUGIN}_${key}`);
    },
    label(choice) {
      return choice === 'up' ? this.tr('FeedbackYes') : this.tr('FeedbackNo');
    },
    /**
     * Matomo's tooltip closes when the pointer or the focus leaves its element. A thumb that a
     * finger has just tapped goes without either, and its tooltip would stay over the page.
     */
    closeTooltips() {
      const left = {
        bubbles: true,
        relatedTarget: document.body
      };
      this.$refs.thumbs.forEach(thumb => {
        thumb.dispatchEvent(new MouseEvent('mouseout', left));
        thumb.dispatchEvent(new FocusEvent('focusout', left));
      });
    },
    go(event, place) {
      if (Date.now() - this.votedAt < DOUBLE_CLICK) {
        event.preventDefault();
      } else if (this.reports) {
        this.$emit('report', place);
      }
    },
    send(vote, event) {
      // before the thumbs go: a closing tooltip gives the title back
      this.closeTooltips();
      this.votedAt = Date.now();
      this.vote = vote;
      // the thumb is gone: whoever voted by keyboard goes on at the link to the support, not at the
      // top of the page. A click by keyboard counts no mouse clicks, one by a screen reader has no
      // pointer
      if (event.detail === 0 || event.pointerType === '') {
        this.$nextTick(() => {
          const link = this.$refs.write || this.$refs.support;
          if (link) {
            link.focus({
              preventScroll: true
            });
          }
        });
      }
      try {
        const stored = {
          version: this.feedback.version,
          vote
        };
        window.localStorage.setItem(storageKey(this.topic), JSON.stringify(stored));
      } catch (e) {
        // private mode or blocked storage: the thanks is shown anyway
      }
      // Best effort: the vote is a hint for Feinwerk, a failed request needs no error message.
      external_CoreHome_["AjaxHelper"].post({
        method: `${FeedbackBarvue_type_script_lang_ts_PLUGIN}.sendFeedback`,
        idSite: this.idSite
      }, {
        topic: this.topic,
        vote
      }, {
        createErrorNotification: false
      }).catch(() => undefined);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/FeedbackBar.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/FeedbackBar.vue



FeedbackBarvue_type_script_lang_ts.render = FeedbackBarvue_type_template_id_bc0ade0c_render

/* harmony default export */ var FeedbackBar = (FeedbackBarvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/ReportPanel.vue?vue&type=template&id=b2d00bea

const ReportPanelvue_type_template_id_b2d00bea_hoisted_1 = ["href"];
const ReportPanelvue_type_template_id_b2d00bea_hoisted_2 = ["id", "data-start"];
const ReportPanelvue_type_template_id_b2d00bea_hoisted_3 = ["value"];
const ReportPanelvue_type_template_id_b2d00bea_hoisted_4 = ["id", "data-start"];
const ReportPanelvue_type_template_id_b2d00bea_hoisted_5 = ["id", "data-start"];
const ReportPanelvue_type_template_id_b2d00bea_hoisted_6 = ["id"];
const ReportPanelvue_type_template_id_b2d00bea_hoisted_7 = {
  class: "fwcc-fold"
};
const ReportPanelvue_type_template_id_b2d00bea_hoisted_8 = {
  class: "fwcc-along"
};
const ReportPanelvue_type_template_id_b2d00bea_hoisted_9 = ["href"];
const ReportPanelvue_type_template_id_b2d00bea_hoisted_10 = {
  key: 0,
  class: "fwcc-note is-error fwcc-notsent",
  role: "alert"
};
const ReportPanelvue_type_template_id_b2d00bea_hoisted_11 = {
  key: 0,
  class: "fwcc-buttons"
};
const ReportPanelvue_type_template_id_b2d00bea_hoisted_12 = ["href"];
const ReportPanelvue_type_template_id_b2d00bea_hoisted_13 = ["disabled"];
const ReportPanelvue_type_template_id_b2d00bea_hoisted_14 = ["aria-disabled"];
function ReportPanelvue_type_template_id_b2d00bea_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_FormRow = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FormRow");
  const _component_SidePanel = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SidePanel");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_SidePanel, {
    open: _ctx.shown,
    size: "narrow",
    title: _ctx.tr('ReportTitle'),
    "close-label": _ctx.tr('UiClose'),
    "onUpdate:open": _ctx.close
  }, {
    footer: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [_ctx.error ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", ReportPanelvue_type_template_id_b2d00bea_hoisted_10, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.error) + " ", 1), _ctx.mayWriteElsewhere ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", ReportPanelvue_type_template_id_b2d00bea_hoisted_11, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "fwcc-link",
      onClick: _cache[4] || (_cache[4] = (...args) => _ctx.copy && _ctx.copy(...args))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.copied ? 'UiCopied' : 'ReportCopy')), 1), _ctx.feedback.supportUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 0,
      href: _ctx.feedback.supportUrl,
      target: "_blank",
      rel: "noopener noreferrer"
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ReportSupportLink')), 9, ReportPanelvue_type_template_id_b2d00bea_hoisted_12)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.thanks ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 1,
      ref: "done",
      type: "button",
      class: "btn fwci-primary",
      onClick: _cache[5] || (_cache[5] = (...args) => _ctx.close && _ctx.close(...args))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiClose')), 513)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 2
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline",
      disabled: _ctx.busy,
      onClick: _cache[6] || (_cache[6] = (...args) => _ctx.close && _ctx.close(...args))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UiCancel')), 9, ReportPanelvue_type_template_id_b2d00bea_hoisted_13), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn fwci-primary",
      "aria-disabled": _ctx.busy ? 'true' : undefined,
      onClick: _cache[7] || (_cache[7] = (...args) => _ctx.send && _ctx.send(...args))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.busy ? 'ReportSending' : 'ReportSend')), 9, ReportPanelvue_type_template_id_b2d00bea_hoisted_14)], 64))]),
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", {
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcc-said", {
        'fwcc-note is-ok': _ctx.thanks
      }]),
      role: "status"
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.thanks), 3), !_ctx.thanks ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 0
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ReportIntro')) + " ", 1), _ctx.feedback.supportUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 0
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ReportSupport')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
      href: _ctx.feedback.supportUrl,
      target: "_blank",
      rel: "noopener noreferrer"
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ReportSupportLink')), 9, ReportPanelvue_type_template_id_b2d00bea_hoisted_1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
      label: _ctx.tr('ReportTopic'),
      wide: ""
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
        id: id,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.draft.topic = $event),
        "data-start": _ctx.start === 'topic' ? '' : undefined,
        class: "browser-default fwcc-input"
      }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.topics, topic => {
        return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("option", {
          key: topic,
          value: topic
        }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`ReportTopic_${topic}`)), 9, ReportPanelvue_type_template_id_b2d00bea_hoisted_3);
      }), 128))], 8, ReportPanelvue_type_template_id_b2d00bea_hoisted_2), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelSelect"], _ctx.draft.topic]])]),
      _: 1
    }, 8, ["label"]), _ctx.hasDetail ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_FormRow, {
      key: _ctx.draft.topic,
      label: _ctx.tr(`ReportDetail_${_ctx.draft.topic}`),
      wide: ""
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
        id: id,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => _ctx.draft.details[_ctx.draft.topic] = $event),
        type: "text",
        maxlength: "60",
        "data-start": _ctx.start === 'detail' ? '' : undefined,
        class: "browser-default fwcc-input"
      }, null, 8, ReportPanelvue_type_template_id_b2d00bea_hoisted_4), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.draft.details[_ctx.draft.topic]]])]),
      _: 1
    }, 8, ["label"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
      label: _ctx.tr(`ReportAsk_${_ctx.draft.topic}`),
      help: _ctx.messageHelp,
      error: _ctx.wrongLength,
      wide: ""
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("textarea", {
        id: id,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => _ctx.draft.message = $event),
        rows: "6",
        "data-start": _ctx.start === 'message' ? '' : undefined,
        class: "browser-default fwcc-input"
      }, null, 8, ReportPanelvue_type_template_id_b2d00bea_hoisted_5), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.draft.message]])]),
      _: 1
    }, 8, ["label", "help", "error"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FormRow, {
      label: _ctx.tr('ReportEmail'),
      help: _ctx.tr('ReportEmailHelp'),
      error: _ctx.tried && _ctx.isNoAddress ? _ctx.tr('ReportEmailWrong') : '',
      wide: ""
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(({
        id
      }) => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
        id: id,
        "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => _ctx.draft.email = $event),
        type: "email",
        maxlength: "190",
        autocomplete: "email",
        class: "browser-default fwcc-input"
      }, null, 8, ReportPanelvue_type_template_id_b2d00bea_hoisted_6), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.draft.email]])]),
      _: 1
    }, 8, ["label", "help", "error"]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("details", ReportPanelvue_type_template_id_b2d00bea_hoisted_7, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("summary", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ReportAlong')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dl", ReportPanelvue_type_template_id_b2d00bea_hoisted_8, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.along, ([name, value]) => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
        key: name
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dt", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(name), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(value), 1)]);
    }), 128))]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ReportNotAlong')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
      href: _ctx.feedback.privacyUrl,
      target: "_blank",
      rel: "noopener noreferrer"
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ReportPrivacy')), 9, ReportPanelvue_type_template_id_b2d00bea_hoisted_9)])])], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]),
    _: 1
  }, 8, ["open", "title", "close-label", "onUpdate:open"]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/ReportPanel.vue?vue&type=template&id=b2d00bea

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/ReportPanel.vue?vue&type=script&lang=ts






const TOPICS = ['text', 'region', 'service', 'fault', 'other'];
/** the same below a report */
const REPORT_TOPICS = ['numbers', 'fault', 'text', 'other'];
/** these name what they are about: a language, a country, a service */
const WITH_DETAIL = ['text', 'region', 'service'];
/** these have a hint what to write */
const WITH_HELP = ['region', 'service', 'numbers'];
/** the server's limits for the length of a message */
const LEAST = 10;
const MOST = 2000;
/** Matomo gives up on the store much earlier; this is for a Matomo that itself does not answer */
const ReportPanelvue_type_script_lang_ts_PATIENCE = 20000;
function inTime(answer) {
  return new Promise((resolve, reject) => {
    const late = window.setTimeout(() => reject(new Error()), ReportPanelvue_type_script_lang_ts_PATIENCE);
    answer.then(resolve, reject).then(() => window.clearTimeout(late));
  });
}
/** what goes along: names of products as they are, the others in the language of the page */
const ALONG = [['plugin_version', 'Feinwerk Consent Control'], ['pro_version', 'Feinwerk Consent Control Pro'], ['matomo_version', 'Matomo'], ['php_version', 'PHP'], ['browser', ''], ['language', '']];
/** where the form was opened, named as on the page */
const PLACES = {
  texts: 'UiTab_texts',
  regions: 'UiTab_regions',
  services: 'UiAddService',
  vote: 'ReportPlace_vote',
  support: 'Support'
};
function isReport(place) {
  return place.startsWith('report_');
}
/* harmony default export */ var ReportPanelvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    FormRow: FormRow,
    SidePanel: SidePanel
  },
  props: {
    idSite: {
      type: Number,
      required: true
    },
    /** belongs to the page, which keeps it while the form is closed */
    report: {
      type: Object,
      required: true
    },
    feedback: {
      type: Object,
      required: true
    },
    /** names of the languages by code */
    names: {
      type: Object,
      required: true
    },
    /** name of the report below which the form was opened, as on the page */
    placeName: {
      type: String,
      default: ''
    }
  },
  emits: ['sent', 'closed'],
  data() {
    const {
      topic,
      place,
      details
    } = this.report;
    const isEmpty = WITH_DETAIL.includes(topic) && !details[topic];
    const isGuess = place === 'support' || isReport(place);
    return {
      /** the first thing to fill in: the topic where the page can only guess it */
      start: isGuess && 'topic' || isEmpty && 'detail' || 'message',
      /** an address the server has refused */
      refused: '',
      topics: isReport(place) ? REPORT_TOPICS : TOPICS,
      shown: false,
      /** the button was pressed: from now on the fields say what is wrong */
      tried: false,
      busy: false,
      error: '',
      mayWriteElsewhere: false,
      copied: false,
      thanks: ''
    };
  },
  computed: {
    draft() {
      return this.report;
    },
    hasDetail() {
      return WITH_DETAIL.includes(this.report.topic);
    },
    detail() {
      const {
        topic,
        details
      } = this.report;
      return this.hasDetail ? (details[topic] || '').trim() : '';
    },
    messageHelp() {
      const {
        topic
      } = this.report;
      const hasHelp = WITH_HELP.includes(topic);
      return [hasHelp && tr(`ReportHelp_${topic}`), tr('ReportNoSecrets')].filter(Boolean).join(' ');
    },
    wrongLength() {
      const {
        length
      } = Array.from(this.report.message.trim());
      if (length > MOST) {
        return tr('Rule_length', MOST);
      }
      return this.tried && length < LEAST ? tr('ReportTooShort', LEAST) : '';
    },
    isNoAddress() {
      const address = this.report.email.trim();
      return address !== '' && (address === this.refused || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address));
    },
    along() {
      const names = {
        browser: 'ReportBrowser',
        language: 'ReportLanguage'
      };
      const rows = ALONG.filter(([key]) => this.feedback.along[key]).map(([key, name]) => {
        const value = String(this.feedback.along[key]);
        const language = key === 'language' && this.names[value];
        return [name || tr(names[key]), language ? `${language} (${value})` : value];
      });
      return rows.concat([[tr('ReportPlace'), this.placeName || tr(PLACES[this.report.place])]]);
    }
  },
  mounted() {
    // a moment later than the panel, which slides in then
    this.shown = true;
  },
  methods: {
    tr: tr,
    /** Not while it sends: whoever closed it would not hear whether the report has arrived. */
    close() {
      if (!this.busy) {
        this.shown = false;
        this.$emit('closed');
      }
    },
    async send() {
      if (this.busy) {
        return;
      }
      this.tried = true;
      if (this.wrongLength || this.isNoAddress) {
        this.lead();
        return;
      }
      this.busy = true;
      this.error = '';
      this.copied = false;
      const {
        topic,
        place
      } = this.report;
      const email = this.report.email.trim();
      try {
        const {
          sent,
          reason
        } = await inTime(api.report(this.idSite, {
          topic,
          message: this.report.message.trim(),
          email,
          place,
          detail: this.detail
        }));
        if (sent) {
          this.thanks = [tr('ReportThanks'), email && tr('ReportThanksEmail')].filter(Boolean).join(' ');
          this.$emit('sent');
          this.$nextTick(() => {
            var _this$$refs$done;
            return (_this$$refs$done = this.$refs.done) === null || _this$$refs$done === void 0 ? void 0 : _this$$refs$done.focus();
          });
        } else if (reason === 'email') {
          this.refused = email;
          this.lead();
        } else {
          this.error = tr(`ReportError_${reason}`);
          this.mayWriteElsewhere = reason !== 'wait';
        }
      } catch (e) {
        if (/^email:/.test(errorText(e))) {
          this.refused = email;
          this.lead();
        } else {
          this.error = isUnanswered(e) ? tr('ReportError_failed') : errorText(e);
          this.mayWriteElsewhere = true;
        }
      }
      this.busy = false;
    },
    /** to the first field with something wrong */
    lead() {
      this.$nextTick(() => {
        var _document$querySelect;
        return (_document$querySelect = document.querySelector('.fwcc-sidepanel [aria-invalid="true"]')) === null || _document$querySelect === void 0 ? void 0 : _document$querySelect.focus();
      });
    },
    /** Everything the report would have said, so that nobody types it again on the contact page. */
    async copy() {
      this.copied = await copyText([[tr(`ReportTopic_${this.report.topic}`), this.detail].filter(Boolean).join(': '), '', this.report.message.trim(), '', ...this.along.map(row => row.join(': '))].join('\n'));
      if (!this.copied) {
        this.error = tr('UiCopyFailed');
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/ReportPanel.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/ReportPanel.vue



ReportPanelvue_type_script_lang_ts.render = ReportPanelvue_type_template_id_b2d00bea_render

/* harmony default export */ var ReportPanel = (ReportPanelvue_type_script_lang_ts);
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/report.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
/** the server takes no more characters for what a report is about */
const DETAIL = 60;
/** The form is opened: what somebody has written before and not sent stays. */
function nextReport(kept, place, topic, detail = '') {
  const known = Array.from(detail).slice(0, DETAIL).join('');
  return {
    topic,
    place,
    details: Object.assign(Object.assign({}, kept ? kept.details : {}), known ? {
      [topic]: known
    } : {}),
    message: kept ? kept.message : '',
    email: kept ? kept.email : ''
  };
}
function hasText(report) {
  return !!report && report.message.trim() !== '';
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkConsentControl/vue/src/AdminPage.vue?vue&type=script&lang=ts













/* harmony default export */ var AdminPagevue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    BannerEditor: BannerEditor,
    ConfirmDialog: ConfirmDialog,
    ContentBlock: external_CoreHome_["ContentBlock"],
    CreatePanel: CreatePanel,
    FeedbackBar: FeedbackBar,
    PageLink: PageLink,
    ReportPanel: ReportPanel,
    SiteSelector: external_CoreHome_["SiteSelector"],
    StatusBadge: StatusBadge
  },
  props: {
    config: {
      type: Object,
      required: true
    }
  },
  provide() {
    return {
      fwccReport: this.config.feedback.enabled ? this.openReport : null
    };
  },
  data() {
    return {
      site: {
        id: this.config.idSite,
        name: this.config.siteName
      },
      banners: [],
      banner: null,
      tab: '',
      loading: true,
      error: '',
      /** the list could not be read */
      unread: false,
      /** containers of the Tag Manager that still hold the old state */
      failed: [],
      creating: false,
      dirty: false,
      asking: '',
      about: null,
      /** number of the newest request for a list; an older answer is dropped */
      asked: 0,
      /** what somebody writes to Feinwerk; it stays until it is sent */
      report: null,
      isSent: false,
      /** the form is open */
      isReporting: false,
      /** how often the form was opened */
      reports: 0
    };
  },
  computed: {
    /** the banner and tab the address names; the browser's way back changes it */
    place() {
      const hash = external_CoreHome_["MatomoUrl"].hashParsed.value;
      return {
        idSite: Number(hash.idSite) || this.config.idSite,
        idBanner: Number(hash.idBanner) || 0,
        tab: hash.tab || ''
      };
    },
    question() {
      if (!this.asking || !this.about) {
        return '';
      }
      return tr(this.asking === 'off' ? 'UiTakeOfflineQuestion' : 'UiDeleteQuestion', this.about.name);
    }
  },
  watch: {
    place() {
      this.follow();
    }
  },
  mounted() {
    window.addEventListener('beforeunload', this.warn);
    this.show();
  },
  beforeUnmount() {
    window.removeEventListener('beforeunload', this.warn);
  },
  methods: {
    codeNote: codeNote,
    besideRetry: besideRetry,
    tr: tr,
    changed(b) {
      return tr('UiChangedBy', dateTime(b.updatedAt, this.config.language), b.updatedBy);
    },
    warn(event) {
      // Matomo itself reloads the page when the session has ended
      const isWriting = this.isReporting && !this.isSent && hasText(this.report);
      if (this.banner && this.dirty || isWriting) {
        event.preventDefault();
        event.returnValue = '';
      }
    },
    /** The address names website, open banner and tab, so a reload comes back to them. */
    remember() {
      external_CoreHome_["MatomoUrl"].updateHash(Object.assign(Object.assign({
        idSite: String(this.site.id)
      }, this.banner ? {
        idBanner: String(this.banner.idBanner)
      } : {}), this.banner && this.tab ? {
        tab: this.tab
      } : {}));
    },
    /** The same in place of the address that led nowhere: a step back does not come to it again. */
    correct() {
      const params = Object.assign(Object.assign({}, external_CoreHome_["MatomoUrl"].hashParsed.value), {}, {
        idSite: String(this.site.id)
      });
      ['idBanner', 'tab'].forEach(name => {
        delete params[name];
      });
      window.location.replace(`#?${external_CoreHome_["MatomoUrl"].stringify(params)}`);
    },
    /** Goes where the address points after a step back or forward in the browser. */
    follow() {
      const {
        idSite,
        idBanner,
        tab
      } = this.place;
      if (window.location.hash.replace(/^[#/?]+/, '') !== external_CoreHome_["MatomoUrl"].hashQuery.value) {
        return; // the address has moved on already
      }
      const here = idSite === this.site.id && idBanner === (this.banner ? this.banner.idBanner : 0);
      if (here && tab === this.tab) {
        return;
      }
      const editor = this.$refs.editor;
      // a step back closes what lies over the page first, and a question would open behind it
      if (closeQuestion() || closeTopPanel() || editor && editor.closePreview()) {
        this.remember();
      } else if (here) {
        this.tab = this.banner ? tab : '';
      } else if (editor && this.dirty) {
        this.remember();
        editor.leave();
      } else {
        this.show();
      }
    },
    async show() {
      const {
        idSite,
        idBanner,
        tab
      } = this.place;
      if (idSite !== this.site.id) {
        this.site = {
          id: idSite,
          name: ''
        };
        api.siteName(idSite).then(name => {
          if (this.site.id === idSite) {
            this.site = {
              id: idSite,
              name
            };
          }
        }).catch(() => null); // the list says what is wrong with this website
      }
      if (idBanner) {
        await this.open(idBanner, tab);
        return;
      }
      this.banner = null;
      this.tab = '';
      this.dirty = false;
      this.asking = '';
      await this.load();
    },
    async load() {
      if (!this.site.id) {
        this.loading = false;
        return;
      }
      this.asked += 1;
      const {
        asked
      } = this;
      this.loading = true;
      this.error = '';
      this.unread = false;
      try {
        const banners = await api.banners(this.site.id);
        if (asked === this.asked) {
          this.banners = banners;
        }
      } catch (e) {
        if (asked === this.asked) {
          this.banners = [];
          this.error = errorText(e);
          this.unread = true;
        }
      }
      if (asked === this.asked) {
        this.loading = false;
      }
    },
    chooseSite(site) {
      if (site && Number(site.id) !== this.site.id) {
        this.site = {
          id: Number(site.id),
          name: plain(site.name)
        };
        this.remember();
        this.load();
      }
    },
    /** From the list. The link that had the focus goes with it, so the focus moves to the tab. */
    async choose(idBanner, tab) {
      await this.open(idBanner, tab);
      this.$nextTick(() => {
        const editor = this.$refs.editor;
        if (editor) {
          editor.lead(tab || TABS[0]);
        }
      });
    },
    async open(idBanner, tab) {
      this.asked += 1;
      const {
        asked
      } = this;
      this.error = '';
      try {
        const banner = await api.banner(this.site.id, idBanner);
        if (asked !== this.asked) {
          return;
        }
        this.tab = tab;
        this.dirty = false;
        this.banner = banner;
        this.remember();
      } catch (e) {
        if (asked === this.asked) {
          this.banner = null;
          await this.load();
          const isGone = !this.unread && !this.banners.some(b => b.idBanner === idBanner);
          this.error = isGone ? tr('UiBannerGone') : errorText(e);
          this.correct();
        }
      }
    },
    openReport(place, topic, detail = '') {
      this.report = nextReport(this.isSent ? null : this.report, place, topic, detail);
      this.isSent = false;
      this.isReporting = true;
      this.reports += 1;
    },
    fromRow(place) {
      this.openReport(place, place === 'vote' ? 'other' : 'fault');
    },
    /** The list shows what a click made whose answer got lost. */
    notCreated(isUnsure) {
      this.creating = false;
      if (isUnsure) {
        this.load();
      }
    },
    created(banner) {
      this.creating = false;
      this.tab = '';
      this.dirty = false;
      this.banner = banner;
      this.remember();
    },
    onTab(tab) {
      // without a tab in the address the editor shows its first one
      if (tab !== (this.tab || TABS[0])) {
        this.tab = tab;
        this.remember();
      }
    },
    close() {
      this.banner = null;
      this.tab = '';
      this.dirty = false;
      this.remember();
      this.load();
    },
    ask(what, banner) {
      this.about = banner;
      this.asking = what;
    },
    async confirmed() {
      const {
        asking,
        about
      } = this;
      this.asking = '';
      this.failed = [];
      if (!about || !asking) {
        return;
      }
      try {
        const done = await (asking === 'off' ? api.unpublish(about) : api.remove(about));
        this.failed = done.failedContainers || [];
        await this.load();
      } catch (e) {
        // the list as it is now: the banner may be offline or gone, only the answer got lost
        await this.load();
        const banner = this.banners.find(b => b.idBanner === about.idBanner);
        if (this.unread || (asking === 'off' ? !banner || banner.liveVersion : banner)) {
          this.error = errorText(e);
        }
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/AdminPage.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/AdminPage.vue



AdminPagevue_type_script_lang_ts.render = render

/* harmony default export */ var AdminPage = (AdminPagevue_type_script_lang_ts);
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/openReport.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */




/** what somebody writes stays with the page until it is sent */
const openReport_page = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["reactive"])({
  from: null,
  report: null,
  opened: 0,
  isOpen: false,
  isSent: false
});
let isMounted = false;
let openReport_form = null;
function panel() {
  return openReport_page.from && openReport_page.report ? Object(external_commonjs_vue_commonjs2_vue_root_Vue_["h"])(ReportPanel, {
    key: openReport_page.opened,
    ref: el => {
      openReport_form = el;
    },
    idSite: openReport_page.from.idSite,
    report: openReport_page.report,
    feedback: openReport_page.from,
    names: openReport_page.from.names,
    placeName: openReport_page.from.placeName,
    onSent: () => {
      openReport_page.isSent = true;
    },
    onClosed: () => {
      openReport_page.isOpen = false;
    }
  }) : null;
}
function mount() {
  Object(external_CoreHome_["createVueApp"])({
    render: panel
  }).mount(document.createElement('div'));
  window.addEventListener('beforeunload', event => {
    if (openReport_page.isOpen && !openReport_page.isSent && hasText(openReport_page.report)) {
      event.preventDefault();
      event.returnValue = '';
    }
  });
  // a step back in the browser changes the page behind the form
  window.addEventListener('hashchange', () => {
    if (openReport_page.isOpen && openReport_form) {
      openReport_form.close();
    }
  });
  isMounted = true;
}
function hasTexts() {
  const {
    piwik_translations: texts
  } = window;
  return !!texts && 'FeinwerkConsentControl_ReportTitle' in texts;
}
/**
 * Opens the form for a report on a page of another plugin.
 *
 * @return false: not possible here, so the caller leads to the contact page
 */
function openReport(from) {
  if (!hasTexts()) {
    return false;
  }
  const kept = openReport_page.isSent ? null : openReport_page.report;
  // the topic of the page is a guess, the one of a text that somebody has begun is not
  openReport_page.report = nextReport(kept, from.place, kept && hasText(kept) ? kept.topic : from.topic);
  openReport_page.from = from;
  openReport_page.isSent = false;
  openReport_page.isOpen = true;
  openReport_page.opened += 1;
  if (!isMounted) {
    mount();
  }
  return true;
}
// CONCATENATED MODULE: ./plugins/FeinwerkConsentControl/vue/src/index.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */


// CONCATENATED MODULE: ./node_modules/@vue/cli-service/lib/commands/build/entry-lib-no-default.js




/***/ })

/******/ });
});
//# sourceMappingURL=FeinwerkConsentControl.umd.js.map
<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  How the banner gets onto the website, and how scripts, iframes and tags wait for it.
-->
<template>
  <div class="fwcc-tab">
    <p
      v-if="error"
      class="fwcc-note is-error"
      role="alert"
    >{{ besideRetry(error) }}
      <button
        type="button"
        class="fwcc-link"
        @click="load"
      >{{ tr('UiTryAgain') }}</button>
    </p>
    <p
      v-else-if="!code"
      class="fwcc-note"
    >{{ tr('UiLoading') }}</p>
    <template v-else-if="!code.published">
      <p class="fwcc-note">{{ tr('UiEmbedNotPublished') }}</p>
      <PrivacyText
        :banner="banner"
        :language="config.defaultLanguage"
      />
    </template>
    <template v-else>
      <section v-if="tagManager">
        <h3>{{ tr('UiEmbedWay') }}</h3>
        <SegmentedSwitch
          v-model="way"
          :label="tr('UiEmbedWay')"
          :options="ways"
        />
      </section>
      <section v-if="way === 'tagManager'">
        <ol>
          <li>{{ tr('UiTagManager1') }}</li>
          <li>{{ tr('UiTagManager2') }}</li>
          <li>{{ tr('UiTagManager3') }}</li>
        </ol>
      </section>
      <section v-else>
        <h3>{{ tr('UiEmbedTitle') }}</h3>
        <p>{{ tr('UiEmbedInline') }}</p>
        <p
          v-if="code.sinceVersion > 1 && !told"
          class="fwcc-note"
        >{{ tr('UiEmbedSince', code.sinceVersion) }}</p>
        <CopyBlock
          :code="code.inline"
          :label="tr('UiEmbedTitle')"
        />
        <details class="fwcc-fold">
          <summary>{{ tr('UiEmbedScriptTitle') }}</summary>
          <p>{{ tr('UiEmbedScript') }}</p>
          <CopyBlock
            :code="code.script"
            :label="tr('UiEmbedScriptTitle')"
          />
        </details>
      </section>
      <WebsiteCheck
        :banner="banner"
        :config="config"
        :check="check"
        :templates="templates"
        :targets="waiting"
        @add="$emit('add', $event)"
        @go="$emit('go', $event)"
        @mark="showMarking"
      />
      <section>
        <h3
          ref="marking"
          tabindex="-1"
        >{{ tr('UiBlockTitle') }}</h3>
        <p>{{ tr(targets.length ? 'UiBlockIntro' : 'UiBlockNothing') }}
          <template v-if="config.matomo.mode !== 'off'">{{ tr('UiBlockMatomo') }}</template></p>
        <FormRow
          v-if="targets.length"
          v-slot="{ id }"
          :label="tr('UiBlockFor')"
        >
          <select
            :id="id"
            v-model="target"
            class="browser-default fwcc-input"
          >
            <optgroup :label="tr('UiServices')">
              <option
                v-for="service in targets"
                :key="service.id"
                :value="service.id"
              >{{ serviceName(service, language) }}</option>
            </optgroup>
            <optgroup :label="tr('UiCategories')">
              <option
                v-for="category in config.categories"
                :key="category.id"
                :value="category.id"
              >{{ categoryName(category, language) }}</option>
            </optgroup>
          </select>
        </FormRow>
        <template v-if="targets.length">
          <p>{{ tr('UiBlockScript') }}</p>
          <CopyBlock
            :code="scriptExample"
            :label="tr('UiBlockScript')"
          />
          <p>{{ tr('UiBlockIframe') }}</p>
          <CopyBlock
            :code="iframeExample"
            :label="tr('UiBlockIframe')"
          />
        </template>
      </section>
      <section>
        <h3>{{ tr('UiFooterTitle') }}</h3>
        <p>{{ tr('UiFooterText') }}</p>
        <CopyBlock
          :code="footerExample"
          :label="tr('UiFooterTitle')"
        />
      </section>
      <PrivacyText
        :banner="banner"
        :language="config.defaultLanguage"
      />
      <details class="fwcc-fold">
        <summary>{{ tr('UiAppsTitle') }}</summary>
        <p>{{ tr('UiAppsText') }}</p>
        <p>{{ tr('UiAppsServer') }}</p>
      </details>
      <details class="fwcc-fold">
        <summary>{{ tr('UiJsTitle') }}</summary>
        <p>{{ tr('UiJsText') }}</p>
        <CopyBlock
          :code="jsExample"
          :label="tr('UiJsTitle')"
        />
      </details>
      <p class="fwcc-note">{{ tr('UiLimits') }}</p>
    </template>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import CopyBlock from './CopyBlock.vue';
import FormRow from './FormRow.vue';
import PrivacyText from './PrivacyText.vue';
import SegmentedSwitch, { SegmentedOption } from './SegmentedSwitch.vue';
import WebsiteCheck from './WebsiteCheck.vue';
import { api } from './api';
import { categoryName, isMatomo, serviceName } from './model';
import { besideRetry, errorText, tr } from './text';
import { WebsiteCheck as RunningCheck } from './websiteCheck';
import {
  Banner, Config, EmbedCode, Service,
} from './types';

// in pieces: a closing tag in one piece ends the script block of a single-file component
const END = '</' + 'script>'; // eslint-disable-line no-useless-concat

export default defineComponent({
  components: {
    CopyBlock, FormRow, PrivacyText, SegmentedSwitch, WebsiteCheck,
  },
  props: {
    banner: { type: Object as PropType<Banner>, required: true },
    config: { type: Object as PropType<Config>, required: true },
    /** the page already says that the code has to be replaced */
    told: { type: Boolean, default: false },
    language: { type: String, required: true },
    tagManager: { type: Boolean, required: true },
    check: { type: Object as PropType<RunningCheck>, required: true },
    /** the templates a service can be made of */
    templates: { type: Array as PropType<string[]>, required: true },
  },
  emits: ['add', 'go'],
  data() {
    return {
      code: null as EmbedCode | null,
      error: '',
      way: 'code',
      target: '',
    };
  },
  computed: {
    /** what a visitor chooses; Matomo is held back by the code above, it must not wait twice */
    targets(): Service[] {
      const { categories, matomo, services } = this.config;
      const optional = categories.filter((c) => !c.required).map((c) => c.id);
      return services.filter((s) => optional.indexOf(s.category) >= 0
        && (matomo.mode === 'off' || (s.id !== matomo.service && !isMatomo(s))));
    },
    /** the same, and the categories */
    waiting(): string[] {
      const services = this.targets.map((s) => s.id);
      return services.length ? services.concat(this.config.categories.map((c) => c.id)) : [];
    },
    ways(): SegmentedOption[] {
      return [
        { value: 'code', label: tr('UiEmbedWay_code') },
        { value: 'tagManager', label: 'Matomo Tag Manager' },
      ];
    },
    scriptExample(): string {
      return `<script type="text/plain" data-fw-consent="${this.target}" `
        + `data-fw-src="https://example.org/script.js">${END}`;
    },
    iframeExample(): string {
      return `<iframe data-fw-consent="${this.target}" data-fw-src="https://example.org/video" `
        + 'width="560" height="315"></iframe>';
    },
    footerExample(): string {
      const text = this.config.texts[this.config.defaultLanguage].reopen;
      const field = document.createElement('i');
      field.textContent = text;
      return `<a href="#fw-consent">${field.innerHTML}</a>`;
    },
    jsExample(): string {
      return [
        'window.fwConsent = window.fwConsent || [];',
        `fwConsent.push(['whenGranted', '${this.target}', function () {`,
        '  // ...',
        '}]);',
        `fwConsent.push(['on', 'revoked', '${this.target}', function () {`,
        '  // ...',
        '}]);',
      ].join('\n');
    },
  },
  watch: {
    'banner.liveVersion': {
      immediate: true,
      handler() {
        this.load();
      },
    },
  },
  created() {
    const [first] = this.targets;
    const optional = this.config.categories.find((c) => !c.required);
    this.target = (first || optional || { id: '' }).id;
  },
  methods: {
    besideRetry,
    tr,
    categoryName,
    serviceName,
    /** The check of the website has found code that has to wait for this service or category. */
    showMarking(target: string) {
      this.target = target;
      const title = this.$refs.marking as HTMLElement;
      title.focus({ preventScroll: true });
      title.scrollIntoView({ block: 'start' });
    },
    async load() {
      this.error = '';
      try {
        this.code = await api.embedCode(this.banner);
      } catch (e) {
        this.error = errorText(e);
      }
    },
  },
});
</script>

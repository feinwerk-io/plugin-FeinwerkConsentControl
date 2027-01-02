<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  Opens the website for a check and lists what the script there has found.
-->
<template>
  <section
    ref="section"
    class="fwcc-website"
  >
    <h3>{{ tr('UiCheckTitle') }}</h3>
    <p>{{ tr('UiCheckText') }}</p>
    <p class="fwcc-note">{{ tr('UiCheckBefore') }}</p>
    <form
      novalidate
      @submit.prevent="isOn || start()"
    >
      <FormRow
        v-slot="{ id }"
        :label="tr('UiCheckAddress')"
        :help="tr('UiCheckAddressHelp')"
        :error="isWrong ? tr('UiCheckAddressWrong') : ''"
      >
        <div class="fwcc-website__start">
          <input
            :id="id"
            ref="field"
            v-model="address"
            type="text"
            inputmode="url"
            autocapitalize="off"
            spellcheck="false"
            class="browser-default fwcc-input"
            :list="`${id}-urls`"
            @input="isWrong = false"
          />
          <datalist :id="`${id}-urls`">
            <option
              v-for="url in urls"
              :key="url"
              :value="url"
            />
          </datalist>
          <button
            type="button"
            class="btn btn-outline"
            @click="isOn ? check.end() : start()"
          >{{ tr(action) }}</button>
        </div>
      </FormRow>
    </form>
    <p
      v-if="problem"
      class="fwcc-note is-error"
      role="alert"
    >{{ problem }}</p>
    <p
      class="fwcc-website__state"
      role="status"
    >{{ progress }}</p>
    <template v-if="state.phase !== 'idle'">
      <p
        v-if="state.expired"
        class="fwcc-note"
      >{{ tr('UiCheckExpired') }}</p>
      <p
        v-if="state.phase === 'done' && !state.pages.length"
        class="fwcc-note is-warn"
      >{{ tr('UiCheckNoPage') }}</p>
      <p
        v-else-if="state.phase === 'done' && !findings.length"
        class="fwcc-note is-ok"
      >{{ tr('UiCheckNothing') }}</p>
      <p v-else-if="state.phase === 'running' && state.pages.length && !findings.length">
        {{ tr('Check_nothing') }}
      </p>
      <ul
        v-if="findings.length"
        class="fwcc-findings"
      >
        <li
          v-for="finding in findings"
          :key="`${finding.kind} ${finding.id}`"
          :class="weightOf(finding)"
        >
          <strong>{{ wordsOf(finding) }}</strong>
          <p>{{ adviceOf(finding) }}</p>
          <p
            v-if="pagesOf(finding)"
            class="fwcc-muted"
          >{{ pagesOf(finding) }}</p>
          <div class="fwcc-findings__ways">
            <button
              v-if="canAdd(finding)"
              type="button"
              class="btn btn-outline"
              @click="add(finding, $event)"
            >{{ tr('UiCheckAdd') }}</button>
            <span
              v-else-if="isAdded(finding)"
              class="fwcc-findings__added"
            >{{ tr('UiCheckAdded') }}</span>
            <button
              v-if="indexOf(finding) >= 0"
              type="button"
              class="fwcc-link"
              @click="$emit('go', `services.${indexOf(finding)}`)"
            >{{ tr('UiCheckOpen') }}</button>
            <button
              v-if="targetOf(finding)"
              type="button"
              class="fwcc-link"
              @click="$emit('mark', targetOf(finding))"
            >{{ tr('UiCheckHow') }}</button>
            <a
              v-if="bannerOf(finding)"
              class="fwcc-link"
              :href="addressOf(bannerOf(finding))"
            >{{ tr('UiCheckOpenBanner') }}</a>
          </div>
        </li>
      </ul>
      <details
        v-if="hosts.length || names.length"
        class="fwcc-fold"
      >
        <summary>{{ tr('Check_unjudged') }}</summary>
        <p v-if="hosts.length">{{ tr('Check_hosts') }} {{ hosts.join(', ') }}</p>
        <p v-if="names.length">{{ tr('Check_names') }} {{ names.join(', ') }}</p>
      </details>
      <p v-if="state.pages.length">
        <button
          type="button"
          class="btn btn-outline"
          @click="copy"
        >{{ tr(copied ? 'UiCopied' : 'UiCheckCopy') }}</button>
      </p>
      <p
        v-if="copyFailed"
        class="fwcc-note is-error"
        role="alert"
      >{{ tr('UiCopyFailed') }}</p>
      <p class="fwcc-muted">{{ tr('UiCheckLimits') }}</p>
    </template>
    <span
      class="fwcc-sr"
      role="status"
    >{{ said }}</span>
  </section>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import FormRow from './FormRow.vue';
import { api } from './api';
import { copyText } from './clipboard';
import { errorText, tr } from './text';
import {
  CheckState, countOf, FindingWithPages, findingsOf, listOf, typedAddress, WebsiteCheck,
} from './websiteCheck';
import { Banner, BannerSummary, Config } from './types';

const MAX_PAGES = 3;
const GOOGLE = /(^|\.)(googletagmanager|google-analytics|googleadservices|doubleclick)\./;
/** in the words of the check on the website */
const WEIGHTS: Record<string, string> = { missing: 'is-bad', early: 'is-bad', blocked: 'is-quiet' };

export default defineComponent({
  components: { FormRow },
  props: {
    banner: { type: Object as PropType<Banner>, required: true },
    config: { type: Object as PropType<Config>, required: true },
    /** goes on while somebody looks at another tab of the editor */
    check: { type: Object as PropType<WebsiteCheck>, required: true },
    /** the templates a service can be made of */
    templates: { type: Array as PropType<string[]>, required: true },
    /** what the code of a website can wait for */
    targets: { type: Array as PropType<string[]>, required: true },
  },
  emits: ['add', 'go', 'mark'],
  data() {
    return {
      urls: [] as string[],
      address: this.check.state.address,
      isWrong: false,
      error: '',
      /** of this website, once another one than this has been found there; null: not read */
      banners: null as BannerSummary[] | null,
      copied: false,
      copyFailed: false,
      said: '',
    };
  },
  computed: {
    state(): CheckState {
      return this.check.state;
    },
    isOn(): boolean {
      return this.state.phase === 'waiting' || this.state.phase === 'running';
    },
    action(): string {
      if (this.isOn) {
        return 'Check_end';
      }
      return this.state.phase === 'idle' ? 'UiCheckStart' : 'UiCheckAgain';
    },
    problem(): string {
      return this.state.blocked ? tr('UiCheckPopup') : this.error;
    },
    progress(): string {
      const { pages, phase } = this.state;
      if (phase === 'idle') {
        return '';
      }
      // the first page may load anew before it is checked
      return this.isOn && !pages.length ? tr('UiCheckWaiting')
        : tr(phase === 'running' ? 'UiCheckRunning' : 'UiCheckDone', countOf(pages), this.findings.length);
    },
    findings(): FindingWithPages[] {
      return findingsOf(this.state.pages);
    },
    hasOther(): boolean {
      return this.findings.some((f) => f.kind === 'other');
    },
    hosts(): string[] {
      return listOf(this.state.pages, 'hosts');
    },
    names(): string[] {
      return listOf(this.state.pages, 'names');
    },
  },
  watch: {
    hasOther: {
      immediate: true,
      async handler(isThere: boolean) {
        if (isThere && !this.banners) {
          try {
            this.banners = await api.banners(this.banner.idSite);
          } catch (e) {
            // then the finding names only its ID
          }
        }
      },
    },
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
    tr,
    prepare() {
      return api.websiteCheck(this.banner);
    },
    async start() {
      const address = typedAddress(this.address);
      this.isWrong = !address;
      this.error = '';
      if (!address) {
        (this.$refs.field as HTMLInputElement).focus();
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
    wordsOf(finding: FindingWithPages): string {
      const { kind, name, details } = finding;
      const banner = this.bannerOf(finding);
      return tr(`Check_${kind}`, banner ? banner.name : name, details.join(', '));
    },
    weightOf({ kind }: FindingWithPages): string {
      return WEIGHTS[kind] || '';
    },
    /** The service in the draft that a finding is about: with this ID, or of this template. */
    indexOf({ id, kind }: FindingWithPages): number {
      if (!id || ['early', 'policy', 'mark', 'unlisted'].indexOf(kind) < 0) {
        return -1;
      }
      return this.config.services.findIndex((s) => (kind === 'unlisted'
        ? s.template.split(':')[0] === id : s.id === id));
    },
    canAdd(finding: FindingWithPages): boolean {
      return finding.kind === 'unlisted' && this.indexOf(finding) < 0
        && this.templates.indexOf(finding.id) >= 0;
    },
    isAdded(finding: FindingWithPages): boolean {
      return finding.kind === 'unlisted' && this.indexOf(finding) >= 0;
    },
    add(finding: FindingWithPages, event: Event) {
      const entry = (event.currentTarget as HTMLElement).closest('li');
      this.$emit('add', finding.id);
      // the button is gone then
      this.$nextTick(() => {
        if (entry && this.isAdded(finding)) {
          this.said = tr('UiCheckAdded');
          (entry.querySelector('.fwcc-link') as HTMLElement).focus();
        }
      });
    },
    /** another banner of this website that stands on it instead */
    bannerOf({ id, kind }: FindingWithPages): BannerSummary | null {
      return (kind === 'other' && (this.banners || []).find((b) => b.publicId === id)) || null;
    },
    addressOf(banner: BannerSummary | null): string {
      return banner ? `#?idSite=${banner.idSite}&idBanner=${banner.idBanner}&tab=embed` : '';
    },
    fixOf(finding: FindingWithPages): string {
      const { kind } = finding;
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
    adviceOf(finding: FindingWithPages): string {
      const advice = tr(`UiCheckFix_${this.fixOf(finding)}`);
      return finding.kind === 'early' && this.config.google.enabled
        && finding.details.some((detail) => GOOGLE.test(detail.split('/')[0]))
        ? `${advice} ${tr('UiCheckFix_knowingly')}` : advice;
    },
    /** What the code has to name so that it waits; empty where marking it is not the answer. */
    targetOf(finding: FindingWithPages): string {
      const service = this.config.services[this.indexOf(finding)];
      const target = service ? service.id : finding.id;
      return ['early', 'mark', 'added'].indexOf(this.fixOf(finding)) >= 0
        && this.targets.indexOf(target) >= 0 ? target : '';
    },
    /** empty where the finding itself names the page */
    pagesOf({ kind, pages }: FindingWithPages): string {
      if (kind === 'missing' || kind === 'blocked') {
        return '';
      }
      const more = pages.length - MAX_PAGES;
      const shown = pages.slice(0, MAX_PAGES).join(', ');
      return tr('UiCheckOn', more > 0 ? `${shown} ${tr('UiCheckMorePages', more)}` : shown);
    },
    /** For those who look after the website. */
    async copy() {
      const lines = [`${tr('UiCheckTitle')}: ${this.state.address}`, this.progress];
      this.findings.forEach((f) => {
        const pages = this.pagesOf(f) && tr('UiCheckOn', f.pages.join(', '));
        lines.push('', `* ${this.wordsOf(f)}`, this.adviceOf(f), ...(pages ? [pages] : []));
      });
      if (!this.findings.length) {
        lines.push('', tr(this.isOn ? 'Check_nothing' : 'UiCheckNothing'));
      }
      [['Check_hosts', this.hosts], ['Check_names', this.names]].forEach(([label, list]) => {
        if (list.length) {
          lines.push('', `${tr(label as string)} ${(list as string[]).join(', ')}`);
        }
      });
      this.copied = await copyText(lines.concat('', tr('UiCheckLimits')).join('\n'));
      this.copyFailed = !this.copied;
      this.said = this.copied ? tr('UiCopied') : '';
      window.setTimeout(() => { this.copied = false; }, 2500);
    },
  },
});
</script>

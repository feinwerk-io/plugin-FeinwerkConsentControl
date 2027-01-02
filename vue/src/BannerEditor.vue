<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  One banner: its tabs, the live preview beside them, saving and publishing. Every change is checked
  by the server a moment later; the answer fills the preview and says what is still open.
-->
<template>
  <div class="card fwcc-editor">
    <div class="card-content">
      <header class="fwcc-editor__head">
        <button
          type="button"
          class="fwcc-link fwcc-back"
          @click="leave"
        >{{ tr('UiAllBanners') }}</button>
        <div class="fwcc-editor__title">
          <label
            class="fwcc-sr"
            for="fwcc-name"
          >{{ tr('UiBannerName') }}</label>
          <input
            id="fwcc-name"
            v-model="name"
            type="text"
            maxlength="100"
            class="browser-default fwcc-input"
          />
          <StatusBadge :banner="banner" />
        </div>
        <div class="fwcc-buttons">
          <span
            class="fwcc-muted"
            role="status"
          >{{ state }}</span>
          <button
            type="button"
            class="btn btn-outline"
            :disabled="!dirty || busy || preparing"
            @click="save"
          >{{ tr('UiSaveDraft') }}</button>
          <button
            type="button"
            class="btn"
            :class="nothingNew ? 'btn-outline' : 'fwci-primary'"
            :disabled="busy || preparing"
            @click="preparePublish"
          >{{ tr('UiPublishDots') }}</button>
        </div>
      </header>
      <p
        v-if="error || checkError"
        class="fwcc-note is-error"
        role="alert"
      >{{ error || besideRetry(checkError) }}
        <button
          v-if="conflict"
          type="button"
          class="fwcc-link"
          @click="reload"
        >{{ tr('UiReloadDraft') }}</button>
        <button
          v-else-if="!error"
          type="button"
          class="fwcc-link"
          @click="check"
        >{{ tr('UiTryAgain') }}</button>
      </p>
      <p
        v-if="published"
        class="fwcc-note"
        :class="codeChanged ? 'is-warn' : 'is-ok'"
        role="status"
      >{{ tr(codeChanged ? 'UiPublishedReplace' : 'UiPublishedNow', banner.liveVersion) }}
        <button
          v-if="tab !== 'embed'"
          type="button"
          class="fwcc-link"
          @click="tab = 'embed'"
        >{{ tr('UiPublishedNext') }}</button>
      </p>
      <p
        v-else-if="codeNote"
        class="fwcc-note is-warn"
      >{{ codeNote }}
        <button
          v-if="tab !== 'embed'"
          type="button"
          class="fwcc-link"
          @click="tab = 'embed'"
        >{{ tr('UiPublishedNext') }}</button>
      </p>
      <p
        v-if="mapped"
        class="fwcc-note"
        role="status"
      >{{ mapped }}
        <button
          type="button"
          class="fwcc-link"
          @click="tab = 'settings'"
        >{{ tr('UiTab_settings') }}</button>
      </p>
      <p
        v-if="published && failed.length"
        class="fwcc-note is-warn"
        role="alert"
      >{{ tr('UiContainersFailed', failed.join(', ')) }}</p>
      <div
        class="fwcc-tabs"
        role="tablist"
        :aria-label="tr('UiTabs')"
        @keydown="onTabKey"
      >
        <button
          v-for="t in tabs"
          :id="`fwcc-tab-${t}`"
          :key="t"
          type="button"
          role="tab"
          :aria-selected="tab === t ? 'true' : 'false'"
          :aria-controls="'fwcc-tabpanel'"
          :tabindex="tab === t ? 0 : -1"
          @click="tab = t"
        >{{ tr(`UiTab_${t}`) }}</button>
      </div>
      <div
        class="fwcc-editor__body"
        :class="{ 'has-preview': withPreview }"
      >
        <div
          id="fwcc-tabpanel"
          class="fwcc-editor__main"
          role="tabpanel"
          :aria-labelledby="`fwcc-tab-${tab}`"
        >
          <IssueList
            v-if="withPreview && checked"
            :issues="listed"
            @go="go"
          />
          <ServicesTab
            v-if="tab === 'services'"
            :config="config"
            :language="language"
            :issues="listed"
            @service="openService"
            @category="openCategory"
            @add="adding = true"
            @remove="askRemove"
          />
          <TextsTab
            v-else-if="tab === 'texts'"
            :config="config"
            :language="language"
            :languages="languages"
            :names="app.languages"
            :issues="issues"
            @language="language = $event"
            @languages="manageLanguages"
            @look="look = $event"
            @reset="confirming = 'reset'"
          />
          <DesignTab
            v-else-if="tab === 'design'"
            :config="config"
          />
          <RegionsTab
            v-else-if="tab === 'regions'"
            :config="config"
            :language="language"
            :ui-language="app.language"
            :id-site="banner.idSite"
            :pages="app.pages"
            :parted="parted"
            @fill="fill"
            @parted="parted = $event"
          />
          <SettingsTab
            v-else-if="tab === 'settings'"
            :config="config"
            :language="language"
            :may-edit-code="banner.mayEditCode"
            :may-remove-code="banner.mayRemoveCode"
            :code-delivered="banner.codeDelivered"
            :parted="parted"
            @regions="lead('regions')"
            @matomo="go('matomo.mode')"
            @parted="parted = $event"
          />
          <EmbedTab
            v-else-if="tab === 'embed'"
            :banner="banner"
            :config="config"
            :told="published ? codeChanged : !!codeNote"
            :language="language"
            :tag-manager="app.tagManager"
            :check="websiteCheck"
            :templates="templates.map((t) => t.id)"
            @add="addTemplate"
            @go="go"
          />
          <HistoryTab
            v-else
            :banner="banner"
            :config="config"
            :proof-mode="config.proof.mode"
            :ui-language="app.language"
            @restore="askRestore"
          />
        </div>
        <PreviewPane
          v-if="withPreview"
          class="fwcc-editor__preview"
          :url="app.previewUrl"
          :config="preview"
          :color-mode="config.design.colorMode"
          :language="language"
          :ui-language="app.language"
          :open="previewOpen"
          :look="tab === 'texts' ? look : null"
          @close="closePreview"
        />
      </div>
      <div
        v-if="withPreview"
        class="fwcc-previewbar"
      >
        <button
          ref="previewButton"
          type="button"
          class="btn btn-outline"
          @click="previewOpen = true"
        >{{ tr('UiShowPreview') }}</button>
      </div>
    </div>

    <AddServicePanel
      :open="adding"
      :templates="templates"
      :categories="categories"
      :used="config.services.map((s) => s.id)"
      :language="language"
      @close="adding = false"
      @pick="pick"
    />
    <ServicePanel
      :config="config"
      :categories="categories"
      :ui-language="app.language"
      :service="service"
      :index="serviceIndex"
      :fixed="isSaved(serviceIndex, service)"
      :language="language"
      :languages="languages"
      :names="app.languages"
      :may-edit-code="banner.mayEditCode"
      :may-remove-code="banner.mayRemoveCode"
      :code-delivered="banner.codeDelivered"
      @changed="panelChanged = $event"
      @close="service = null"
      @apply="applyService"
    />
    <CategoryPanel
      :config="config"
      :category="category"
      :index="categoryIndex"
      :fixed="isSaved(categoryIndex, category)"
      :languages="languages"
      :names="app.languages"
      :may-edit-code="banner.mayEditCode"
      :may-remove-code="banner.mayRemoveCode"
      :code-delivered="banner.codeDelivered"
      @changed="panelChanged = $event"
      @close="category = null"
      @apply="applyCategory"
      @remove="dropCategory"
    />
    <LanguagesPanel
      :open="languagesOpen"
      :config="config"
      :languages="languages"
      :names="app.languages"
      :busy="busy"
      :error="error"
      @close="languagesOpen = false"
      @add="includeLanguage"
      @remove="excludeLanguage"
      @standard="config.defaultLanguage = $event"
    />
    <PublishPanel
      :open="publishOpen"
      :banner="banner"
      :issues="listed"
      :changes="changes"
      :recommended="recommended"
      :replace-code="replaceCode"
      :busy="busy"
      :error="publishError"
      @close="publishOpen = false"
      @publish="publish"
      @go="go"
    />
    <ConfirmDialog
      :question="question.title"
      :text="question.text"
      :yes="question.yes"
      @yes="confirmed"
      @close="confirming = ''"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent, markRaw, PropType } from 'vue';
import AddServicePanel from './AddServicePanel.vue';
import CategoryPanel from './CategoryPanel.vue';
import ConfirmDialog from './ConfirmDialog.vue';
import DesignTab from './DesignTab.vue';
import EmbedTab from './EmbedTab.vue';
import HistoryTab from './HistoryTab.vue';
import IssueList from './IssueList.vue';
import LanguagesPanel from './LanguagesPanel.vue';
import PreviewPane from './PreviewPane.vue';
import PublishPanel from './PublishPanel.vue';
import RegionsTab from './RegionsTab.vue';
import ServicePanel from './ServicePanel.vue';
import ServicesTab from './ServicesTab.vue';
import SettingsTab from './SettingsTab.vue';
import StatusBadge from './StatusBadge.vue';
import TextsTab from './TextsTab.vue';
import { api } from './api';
import {
  addCategory, addLanguage, addService, categoriesOf, categoryName, clone, covers, emptyCategory,
  emptyService, fillTexts, fitLanguages, isCovered, languageFor, languagesOf, moveReferences,
  placeOf, removeCategory, removeLanguage, removeService, serviceName,
} from './model';
import {
  besideRetry, codeNote, errorIssue, errorLine, errorText, hintIssue, isUnanswered, summary, tr,
} from './text';
import {
  AppConfig, Banner, Category, Change, Check, Config, Issue, Look, Parted, Service, TextTemplate,
} from './types';
import { WebsiteCheck } from './websiteCheck';

/** what a hint can lead to: a field, or a note that stands for a whole tab */
const FIELDS = '.fwcc-row[data-path], .fwcc-place[data-path]';
export const TABS = ['services', 'texts', 'design', 'regions', 'settings', 'embed', 'history'];
/** quiet time after the last change before the server checks the draft (ms) */
const PAUSE = 500;

export default defineComponent({
  components: {
    AddServicePanel,
    CategoryPanel,
    ConfirmDialog,
    DesignTab,
    EmbedTab,
    HistoryTab,
    IssueList,
    LanguagesPanel,
    PreviewPane,
    PublishPanel,
    RegionsTab,
    ServicePanel,
    ServicesTab,
    SettingsTab,
    StatusBadge,
    TextsTab,
  },
  provide() {
    return { fwccIssues: () => (this as unknown as { fieldIssues: Issue[] }).fieldIssues };
  },
  props: {
    app: { type: Object as PropType<AppConfig>, required: true },
    initial: { type: Object as PropType<Banner>, required: true },
    initialTab: { type: String, default: '' },
  },
  emits: ['close', 'tab', 'dirty'],
  data() {
    return {
      tabs: TABS,
      tab: TABS.indexOf(this.initialTab) >= 0 ? this.initialTab : TABS[0],
      banner: this.initial,
      config: clone(this.initial.config) as Config,
      name: this.initial.name,
      /** the last saved state, to tell whether something changed */
      saved: JSON.stringify([this.initial.name, this.initial.config]),
      language: languageFor(this.initial.config, this.app.language),
      templates: [] as Service[],
      /** the categories the templates know, whether the banner has them or not */
      presets: [] as Category[],
      /** the languages the templates were loaded for */
      templatesFor: '',
      templatesError: '',
      /** every hint, for the fields; and the same for lists, languages put together */
      issues: [] as Issue[],
      listed: [] as Issue[],
      changes: [] as Change[],
      recommended: false,
      replaceCode: false,
      preview: null as Record<string, unknown> | null,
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
      failed: [] as string[],
      /** the list of services to add is open */
      adding: false,
      /** what left the banner with "always without cookies", until the banner is read again */
      parted: null as Parted | null,
      /** which signals of Google follow a category that was added */
      mapped: '',
      /** narrow windows only: the preview covers the form */
      previewOpen: false,
      /** what the preview shows for the text somebody writes */
      look: null as Look | null,
      service: null as Service | null,
      serviceIndex: -1,
      category: null as Category | null,
      categoryIndex: -1,
      /** something was entered in the open panel and not applied yet */
      panelChanged: false,
      languagesOpen: false,
      publishOpen: false,
      publishError: '',
      /** goes on while another tab of the editor is open */
      websiteCheck: markRaw(new WebsiteCheck()),
      /** what the dialog asks: leave, reset, remove:<index>, restore:<version> */
      confirming: '',
    };
  },
  computed: {
    /** what the fields say; the list above the tabs waits for the server's next answer */
    fieldIssues(): Issue[] {
      return this.issues.filter((i) => i.level !== 'warn' || !isCovered(this.config, i.path));
    },
    invalid(): boolean {
      return this.issues.some((i) => i.level === 'error');
    },
    current(): string {
      return JSON.stringify([this.name, this.config]);
    },
    dirty(): boolean {
      return this.current !== this.saved || !!this.unheardDraft;
    },
    unsaved(): boolean {
      return this.dirty || this.panelChanged;
    },
    /** what visitors see is this draft */
    nothingNew(): boolean {
      return this.banner.liveVersion > 0 && !this.dirty && !this.banner.hasChanges;
    },
    /** the code on the website is from an older version and does not fit this one */
    codeChanged(): boolean {
      return this.banner.liveVersion > 1 && this.banner.codeVersion === this.banner.liveVersion;
    },
    /** live, but the code on the website seems to be missing or old */
    codeNote(): string {
      return codeNote(this.banner, this.app.language);
    },
    /** where a service can go: the categories of the banner, then the known ones it lacks */
    categories(): Category[] {
      const own = this.config.categories;
      return own.concat(this.presets.filter((p) => !own.some((c) => c.id === p.id)));
    },
    savedIds(): string[] {
      const config = JSON.parse(this.saved)[1] as Config;
      return [...config.services, ...config.categories].map((entry) => entry.id);
    },
    languages(): string[] {
      return languagesOf(this.config);
    },
    languageSet(): string {
      return this.languages.slice().sort().join(',');
    },
    withPreview(): boolean {
      return ['services', 'texts', 'design', 'regions', 'settings'].indexOf(this.tab) >= 0;
    },
    state(): string {
      if (this.busy || this.preparing) {
        return tr('UiSaving');
      }
      return tr(this.dirty ? 'UiUnsaved' : 'UiSaved');
    },
    question(): { title: string; text: string; yes: string } {
      const [kind, value] = this.confirming.split(':');
      if (kind === 'leave') {
        return { title: tr('UiLeaveQuestion'), text: tr('UiLeaveText'), yes: tr('UiLeaveYes') };
      }
      if (kind === 'reset') {
        const names = this.app.languages;
        return {
          title: tr('UiResetQuestion', names[this.language] || this.language),
          text: tr('UiResetText'),
          yes: tr('UiResetYes'),
        };
      }
      if (kind === 'remove') {
        const service = this.config.services[Number(value)];
        const { mode, service: id } = this.config.matomo;
        const isMeasured = !!service && mode !== 'off' && id === service.id;
        const ofMatomo = mode === 'cookieless' ? 'UiRemoveMatomoStays' : 'UiRemoveMatomoText';
        return {
          title: tr('UiRemoveQuestion', service ? serviceName(service, this.language) : ''),
          text: tr(isMeasured ? ofMatomo : 'UiRemoveText'),
          yes: tr('UiRemove'),
        };
      }
      if (kind === 'restore') {
        return {
          title: tr('UiRestoreQuestion', value), text: tr('UiRestoreText'), yes: tr('UiRestore'),
        };
      }
      return { title: '', text: '', yes: '' };
    },
  },
  watch: {
    current() {
      this.published = false;
      window.clearTimeout(this.timer);
      this.timer = window.setTimeout(() => { this.check(); }, PAUSE);
    },
    unsaved(unsaved: boolean) {
      this.$emit('dirty', unsaved);
    },
    languageSet() {
      this.loadTemplates();
    },
    /** the address asks for another tab: the way back in the browser */
    initialTab(tab: string) {
      this.tab = TABS.indexOf(tab) >= 0 ? tab : TABS[0];
    },
    tab(tab: string) {
      this.$emit('tab', tab);
      this.previewOpen = false;
      this.mapped = '';
      this.showTab();
    },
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
    besideRetry,
    tr,
    /** The templates hold the texts of the languages they were loaded for. */
    async loadTemplates() {
      const wanted = this.languageSet;
      if (wanted === this.templatesFor) {
        return;
      }
      try {
        const { services, texts } = await this.readTemplates(wanted.split(','));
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
    async readTemplates(
      languages: string[],
    ): Promise<{ services: Service[]; texts: Record<string, TextTemplate> }> {
      const { idSite } = this.banner;
      const [services, texts] = await Promise.all([
        api.serviceTemplates(idSite, languages),
        api.textTemplates(idSite, languages),
      ]);
      return { services, texts };
    },
    /** The banner says something new with an exception: older banners have no text for it yet. */
    async fill(names: string[]) {
      const isMissing = (l: string) => names.some((n) => !(this.config.texts[l][n] || '').trim());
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
    closePreview(): boolean {
      if (!this.previewOpen) {
        return false;
      }
      this.previewOpen = false;
      (this.$refs.previewButton as HTMLElement).focus();
      return true;
    },
    /** Only the answer to the newest question counts; an older one is 'late'. */
    async check(): Promise<'done' | 'late' | 'failed'> {
      this.checkNumber += 1;
      const asked = this.checkNumber;
      try {
        const answer: Check = await api.check(this.banner, this.config);
        if (asked !== this.checkNumber) {
          return 'late';
        }
        const hints = answer.hints.map(hintIssue);
        this.issues = answer.errors.map((e) => errorIssue(e, this.config)).concat(hints);
        this.listed = answer.errors.map((e) => errorLine(e, this.config))
          .concat(summary(answer.hints));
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
    take(banner: Banner) {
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
    async attempt(work: () => Promise<void>): Promise<boolean> {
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
    moveOn(banner: Banner, sent: string) {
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
      const { idSite, idBanner, draftRevision } = this.banner;
      const now = await api.banner(idSite, idBanner);
      if (this.unheardDraft && now.draftRevision !== draftRevision) {
        // the same once more: the server knows its content and tells whether it was this one
        const [name, config] = JSON.parse(this.unheardDraft) as [string, Config];
        try {
          this.banner = await api.save(this.banner, config, name);
          this.saved = this.unheardDraft;
        } catch (e) {
          if (isUnanswered(e) || errorText(e) === tr('ErrorConflict')) {
            throw e;
          }
          // refused, so it was somebody else: the next change is told so
        }
      } else if (this.unheardPublish && now.draftRevision === draftRevision + 1
        && now.lastVersion === this.banner.lastVersion + 1) {
        this.banner = now; // publishing raises both by one, nothing else does
      }
      this.unheardDraft = '';
      this.unheardPublish = '';
    },
    async save(): Promise<boolean> {
      const sent = this.current;
      return this.attempt(async () => {
        await this.catchUp();
        let { banner } = this;
        try {
          if (this.saved !== sent) {
            const [name, config] = JSON.parse(sent) as [string, Config];
            banner = await api.save(banner, config, name);
          }
        } catch (e) {
          if (isUnanswered(e)) {
            this.unheardDraft = sent;
            throw e; // a check would not be answered either
          }
          // the list names the fields, in the language of the user
          if (errorText(e) !== tr('ErrorConflict') && await this.check() === 'done' && this.invalid) {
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
    async settle(): Promise<boolean> {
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
    async publish(choice: { askAgain: boolean; note: string }) {
      const sent = this.saved;
      const wish = JSON.stringify(choice);
      const isRepeated = this.unheardPublish === wish;
      const { lastVersion } = this.banner;
      const done = await this.attempt(async () => {
        await this.catchUp();
        let { banner } = this;
        // the click before this one may have done it, just as it is wanted now
        if (!isRepeated || banner.lastVersion === lastVersion
          || banner.liveVersion !== banner.lastVersion) {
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
    isSaved(index: number, entry: Service | Category | null): boolean {
      return index >= 0 && !!entry && this.savedIds.indexOf(entry.id) >= 0;
    },
    /** A hint can be older than the list: what it is about may be gone. */
    openService(index: number) {
      if (this.config.services[index]) {
        this.serviceIndex = index;
        this.service = this.config.services[index];
      }
    },
    openCategory(index: number) {
      const category = index < 0 ? emptyCategory(this.languages) : this.config.categories[index];
      if (category) {
        this.categoryIndex = index;
        this.category = category;
      }
    },
    async pick(template: Service | null) {
      this.adding = false;
      if (template) {
        // a template is complete: it is there at once, one click opens it
        this.include(fitLanguages(clone(template), this.languages));
        return;
      }
      // an own service waits for the consent unless somebody decides otherwise: it never starts in
      // a category that is always on, not even while the templates with the others are on the way
      const optional = () => this.categories.filter((c) => !c.required);
      if (!optional().length) {
        await this.loadTemplates();
        if (this.service || this.category || this.languagesOpen || this.publishOpen
          || this.confirming) {
          return; // something else was opened meanwhile
        }
      }
      const category = optional().find((c) => c.id === 'marketing') || optional()[0];
      if (category) {
        this.serviceIndex = -1;
        this.service = emptyService(category.id, this.languages);
      }
    },
    /** The check of the website has found a service that is not in the banner. */
    addTemplate(id: string) {
      const template = this.templates.find((t) => t.id === id);
      if (template && !this.config.services.some((s) => s.id === id)) {
        this.pick(template);
      }
    },
    /** Adds a service, and its category when the banner does not have it yet. */
    include(service: Service) {
      this.needCategory(service.category);
      addService(this.config, service);
    },
    needCategory(id: string) {
      const preset = this.presets.find((p) => p.id === id);
      if (preset && !this.config.categories.some((c) => c.id === id)) {
        // the presets may still be those of the languages before
        this.newCategory(fitLanguages(clone(preset), this.languages));
      }
    },
    newCategory(category: Category) {
      const types = addCategory(this.config, category, this.presets.map((p) => p.id));
      this.mapped = types.length && this.config.google.enabled
        ? tr('UiGoogleMapped', types.join(', '), categoryName(category, this.language)) : '';
    },
    applyService(service: Service) {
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
    applyCategory(category: Category) {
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
    dropCategory(id: string) {
      if (removeCategory(this.config, id)) {
        this.category = null;
      }
    },
    askRemove(index: number) {
      this.confirming = `remove:${index}`;
    },
    askRestore(version: number) {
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
      const { language } = this;
      return this.attempt(async () => {
        const templates = await api.textTemplates(this.banner.idSite, [language]);
        const { privacyUrl, imprintUrl } = this.config.texts[language];
        this.config.texts[language] = { ...templates[language].texts, privacyUrl, imprintUrl };
        this.config.introCovers[language] = [];
      });
    },
    manageLanguages() {
      this.error = '';
      this.languagesOpen = true;
    },
    includeLanguage(language: string) {
      return this.attempt(async () => {
        const wanted = this.languages.concat(language);
        const { services, texts } = await this.readTemplates(wanted);
        addLanguage(this.config, language, texts[language], services);
        this.templates = services;
        this.presets = categoriesOf(texts);
        this.templatesFor = wanted.sort().join(',');
        this.language = language;
      });
    },
    excludeLanguage(language: string) {
      removeLanguage(this.config, language);
      if (this.language === language) {
        this.language = this.config.defaultLanguage;
      }
    },
    /** Leads to the field of a hint: its tab, its panel, its language; then the focus. */
    go(path: string) {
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
    focusField(path: string) {
      // the one that names the place most exactly
      const pathOf = (el: HTMLElement) => el.dataset.path || '';
      const [field] = Array.from(document.querySelectorAll<HTMLElement>(FIELDS))
        .filter((el) => covers(pathOf(el), path))
        .sort((a, b) => pathOf(b).length - pathOf(a).length);
      if (!field) {
        return;
      }
      for (let el: HTMLElement | null = field; el; el = el.parentElement) {
        if (el instanceof HTMLDetailsElement) {
          el.open = true;
        }
      }
      field.scrollIntoView({ block: 'center' });
      // a text field has the buttons of its toolbar in front of it
      const control = field.querySelector<HTMLElement>('input, select, textarea')
        || field.querySelector<HTMLElement>('button, a');
      (control || field).focus();
    },
    onTabKey(event: KeyboardEvent) {
      const step: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };
      if (step[event.key]) {
        event.preventDefault();
        const next = (this.tabs.indexOf(this.tab) + step[event.key] + this.tabs.length)
          % this.tabs.length;
        this.lead(this.tabs[next]);
      }
    },
    /** Another tab, and the focus on it: what had the focus may be gone with the old one. */
    lead(tab: string) {
      this.tab = tab;
      this.$nextTick(() => {
        const button = document.getElementById(`fwcc-tab-${tab}`);
        if (button) {
          button.focus();
          button.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
      });
    },
  },
});
</script>

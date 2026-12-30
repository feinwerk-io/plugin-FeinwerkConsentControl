<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  Administration > Consent Control > Banners: the banners of a website, and the editor of one.
-->
<template>
  <div
    class="fwcc-admin"
    :lang="config.language || undefined"
  >
    <ContentBlock
      v-if="!banner"
      :content-title="tr('MenuTitle')"
    >
      <p>{{ tr('UiIntro') }}</p>
      <p
        v-if="!site.id"
        class="fwcc-note"
      >{{ tr('UiNoWebsite') }}</p>
      <div
        v-else
        class="fwcc-site sites_autocomplete"
      >
        <SiteSelector
          :model-value="site"
          :show-all-sites-item="false"
          :switch-site-on-select="false"
          :show-selected-site="true"
          :only-sites-with-admin-access="true"
          @update:model-value="chooseSite"
        />
      </div>
      <p
        v-if="error"
        class="fwcc-note is-error"
        role="alert"
      >{{ unread ? besideRetry(error) : error }}
        <button
          v-if="unread"
          type="button"
          class="fwcc-link"
          @click="load"
        >{{ tr('UiTryAgain') }}</button>
      </p>
      <p
        v-if="failed.length"
        class="fwcc-note is-warn"
        role="alert"
      >{{ tr('UiContainersFailed', failed.join(', ')) }}</p>
      <p
        v-if="site.id && config.lacksPlace"
        class="fwcc-note fwcc-no-place"
      >{{ tr('UiNoPlace') }}
        <PageLink :page="config.pages.place" />
      </p>
      <p v-if="loading">{{ tr('UiLoading') }}</p>
      <div
        v-else-if="site.id && !banners.length && !error"
        class="fwcc-start"
      >
        <h3>{{ tr('UiNoBanners', site.name) }}</h3>
        <p>{{ tr('UiNoBannersText') }}</p>
        <button
          type="button"
          class="btn fwci-primary"
          @click="creating = true"
        >{{ tr('UiCreate') }}</button>
      </div>
      <template v-else-if="banners.length">
        <div class="fwcc-scroll">
          <table class="entityTable fwcc-banners fwcc-cards">
            <thead>
              <tr>
                <th>{{ tr('UiBannerName') }}</th>
                <th>{{ tr('UiStatus') }}</th>
                <th>{{ tr('UiChanged') }}</th>
                <th><span class="fwcc-sr">{{ tr('UiActions') }}</span></th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="b in banners"
                :key="b.idBanner"
              >
                <td>
                  <button
                    type="button"
                    class="fwcc-link"
                    @click="choose(b.idBanner, '')"
                  >{{ b.name }}</button>
                </td>
                <td>
                  <StatusBadge :banner="b" />
                  <button
                    v-if="codeNote(b, config.language)"
                    type="button"
                    class="fwcc-badge is-warn"
                    :title="codeNote(b, config.language)"
                    @click="choose(b.idBanner, 'embed')"
                  >{{ tr('UiStatusSilent') }}</button>
                </td>
                <td>{{ changed(b) }}</td>
                <td class="fwcc-actions">
                  <button
                    v-if="b.liveVersion > 0"
                    type="button"
                    class="fwcc-link"
                    @click="choose(b.idBanner, 'embed')"
                  >{{ tr('UiTab_embed') }}</button>
                  <button
                    v-if="b.liveVersion > 0"
                    type="button"
                    class="fwcc-link"
                    @click="ask('off', b)"
                  >{{ tr('UiTakeOffline') }}</button>
                  <button
                    type="button"
                    class="fwcc-icon"
                    :title="tr('UiRemoveNamed', b.name)"
                    :aria-label="tr('UiRemoveNamed', b.name)"
                    @click="ask('delete', b)"
                  ><span
                    class="icon-delete"
                    aria-hidden="true"
                  /></button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <button
          type="button"
          class="btn fwci-primary"
          @click="creating = true"
        >{{ tr('UiCreate') }}</button>
      </template>
      <p class="fwcc-duty">{{ tr('UiDuty') }}</p>
    </ContentBlock>
    <BannerEditor
      v-else
      ref="editor"
      :key="banner.idBanner"
      :app="config"
      :initial="banner"
      :initial-tab="tab"
      @tab="onTab"
      @dirty="dirty = $event"
      @close="close"
    />
    <FeedbackBar
      :id-site="site.id"
      topic="editor"
      :question="tr('FeedbackQuestion_editor')"
      :feedback="config.feedback"
      :reports="config.feedback.enabled && !!site.id"
      @report="fromRow"
    />
    <CreatePanel
      :open="creating"
      :id-site="site.id"
      :site-name="site.name"
      :taken="banners.map((b) => b.name)"
      :language="config.language"
      :names="config.languages"
      @close="notCreated"
      @created="created"
    />
    <ConfirmDialog
      :question="question"
      :text="tr(asking === 'off' ? 'UiTakeOfflineText' : 'UiDeleteText')"
      :yes="tr(asking === 'off' ? 'UiTakeOffline' : 'UiDelete')"
      @yes="confirmed"
      @close="asking = ''"
    />
    <!-- a new one each time: the panel opened last lies above the others -->
    <ReportPanel
      v-if="report"
      :key="`report-${reports}`"
      :id-site="site.id"
      :report="report"
      :feedback="config.feedback"
      :names="config.languages"
      @sent="isSent = true"
      @closed="isReporting = false"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { ContentBlock, MatomoUrl, SiteSelector } from 'CoreHome';
import BannerEditor, { TABS } from './BannerEditor.vue';
import ConfirmDialog, { closeQuestion } from './ConfirmDialog.vue';
import CreatePanel from './CreatePanel.vue';
import FeedbackBar from './FeedbackBar.vue';
import PageLink from './PageLink.vue';
import ReportPanel from './ReportPanel.vue';
import { closeTopPanel } from './SidePanel.vue';
import StatusBadge from './StatusBadge.vue';
import { api } from './api';
import {
  besideRetry, codeNote, dateTime, errorText, plain, tr,
} from './text';
import {
  AppConfig, Banner, BannerSummary, Report, ReportPlace, ReportTopic,
} from './types';

export default defineComponent({
  components: {
    BannerEditor,
    ConfirmDialog,
    ContentBlock,
    CreatePanel,
    FeedbackBar,
    PageLink,
    ReportPanel,
    SiteSelector,
    StatusBadge,
  },
  props: {
    config: { type: Object as PropType<AppConfig>, required: true },
  },
  provide() {
    return { fwccReport: this.config.feedback.enabled ? this.openReport : null };
  },
  data() {
    return {
      site: { id: this.config.idSite, name: this.config.siteName },
      banners: [] as BannerSummary[],
      banner: null as Banner | null,
      tab: '',
      loading: true,
      error: '',
      /** the list could not be read */
      unread: false,
      /** containers of the Tag Manager that still hold the old state */
      failed: [] as string[],
      creating: false,
      dirty: false,
      asking: '' as '' | 'off' | 'delete',
      about: null as BannerSummary | null,
      /** number of the newest request for a list; an older answer is dropped */
      asked: 0,
      /** what somebody writes to Feinwerk; it stays until it is sent */
      report: null as Report | null,
      isSent: false,
      /** the form is open */
      isReporting: false,
      /** how often the form was opened */
      reports: 0,
    };
  },
  computed: {
    /** the banner and tab the address names; the browser's way back changes it */
    place(): { idSite: number; idBanner: number; tab: string } {
      const hash = MatomoUrl.hashParsed.value as Record<string, string>;
      return {
        idSite: Number(hash.idSite) || this.config.idSite,
        idBanner: Number(hash.idBanner) || 0,
        tab: hash.tab || '',
      };
    },
    question(): string {
      if (!this.asking || !this.about) {
        return '';
      }
      return tr(
        this.asking === 'off' ? 'UiTakeOfflineQuestion' : 'UiDeleteQuestion',
        this.about.name,
      );
    },
  },
  watch: {
    place() {
      this.follow();
    },
  },
  mounted() {
    window.addEventListener('beforeunload', this.warn);
    this.show();
  },
  beforeUnmount() {
    window.removeEventListener('beforeunload', this.warn);
  },
  methods: {
    codeNote,
    besideRetry,
    tr,
    changed(b: BannerSummary): string {
      return tr('UiChangedBy', dateTime(b.updatedAt, this.config.language), b.updatedBy);
    },
    warn(event: BeforeUnloadEvent) {
      // Matomo itself reloads the page when the session has ended
      const isWriting = this.isReporting && !this.isSent && !!this.report?.message.trim();
      if ((this.banner && this.dirty) || isWriting) {
        event.preventDefault();
        event.returnValue = '';
      }
    },
    /** The address names website, open banner and tab, so a reload comes back to them. */
    remember() {
      MatomoUrl.updateHash({
        idSite: String(this.site.id),
        ...(this.banner ? { idBanner: String(this.banner.idBanner) } : {}),
        ...(this.banner && this.tab ? { tab: this.tab } : {}),
      });
    },
    /** The same in place of the address that led nowhere: a step back does not come to it again. */
    correct() {
      const params = { ...MatomoUrl.hashParsed.value, idSite: String(this.site.id) };
      ['idBanner', 'tab'].forEach((name) => { delete (params as Record<string, unknown>)[name]; });
      window.location.replace(`#?${MatomoUrl.stringify(params)}`);
    },
    /** Goes where the address points after a step back or forward in the browser. */
    follow() {
      const { idSite, idBanner, tab } = this.place;
      if (window.location.hash.replace(/^[#/?]+/, '') !== MatomoUrl.hashQuery.value) {
        return; // the address has moved on already
      }
      const here = idSite === this.site.id && idBanner === (this.banner ? this.banner.idBanner : 0);
      if (here && tab === this.tab) {
        return;
      }
      const editor = this.$refs.editor as undefined
        | { leave: () => void; closePreview: () => boolean };
      // a step back closes what lies over the page first, and a question would open behind it
      if (closeQuestion() || closeTopPanel() || (editor && editor.closePreview())) {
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
      const { idSite, idBanner, tab } = this.place;
      if (idSite !== this.site.id) {
        this.site = { id: idSite, name: '' };
        api.siteName(idSite).then((name) => {
          if (this.site.id === idSite) {
            this.site = { id: idSite, name };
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
      const { asked } = this;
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
    chooseSite(site: { id: number | string; name: string } | undefined) {
      if (site && Number(site.id) !== this.site.id) {
        this.site = { id: Number(site.id), name: plain(site.name) };
        this.remember();
        this.load();
      }
    },
    /** From the list. The link that had the focus goes with it, so the focus moves to the tab. */
    async choose(idBanner: number, tab: string) {
      await this.open(idBanner, tab);
      this.$nextTick(() => {
        const editor = this.$refs.editor as undefined | { lead: (name: string) => void };
        if (editor) {
          editor.lead(tab || TABS[0]);
        }
      });
    },
    async open(idBanner: number, tab: string) {
      this.asked += 1;
      const { asked } = this;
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
          const isGone = !this.unread && !this.banners.some((b) => b.idBanner === idBanner);
          this.error = isGone ? tr('UiBannerGone') : errorText(e);
          this.correct();
        }
      }
    },
    openReport(place: ReportPlace, topic: ReportTopic, detail = '') {
      const kept = this.isSent ? null : this.report;
      const known = Array.from(detail).slice(0, 60).join(''); // the server takes no more
      this.report = {
        topic,
        place,
        details: { ...(kept ? kept.details : {}), ...(known ? { [topic]: known } : {}) },
        message: kept ? kept.message : '',
        email: kept ? kept.email : '',
      };
      this.isSent = false;
      this.isReporting = true;
      this.reports += 1;
    },
    fromRow(place: ReportPlace) {
      this.openReport(place, place === 'vote' ? 'other' : 'fault');
    },
    /** The list shows what a click made whose answer got lost. */
    notCreated(isUnsure: boolean) {
      this.creating = false;
      if (isUnsure) {
        this.load();
      }
    },
    created(banner: Banner) {
      this.creating = false;
      this.tab = '';
      this.dirty = false;
      this.banner = banner;
      this.remember();
    },
    onTab(tab: string) {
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
    ask(what: 'off' | 'delete', banner: BannerSummary) {
      this.about = banner;
      this.asking = what;
    },
    async confirmed() {
      const { asking, about } = this;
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
        const banner = this.banners.find((b) => b.idBanner === about.idBanner);
        if (this.unread || (asking === 'off' ? !banner || banner.liveVersion : banner)) {
          this.error = errorText(e);
        }
      }
    },
  },
});
</script>

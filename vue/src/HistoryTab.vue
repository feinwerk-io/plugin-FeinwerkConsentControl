<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  The published versions and the record of consents.
-->
<template>
  <div class="fwcc-tab">
    <p
      v-if="unread || error"
      class="fwcc-note is-error"
      role="alert"
    >{{ besideRetry(unread) || error }}
      <button
        v-if="unread"
        type="button"
        class="fwcc-link"
        @click="start"
      >{{ tr('UiTryAgain') }}</button>
    </p>
    <section>
      <h3>{{ tr('UiVersions') }}</h3>
      <p v-if="loading && !versions.length">{{ tr('UiLoading') }}</p>
      <p v-else-if="hasVersions && !versions.length">{{ tr('UiNoVersions') }}</p>
      <div
        v-else-if="versions.length"
        class="fwcc-scroll"
      >
        <table class="entityTable fwcc-cards">
          <thead>
            <tr>
              <th>{{ tr('UiVersion') }}</th>
              <th>{{ tr('UiPublished') }}</th>
              <th>{{ tr('UiPublishedBy') }}</th>
              <th>{{ tr('UiNote') }}</th>
              <th><span class="fwcc-sr">{{ tr('UiActions') }}</span></th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="version in versions"
              :key="version.version"
            >
              <td>
                <span class="fwcc-cards__label">{{ tr('UiVersion') }}</span>
                {{ version.version }}
                <span
                  v-if="version.live"
                  class="fwcc-badge is-live"
                >{{ tr('UiLive') }}</span>
              </td>
              <td>{{ dateTime(version.publishedAt, uiLanguage) }}</td>
              <td>{{ version.publishedBy }}</td>
              <td>
                {{ version.note }}
                <span
                  v-if="version.askedAgain && version.version > 1"
                  class="fwcc-muted"
                >{{ tr('UiAskedAgain') }}</span>
              </td>
              <td class="fwcc-actions">
                <button
                  type="button"
                  class="fwcc-link"
                  :title="tr('UiWordingHelp')"
                  @click="downloadWording(version.version)"
                >{{ tr('UiWording') }}</button>
                <button
                  type="button"
                  class="fwcc-link"
                  @click="$emit('restore', version.version)"
                >{{ tr('UiRestore') }}</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h3>{{ tr('UiProof') }}</h3>
      <p>{{ tr(proofMode === 'off' ? 'UiProofIsOff' : 'UiProofIntro') }}</p>
      <p v-if="counts.length"><strong>{{ sums }}</strong></p>
      <p v-if="sum('unlisted') !== '0'">{{ tr('UiUnlisted', sum('unlisted')) }}</p>
      <form
        v-if="proofMode === 'id' || id"
        class="fwcc-search"
        @submit.prevent="search"
      >
        <input
          v-model.trim="id"
          type="search"
          maxlength="22"
          class="browser-default fwcc-input"
          :placeholder="tr('UiSearchId')"
          :aria-label="tr('UiSearchId')"
        />
        <button
          type="submit"
          class="btn btn-outline"
        >{{ tr('UiSearch') }}</button>
        <button
          v-if="searched && decisions.length"
          type="button"
          class="btn btn-outline"
          @click="asking = true"
        >{{ tr('UiDeleteFound') }}</button>
      </form>
      <p
        v-if="note"
        role="status"
      >{{ note }}</p>
      <div
        v-if="decisions.length"
        class="fwcc-scroll"
      >
        <table class="entityTable fwcc-cards">
          <thead>
            <tr>
              <th>{{ tr('UiTime') }}</th>
              <th>{{ tr('UiVersion') }}</th>
              <th>{{ tr('UiDecision') }}</th>
              <th>{{ tr('UiServices') }}</th>
              <th>{{ tr('UiLanguage') }}</th>
              <th v-if="hasIds">{{ tr('UiId') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="decision in decisions"
              :key="decision.decision"
            >
              <td>{{ dateTime(decision.time, uiLanguage) }}</td>
              <td>
                <span class="fwcc-cards__label">{{ tr('UiVersion') }}</span>
                {{ decision.version }}
              </td>
              <td>{{ tr(`UiKind_${decision.kind}`) }}</td>
              <td>{{ namesOf(decision.services, config) }}</td>
              <td>
                <span class="fwcc-cards__label">{{ tr('UiLanguage') }}</span>
                {{ decision.language }}
              </td>
              <td v-if="hasIds"><code v-if="decision.id">{{ decision.id }}</code></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-else-if="!loading && hasRecord && proofMode !== 'off'">{{
        tr(searched ? 'UiNothingFound' : 'UiNoDecisions') }}</p>
      <div
        v-if="decisions.length"
        class="fwcc-buttons"
      >
        <button
          v-if="more"
          type="button"
          class="btn btn-outline"
          :disabled="reading"
          @click="load(true)"
        >{{ tr('UiMore') }}</button>
        <button
          type="button"
          class="btn btn-outline"
          :disabled="exporting"
          @click="download"
        >{{ tr('UiExport') }}</button>
      </div>
    </section>
    <ConfirmDialog
      :question="asking ? tr('UiDeleteFoundQuestion', searched) : ''"
      :text="tr('UiNoWayBack')"
      :yes="tr('UiDelete')"
      @yes="removeFound"
      @close="asking = false"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import ConfirmDialog from './ConfirmDialog.vue';
import { api } from './api';
import { csv, namesOf } from './model';
import {
  besideRetry, dateTime, errorText, number, tr,
} from './text';
import {
  Banner, Config, Decision, DecisionCount, Version,
} from './types';

const PAGE = 50;
const EXPORT_PAGE = 1000;
/** the longest time a record is kept */
const FIVE_YEARS = 5 * 366 * 86400000;

export default defineComponent({
  components: { ConfirmDialog },
  props: {
    banner: { type: Object as PropType<Banner>, required: true },
    /** names the services in the record */
    config: { type: Object as PropType<Config>, required: true },
    proofMode: { type: String, required: true },
    uiLanguage: { type: String, required: true },
  },
  emits: ['restore'],
  data() {
    return {
      versions: [] as Version[],
      counts: [] as DecisionCount[],
      decisions: [] as Decision[],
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
      unread: '',
    };
  },
  computed: {
    hasIds(): boolean {
      return this.decisions.some((d) => !!d.id);
    },
    sums(): string {
      return tr('UiSums', this.sum('all'), this.sum('selection'), this.sum('refused'));
    },
  },
  watch: {
    'banner.liveVersion': {
      immediate: true,
      handler() {
        this.start();
      },
    },
  },
  methods: {
    besideRetry,
    tr,
    dateTime,
    namesOf,
    sum(name: 'all' | 'selection' | 'refused' | 'unlisted'): string {
      const total = this.counts.reduce((before, day) => before + Number(day[name]), 0);
      return number(total, this.uiLanguage);
    },
    async attempt(work: () => Promise<void>) {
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
      const { banner } = this;
      const read = async () => {
        const [versions, counts] = await Promise.all([api.versions(banner), api.counts(banner)]);
        this.versions = versions;
        this.counts = counts;
        this.hasVersions = true;
      };
      let failed = '';
      await Promise.all([read().catch((e) => { failed = errorText(e); }), this.load(false)]);
      this.unread = failed || (this.hasRecord ? '' : this.error);
      this.loading = false;
    },
    fetch(id: string, limit: number, offset: number): Promise<Decision[]> {
      const from = new Date(Date.now() - FIVE_YEARS).toISOString().slice(0, 10);
      return api.decisions(this.banner, id, limit, offset, from);
    },
    /** New consents move the rows of the next page: what is known already is left out. */
    unknown(rows: Decision[], known: Set<number>): Decision[] {
      return rows.filter((row) => !known.has(row.decision) && !!known.add(row.decision));
    },
    /** search: the ID to look for from now on, left out: the one the list shows */
    async load(next: boolean, search?: string) {
      this.asked += 1;
      const { asked } = this;
      const id = search === undefined ? this.searched : search;
      this.reading = true;
      await this.attempt(async () => {
        const rows = await this.fetch(id, PAGE + 1, next ? this.read : 0);
        if (asked === this.asked) {
          const before = next ? this.decisions : [];
          const known = new Set(before.map((d) => d.decision));
          this.searched = id;
          this.hasRecord = true;
          this.more = rows.length > PAGE;
          this.read = (next ? this.read : 0) + Math.min(rows.length, PAGE);
          this.decisions = before.concat(this.unknown(rows.slice(0, PAGE), known))
            .sort((a, b) => b.time.localeCompare(a.time) || b.decision - a.decision);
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
        const { deleted } = await api.deleteDecisions(this.banner, this.searched);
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
        const rows: (string | number)[][] = [
          ['time_utc', 'banner', 'version', 'decision', 'services', 'language', 'source', 'id'],
        ];
        const { searched } = this;
        const known = new Set<number>();
        let page: Decision[] = [];
        let read = 0;
        do {
          // one page after the other, a long record must not load the server
          // eslint-disable-next-line no-await-in-loop
          page = await this.fetch(searched, EXPORT_PAGE, read);
          read += page.length;
          this.unknown(page, known).forEach((d) => rows.push([
            d.time, this.banner.publicId, d.version, d.kind, d.services, d.language, d.source, d.id,
          ]));
        } while (page.length === EXPORT_PAGE);
        this.keep(csv(rows), 'text/csv', `consents-${this.banner.publicId}.csv`);
      });
      this.exporting = false;
    },
    /** A file for the record: which version this was, how the file was made, and the texts. */
    downloadWording(version: number) {
      return this.attempt(async () => {
        const { name, publicId } = this.banner;
        const w = await api.wording(this.banner, version);
        const head = [
          [tr('UiWebsite'), `${w.website} (${w.websiteUrl})`],
          [tr('UiBannerName'), `${name} (${publicId})`],
          [tr('UiVersion'), w.version],
          [tr('UiPublished'), `${w.publishedAt} UTC`],
          [tr('UiPublishedBy'), w.publishedBy],
        ].map((row) => row.join(': ')).join('\n');
        const made = tr('UiWordingMade', w.createdAt, w.createdWith, w.publishedWith);
        const line = '='.repeat(60);
        const texts = w.texts.map(({ language, text }) => (
          `\n\n${line}\n${tr('UiLanguage')}: ${language}\n${line}\n\n${text}`
        ));
        this.keep(`${head}\n\n${made}${texts.join('')}`, 'text/plain', `banner-${publicId}-version-${w.version}.txt`);
      });
    },
    keep(content: string, type: string, name: string) {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([`\ufeff${content}`], { type }));
      link.download = name;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(link.href), 10000);
    },
  },
});
</script>

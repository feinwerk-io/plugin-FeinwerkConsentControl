<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  What counts for everybody, and the exceptions: the signal of a browser that a law makes binding,
  and measuring without consent in France. Each says whether Matomo is ready for it.
-->
<template>
  <div class="fwcc-tab">
    <!-- a hint leads here, also before Matomo has answered and the note is there -->
    <div
      class="fwcc-place"
      data-path="regions"
      tabindex="-1"
    >
      <p>{{ tr('UiRegionsIntro') }}</p>
      <p
        v-if="error"
        class="fwcc-note is-error"
        role="alert"
      >{{ error }}
        <button
          type="button"
          class="fwcc-link"
          @click="load"
        >{{ tr('UiTryAgain') }}</button>
      </p>
      <p
        v-if="lacksPlace"
        class="fwcc-note"
        :class="{ 'is-warn': signal === 'law' || isExempt }"
      >{{ tr('UiNeed_noPlace') }}
        <PageLink :page="page('place')" />
      </p>
    </div>
    <section class="fwcc-region">
      <h3>{{ tr('UiRegionBase') }}</h3>
      <p>{{ tr(`UiRegionBase${config.behaviour.opens === 'never' ? 'Quiet' : 'Text'}`) }}</p>
      <FormRow
        v-slot="{ id }"
        :label="tr('UiMatomoMode')"
        :help="tr(`UiMatomoMode_${measuring}Help`)"
        path="matomo.mode"
        wide
      >
        <select
          :id="id"
          v-model="measuring"
          class="browser-default fwcc-input"
        >
          <option
            v-for="mode in ['consent', 'cookieless', 'stay', 'off']"
            :key="mode"
            :value="mode"
            :disabled="['consent', 'cookieless'].includes(mode) && !hasServices"
          >{{ tr(`UiMatomoMode_${mode}`) }}</option>
        </select>
      </FormRow>
      <div
        role="status"
      >
        <StayNote
          v-if="parted && isGone && measuring === 'stay'"
          :parted="parted"
          :language="language"
          :can-undo="canUndo"
          @undo="undo"
        />
      </div>
      <FormRow
        v-if="['consent', 'cookieless'].includes(measuring) && !isObvious"
        v-slot="{ id }"
        :label="tr('UiMatomoService')"
        :help="lacksService ? tr('UiMatomoServiceNone') : ''"
        path="matomo.service"
        wide
      >
        <select
          :id="id"
          v-model="draft.matomo.service"
          class="browser-default fwcc-input"
        >
          <option
            value=""
            disabled
          >{{ tr('UiChoose') }}</option>
          <option
            v-for="service in config.services"
            :key="service.id"
            :value="service.id"
          >{{ serviceName(service, language) }}</option>
        </select>
      </FormRow>
    </section>
    <RegionCard
      :title="tr('UiGpc')"
      :laws-title="tr('UiGpcLaws')"
      :is-on="signal === 'law'"
      :needs="signal === 'law' && known ? needsOfUsa(known) : []"
      :lacks-place="signal === 'law' && lacksPlace"
      :rule="ruleOf('us-gpc')"
      :ui-language="uiLanguage"
    >
      <p>{{ tr('UiGpcText') }}</p>
      <FormRow
        v-slot="{ id }"
        :label="tr('UiGpcCounts')"
        path="behaviour.gpc"
        wide
      >
        <select
          :id="id"
          v-model="signal"
          class="browser-default fwcc-input"
        >
          <option
            v-for="where in ['law', 'everywhere', 'nowhere']"
            :key="where"
            :value="where"
          >{{ tr(`UiGpc_${where}`) }}</option>
        </select>
      </FormRow>
    </RegionCard>
    <RegionCard
      :title="tr('UiFrance')"
      :laws-title="tr('UiFranceLaws')"
      :is-on="isExempt"
      :needs="known ? needsOfFrance(known) : []"
      :lacks-place="lacksPlace"
      :rule="ruleOf('fr-cnil')"
      :ui-language="uiLanguage"
    >
      <p
        v-for="part in ['Who', 'What', 'Then']"
        :key="part"
      ><strong>{{ tr(`UiFrance${part}Title`) }}</strong> {{ tr(`UiFrance${part}`) }}</p>
      <div
        class="fwcc-row fwcc-row--wide"
        data-path="regions.fr-cnil"
      >
        <CheckBox
          :model-value="isExempt"
          :label="tr('UiFranceSwitch')"
          @update:model-value="setExempt"
        />
      </div>
    </RegionCard>
    <ReportLink
      place="regions"
      topic="region"
    />
    <p class="fwcc-duty">{{ tr('UiRegionsDuty') }}</p>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import CheckBox from './CheckBox.vue';
import FormRow from './FormRow.vue';
import PageLink from './PageLink.vue';
import RegionCard from './RegionCard.vue';
import ReportLink from './ReportLink.vue';
import StayNote from './StayNote.vue';
import { api } from './api';
import {
  askAgain, canAskAgain, fitMatomo, isMatomo, isStillGone, serviceName, stopAsking,
} from './model';
import { besideRetry, errorText, tr } from './text';
import {
  Config, MatomoPage, Need, Parted, Region, Regions,
} from './types';

const USA = 'us-gpc';
const FRANCE = 'fr-cnil';

export default defineComponent({
  components: {
    CheckBox, FormRow, PageLink, RegionCard, ReportLink, StayNote,
  },
  props: {
    config: { type: Object as PropType<Config>, required: true },
    language: { type: String, required: true },
    uiLanguage: { type: String, required: true },
    idSite: { type: Number, required: true },
    pages: { type: Object as PropType<Record<string, MatomoPage>>, required: true },
    /** what left the banner with the choice "always without cookies" */
    parted: { type: Object as PropType<Parted | null>, default: null },
  },
  /** fill: the exception needs these texts, where the banner has none yet */
  emits: ['fill', 'parted'],
  data() {
    return {
      known: null as Regions | null,
      error: '',
      /** cookies after the consent were chosen here; the service that asks may still be missing */
      isOpen: false,
    };
  },
  computed: {
    /** the editor's draft: the tabs change it in place, the editor watches it */
    draft(): Config {
      return this.config;
    },
    /** where the signal of the browser counts as a refusal */
    signal: {
      get(): string {
        if (this.config.behaviour.gpc === 'reject') {
          return 'everywhere';
        }
        return this.config.regions.indexOf(USA) >= 0 ? 'law' : 'nowhere';
      },
      set(where: string) {
        this.draft.behaviour.gpc = where === 'everywhere' ? 'reject' : 'ask';
        this.set(USA, where === 'law');
        if (where !== 'nowhere') {
          this.$emit('fill', ['gpcNote', 'gpcDone']);
        }
      },
    },
    lacksPlace(): boolean {
      return !!this.known && this.known.matomo.place === '';
    },
    isExempt(): boolean {
      return this.config.regions.indexOf(FRANCE) >= 0;
    },
    /** "stay": without cookies for good. Then no service stands for Matomo, and nobody is asked. */
    measuring: {
      get(): string {
        const { mode, service } = this.config.matomo;
        return mode === 'cookieless' && !service && !this.isOpen ? 'stay' : mode;
      },
      set(mode: string) {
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
      },
    },
    canUndo(): boolean {
      return !!this.parted && canAskAgain(this.config, this.parted);
    },
    isGone(): boolean {
      return !!this.parted && isStillGone(this.config, this.parted);
    },
    hasServices(): boolean {
      return this.config.services.length > 0 || this.canUndo;
    },
    lacksService(): boolean {
      return this.measuring === 'cookieless' && !this.config.matomo.service;
    },
    /** only one service can stand for Matomo, and it does: nothing to choose */
    isObvious(): boolean {
      const fitting = this.config.services.filter(isMatomo);
      return fitting.length === 1 && fitting[0].id === this.config.matomo.service;
    },
  },
  mounted() {
    this.load();
  },
  methods: {
    tr,
    serviceName,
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
      const row = this.$el.querySelector('[data-path="matomo.mode"] select') as HTMLElement | null;
      if (row) {
        row.focus();
      }
    },
    set(id: string, isOn: boolean) {
      const others = this.config.regions.filter((other) => other !== id);
      this.draft.regions = isOn ? others.concat(id) : others;
    },
    setExempt(isOn: boolean) {
      this.set(FRANCE, isOn);
      if (isOn) {
        this.$emit('fill', ['exemptTitle', 'exemptIntro', 'exemptNote']);
      }
    },
    ruleOf(id: string): Region | null {
      return (this.known && this.known.rules.find((rule) => rule.id === id)) || null;
    },
    /** The page where a superuser changes it, for this website. */
    page(name: string): MatomoPage {
      const page = this.pages[name] || { name: '', url: '' };
      return { ...page, url: page.url && `${page.url}&idSite=${this.idSite}` };
    },
    /** Matomo's page for this can change every website, and does not always choose this one. */
    enforced(state: Need['state'], text: string): Need {
      const page = this.page('exempt');
      return { state, texts: page.url ? [text, 'UiNeed_onlyHere'] : [text], page };
    },
    needsOfUsa({ matomo }: Regions): Need[] {
      if (matomo.place === 'region') {
        return [{ state: 'ok', texts: ['UiNeed_region'] }];
      }
      return matomo.place ? [{ state: 'note', texts: ['UiNeed_country'], page: this.page('place') }] : [];
    },
    /** What is missing comes first, what is there shares one line. */
    needsOfFrance({ matomo }: Regions): Need[] {
      const { mode, service } = this.config.matomo;
      const needs: Need[] = [];
      const ready: string[] = [];
      if (matomo.place) {
        ready.push('UiNeed_place');
      }
      if (this.measuring === 'stay') {
        return [{ state: 'note', texts: ['UiNeed_stays'], blocks: true }];
      }
      if (mode === 'off' || !service) {
        needs.push({ state: 'missing', texts: ['UiNeed_noMatomo'] });
      }
      if (matomo.exempt) {
        ready.push('UiNeed_exempt');
      } else {
        needs.push(this.enforced('missing', 'UiNeed_notExempt'));
      }
      const notes: Need[] = [];
      if (matomo.hybrid && mode === 'consent') {
        needs.push({ state: 'missing', texts: ['UiNeed_hybridWaits'] });
      } else if (matomo.hybrid) {
        ready.push('UiNeed_hybrid');
      } else if (this.isExempt) {
        notes.push(matomo.hybridAvailable
          ? this.enforced('note', 'UiNeed_hybridOff') : { state: 'note', texts: ['UiNeed_hybridLater'] });
      }
      if (ready.length) {
        needs.push({ state: 'ok', texts: ready });
      }
      return needs.concat(notes);
    },
  },
});
</script>

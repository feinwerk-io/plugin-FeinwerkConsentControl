<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  The texts of the banner in one language, in the order visitors meet them.
-->
<template>
  <div class="fwcc-tab">
    <LanguageTabs
      :model-value="language"
      :languages="languages"
      :names="names"
      @update:model-value="$emit('language', $event)"
    >
      <button
        type="button"
        class="fwcc-link"
        @click="$emit('languages')"
      >{{ tr('UiManageLanguages') }}</button>
      <button
        type="button"
        class="fwcc-link"
        @click="$emit('reset')"
      >{{ tr('UiResetTexts') }}</button>
      <ReportLink
        place="texts"
        topic="text"
        :detail="`${names[language] || language} (${language})`"
      />
    </LanguageTabs>
    <FormRow
      v-slot="{ id }"
      :label="tr('UiOperator')"
      :help="tr('UiOperatorHelp')"
      path="operator"
      wide
    >
      <input
        :id="id"
        v-model="draft.operator"
        type="text"
        maxlength="200"
        class="browser-default fwcc-input"
      />
    </FormRow>
    <component
      :is="group.fold ? 'details' : 'section'"
      v-for="group in groups"
      :key="group.key"
      class="fwcc-textgroup"
      :class="{ 'fwcc-fold': group.fold }"
      :open="group.fold && open[group.key] ? true : undefined"
      @toggle="open[group.key] = $event.target.open"
    >
      <component :is="group.fold ? 'summary' : 'h3'">{{ tr(`UiTexts_${group.key}`) }}</component>
      <div class="fwcc-grid">
        <FormRow
          v-for="field in group.fields"
          :key="field.name"
          v-slot="{ id }"
          :label="tr(`UiText_${field.name}`)"
          :help="helpOf(field.name)"
          :path="`texts.${language}.${field.name}`"
          :wide="!!field.rows"
          @focusin="$emit('look', field.look || null)"
        >
          <RichField
            v-if="field.rich"
            :id="id"
            v-model="draft.texts[language][field.name]"
            :rows="field.rows"
            :placeholders="field.placeholders"
            :settings-link="field.name === 'intro'"
          />
          <textarea
            v-else-if="field.rows"
            :id="id"
            v-model="draft.texts[language][field.name]"
            :rows="field.rows"
            class="browser-default fwcc-input"
          />
          <input
            v-else
            :id="id"
            v-model="draft.texts[language][field.name]"
            :type="field.url ? 'url' : 'text'"
            :placeholder="field.url ? 'https://' : undefined"
            class="browser-default fwcc-input"
          />
        </FormRow>
      </div>
    </component>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import FormRow from './FormRow.vue';
import LanguageTabs from './LanguageTabs.vue';
import ReportLink from './ReportLink.vue';
import RichField from './RichField.vue';
import { tr } from './text';
import { Config, Issue, Look } from './types';

interface TextField {
  name: string;
  rows?: number;
  rich?: boolean;
  url?: boolean;
  placeholders?: string[];
  /** where the preview shows it, when not in the first view for everybody */
  look?: Look;
}

interface TextGroup {
  key: string;
  fold?: boolean;
  /** only while the banner has this exception */
  region?: string;
  fields: TextField[];
}

const words = (...names: string[]): TextField[] => names.map((name) => ({ name }));

const GROUPS: TextGroup[] = [
  {
    key: 'first',
    fields: [
      { name: 'title', rows: 1 },
      {
        name: 'intro', rows: 9, rich: true, placeholders: ['operator', 'purposes', 'providers'],
      },
      ...words('accept', 'reject', 'settings'),
    ],
  },
  {
    key: 'links',
    fields: [
      { name: 'privacyLabel' }, { name: 'privacyUrl', url: true },
      { name: 'imprintLabel' }, { name: 'imprintUrl', url: true },
    ],
  },
  {
    key: 'notes',
    fields: [
      { name: 'transferNote', rows: 3, rich: true },
      { name: 'profilesNote', rows: 2, rich: true },
      { name: 'closeNote', rows: 2, rich: true },
      { name: 'gpcNote', rows: 3, look: { place: 'us-gpc', view: 'settings' } },
      { name: 'gpcDone', rows: 1, look: { place: 'us-gpc', view: 'first' } },
    ],
  },
  {
    key: 'exempt',
    region: 'fr-cnil',
    fields: [
      {
        name: 'exemptIntro', rows: 3, rich: true, look: { place: 'fr-cnil', view: 'first' },
      },
      { name: 'exemptTitle', rows: 1, look: { place: 'fr-cnil', view: 'settings' } },
      {
        name: 'exemptNote', rows: 4, rich: true, look: { place: 'fr-cnil', view: 'settings' },
      },
    ],
  },
  {
    key: 'settings',
    fields: [
      { name: 'settingsTitle', rows: 1 },
      {
        name: 'settingsIntro', rows: 3, rich: true, placeholders: ['days'],
      },
      ...words('save', 'close', 'closeReject', 'required', 'reopen'),
    ],
  },
  {
    key: 'placeholder',
    fold: true,
    fields: [
      { name: 'placeholderTitle', rows: 1 }, { name: 'placeholderText', rows: 3 },
      ...words('once', 'always'),
    ],
  },
  {
    key: 'words',
    fold: true,
    fields: words(
      'servicesLabel',
      'provider',
      'purpose',
      'retention',
      'recipients',
      'country',
      'transfer',
      'storage',
      'privacyPolicy',
      'session',
      'persistent',
      'proofId',
    ),
  },
];

export default defineComponent({
  components: {
    FormRow, LanguageTabs, ReportLink, RichField,
  },
  props: {
    config: { type: Object as PropType<Config>, required: true },
    language: { type: String, required: true },
    languages: { type: Array as PropType<string[]>, required: true },
    names: { type: Object as PropType<Record<string, string>>, required: true },
    issues: { type: Array as PropType<Issue[]>, required: true },
  },
  /** look: what the preview has to show for the field somebody writes in */
  emits: ['language', 'languages', 'reset', 'look'],
  data() {
    return { open: {} as Record<string, boolean> };
  },
  computed: {
    groups(): TextGroup[] {
      const { regions } = this.config;
      return GROUPS.filter((group) => !group.region || regions.indexOf(group.region) >= 0);
    },
    /** the editor's draft: the tabs change it in place, the editor watches it */
    draft(): Config {
      return this.config;
    },
    /** the folded groups in which something is missing */
    missing(): string {
      return GROUPS.filter((group) => group.fold && group.fields.some((f) => this.issues
        .some((i) => i.path === `texts.${this.language}.${f.name}`))).map((g) => g.key).join(' ');
    },
  },
  watch: {
    /** Opens a group when something in it goes missing; closing it is up to the user. */
    missing: {
      immediate: true,
      handler(now: string, before = '') {
        now.split(' ').filter((key) => key && before.split(' ').indexOf(key) < 0)
          .forEach((key) => { this.open[key] = true; });
      },
    },
  },
  methods: {
    tr,
    helpOf(name: string): string {
      const { layout, compact } = this.config.design;
      if (name === 'title' && layout === 'bar' && compact) {
        return tr('UiWordingSpoken');
      }
      return name === 'intro' ? tr('UiParagraphHelp') : '';
    },
  },
});
</script>

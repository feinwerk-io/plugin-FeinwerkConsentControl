<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  A sample for the privacy policy, written by the server from the saved settings of the banner.
  What has to be checked stands above the text, not below it, and its gaps are marked.
-->
<template>
  <section class="fwcc-privacy">
    <h3>{{ tr('UiPrivacyTitle') }}</h3>
    <p>{{ tr('UiPrivacyIntro') }}
      <template v-if="banner.hasChanges">{{ tr('UiPrivacyDraft') }}</template></p>
    <FormRow
      v-slot="{ id }"
      :label="tr('UiLanguage')"
    >
      <select
        :id="id"
        v-model="chosen"
        class="browser-default fwcc-input"
        @change="load"
      >
        <option
          v-for="(name, code) in names"
          :key="code"
          :value="code"
          :lang="code"
        >{{ name }}</option>
      </select>
    </FormRow>
    <FormRow
      group
      :label="tr('UiPrivacyFormat')"
    >
      <SegmentedSwitch
        v-model="format"
        :label="tr('UiPrivacyFormat')"
        :options="formats"
        class="fwcc-segmented--short"
      />
    </FormRow>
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
      v-else-if="!sample"
      class="fwcc-note"
    >{{ tr('UiLoading') }}</p>
    <template v-else>
      <p
        v-for="(note, i) in sample.notes"
        :key="note"
        :class="i ? 'fwcc-muted' : 'fwcc-note is-warn'"
      >{{ note }}</p>
      <p
        v-if="format === 'text'"
        class="fwcc-muted"
      >{{ tr('UiPrivacyLink') }}</p>
      <CopyBlock
        class="fwcc-copy--whole"
        :class="{ 'fwcc-copy--prose': format === 'text', 'is-old': isLoading }"
        :code="shown"
        :disabled="isLoading"
        :label="tr('UiPrivacyTitle')"
        :language="sample.language"
      >
        <template
          v-for="(piece, i) in pieces"
          :key="i"
        >
          <mark v-if="i % 2">{{ piece }}</mark>
          <template v-else>{{ piece }}</template>
        </template>
      </CopyBlock>
    </template>
  </section>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import CopyBlock from './CopyBlock.vue';
import FormRow from './FormRow.vue';
import SegmentedSwitch, { SegmentedOption } from './SegmentedSwitch.vue';
import { api } from './api';
import { besideRetry, errorText, tr } from './text';
import { Banner, PrivacySample } from './types';

/** the languages with a template, each by its own name */
const NAMES: Record<string, string> = {
  de: 'Deutsch', en: 'English', fr: 'Français', es: 'Español', it: 'Italiano',
};

export default defineComponent({
  components: { CopyBlock, FormRow, SegmentedSwitch },
  props: {
    banner: { type: Object as PropType<Banner>, required: true },
    /** the first one of the website: the text goes there */
    language: { type: String, required: true },
  },
  data() {
    const own = this.language.slice(0, 2);
    return {
      names: NAMES,
      chosen: NAMES[own] ? own : 'en',
      format: 'text',
      sample: null as PrivacySample | null,
      error: '',
      isLoading: false,
      asked: 0,
    };
  },
  computed: {
    shown(): string {
      const { text, html } = this.sample as PrivacySample;
      return this.format === 'html' ? html : text;
    },
    /** every second one is a gap that the owner of the website has to fill, in square brackets */
    pieces(): string[] {
      return this.shown.split(/(\[[^\]]*\])/);
    },
    formats(): SegmentedOption[] {
      return ['text', 'html'].map((value) => ({ value, label: tr(`UiPrivacyFormat_${value}`) }));
    },
  },
  watch: {
    // saved again: the text may say something else now
    'banner.draftRevision': 'load',
  },
  created() {
    this.load();
  },
  methods: {
    besideRetry,
    tr,
    async load() {
      this.asked += 1;
      const { asked } = this;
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
    },
  },
});
</script>

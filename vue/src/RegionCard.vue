<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  An exception from the rule for everybody: its texts and its switch come from the tab, below them
  stands what Matomo needs for it, and the laws behind it. The badge says whether it works.
-->
<template>
  <section class="fwcc-region">
    <h3>{{ title }}
      <span
        v-if="isOn && (lacksPlace || needs.length)"
        class="fwcc-badge"
        :class="isWaiting ? 'is-warn' : 'is-live'"
      >{{ tr(isWaiting ? 'UiNeedsWaiting' : 'UiNeedsReady') }}</span>
    </h3>
    <slot />
    <ul
      v-if="needs.length"
      class="fwcc-needs"
      :aria-label="tr('UiNeeds')"
    >
      <li
        v-for="need in needs"
        :key="need.texts[0]"
      >
        <span
          class="fwcc-badge"
          :class="{ 'is-live': need.state === 'ok', 'is-warn': isOn && need.state === 'missing' }"
        >{{ tr(`UiNeed_${need.state}`) }}</span>{{ ' ' }}
        <span>{{ need.texts.map((text) => tr(text)).join(' ') }}
          <template v-if="need.page">
            <a
              v-if="need.page.url"
              :href="need.page.url"
              target="_blank"
              rel="noreferrer noopener"
            >{{ need.page.name }}</a>
            <span v-else>{{ tr('UiNeedSuperuser', need.page.name) }}</span>
          </template>
        </span>
      </li>
    </ul>
    <details
      v-if="rule && laws.length"
      class="fwcc-fold"
    >
      <summary>{{ lawsTitle }}</summary>
      <ul class="fwcc-bullets">
        <li
          v-for="law in laws"
          :key="law.source + law.law"
        >
          <a
            :href="law.source"
            target="_blank"
            rel="noreferrer noopener"
          >{{ law.law }}</a>
          {{ law.from > today ? tr('UiLawFrom', date(law.from)) : '' }}
        </li>
      </ul>
      <p class="fwcc-muted">{{ tr('UiLawsChecked', date(rule.checked)) }}</p>
    </details>
  </section>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { day, tr } from './text';
import { Need, Region } from './types';

export default defineComponent({
  props: {
    title: { type: String, required: true },
    lawsTitle: { type: String, required: true },
    isOn: { type: Boolean, required: true },
    needs: { type: Array as PropType<Need[]>, required: true },
    /** Matomo cannot tell where visitors come from: the tab says so once for all exceptions */
    lacksPlace: { type: Boolean, default: false },
    /** the laws and their places, once the server has answered */
    rule: { type: Object as PropType<Region | null>, default: null },
    uiLanguage: { type: String, required: true },
  },
  computed: {
    isWaiting(): boolean {
      return this.lacksPlace || this.needs.some((need) => need.state === 'missing');
    },
    today(): string {
      return new Date().toISOString().slice(0, 10);
    },
    /** Places that share a law have one line. */
    laws(): Region['places'] {
      const places = this.rule ? this.rule.places : [];
      return places.filter((p, i) => places.findIndex((other) => other.law === p.law) === i);
    },
  },
  methods: {
    tr,
    date(iso: string): string {
      return day(iso, this.uiLanguage);
    },
  },
});
</script>

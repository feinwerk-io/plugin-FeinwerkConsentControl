<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  A quiet link to the form for a report, where something wrong or missing is noticed. Not there
  while reports are switched off.
-->
<template>
  <button
    v-if="open"
    type="button"
    class="fwcc-link fwcc-reportlink"
    @click="open(place, topic, detail.trim())"
  >{{ tr(`ReportLink_${topic}`) }}</button>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { tr } from './text';
import { OpenReport, ReportPlace, ReportTopic } from './types';

export default defineComponent({
  props: {
    place: { type: String as PropType<ReportPlace>, required: true },
    topic: { type: String as PropType<ReportTopic>, required: true },
    /** what it is about, as far as the page knows: a language, a service */
    detail: { type: String, default: '' },
  },
  inject: {
    fwccReport: { default: null },
  },
  computed: {
    open(): OpenReport | null {
      return (this as unknown as { fwccReport: OpenReport | null }).fwccReport;
    },
  },
  methods: { tr },
});
</script>

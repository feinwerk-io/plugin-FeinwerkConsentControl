<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  The languages of a text: a switch for a few, a list for many.
-->
<template>
  <div class="fwcc-languages">
    <SegmentedSwitch
      v-if="languages.length <= 5"
      :model-value="modelValue"
      :label="tr('UiLanguage')"
      :options="options"
      @update:model-value="$emit('update:modelValue', $event)"
    />
    <select
      v-else
      class="browser-default fwcc-input"
      :value="modelValue"
      :aria-label="tr('UiLanguage')"
      @change="$emit('update:modelValue', valueOf($event))"
    >
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
      >{{ option.label }}</option>
    </select>
    <slot />
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import SegmentedSwitch, { SegmentedOption } from './SegmentedSwitch.vue';
import { tr, valueOf } from './text';

export default defineComponent({
  components: { SegmentedSwitch },
  props: {
    modelValue: { type: String, required: true },
    languages: { type: Array as PropType<string[]>, required: true },
    names: { type: Object as PropType<Record<string, string>>, required: true },
  },
  emits: ['update:modelValue'],
  computed: {
    options(): SegmentedOption[] {
      return this.languages.map((l) => ({ value: l, label: this.names[l] || l }));
    },
  },
  methods: { tr, valueOf },
});
</script>

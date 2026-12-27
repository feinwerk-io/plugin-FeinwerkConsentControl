<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  A text that may hold paragraphs, bold words and links: the text itself, with buttons that put the
  tags and placeholders in place.
-->
<template>
  <div class="fwcc-rich">
    <div class="fwcc-rich__tools">
      <span class="fwcc-muted">{{ tr('UiInsert') }}</span>
      <button
        type="button"
        class="fwcc-chip"
        :title="tr('UiBold')"
        :aria-label="tr('UiBold')"
        @click="wrap('<b>', '</b>')"
      ><b>B</b></button>
      <button
        type="button"
        class="fwcc-chip"
        @click="wrap('<a href=&quot;https://&quot;>', '</a>')"
      >{{ tr('UiLink') }}</button>
      <button
        v-for="name in placeholders"
        :key="name"
        type="button"
        class="fwcc-chip"
        :title="`${tr(`UiPlaceholder_${name}`)}, {${name}\}`"
        @click="wrap(`{${name}}`, '')"
      >{{ tr(`UiInsert_${name}`) }}</button>
      <button
        v-if="settingsLink"
        type="button"
        class="fwcc-chip"
        @click="wrap('<a href=&quot;#fw-consent&quot;>', '</a>')"
      >{{ tr('UiInsert_settings') }}</button>
    </div>
    <textarea
      :id="id"
      ref="field"
      class="browser-default fwcc-input"
      :rows="rows"
      :value="modelValue"
      @input="$emit('update:modelValue', valueOf($event))"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { tr, valueOf } from './text';

export default defineComponent({
  props: {
    id: { type: String, required: true },
    modelValue: { type: String, required: true },
    rows: { type: Number, default: 5 },
    /** offers a link that opens the settings of the banner */
    settingsLink: { type: Boolean, default: false },
    placeholders: { type: Array as PropType<string[]>, default: () => [] },
  },
  emits: ['update:modelValue'],
  methods: {
    tr,
    valueOf,
    wrap(before: string, after: string) {
      const field = this.$refs.field as HTMLTextAreaElement;
      const { selectionStart: from, selectionEnd: to, value } = field;
      const inside = after ? value.slice(from, to) : '';
      this.$emit('update:modelValue', value.slice(0, from) + before + inside + after + value.slice(to));
      this.$nextTick(() => {
        field.focus();
        const at = from + before.length + inside.length;
        field.setSelectionRange(from + before.length, at);
      });
    },
  },
});
</script>

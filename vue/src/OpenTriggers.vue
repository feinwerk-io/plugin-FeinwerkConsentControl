<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  What a banner waits for that opens later. The first of them counts.
-->
<template>
  <div
    class="fwcc-triggers"
    role="group"
    aria-labelledby="fwcc-open-when"
  >
    <p
      id="fwcc-open-when"
      class="fwcc-row__label"
    >{{ tr('UiOpenWhen') }}</p>
    <FormRow
      v-for="{ field, text, max } in numbers"
      :key="field"
      v-slot="{ id }"
      :path="`behaviour.${field}`"
      :help="field === 'openScroll' ? scrollHelp : ''"
      wide
    >
      <div class="fwcc-trigger">
        <CheckBox
          :model-value="isOn(field)"
          :label="tr(text)"
          :name="`${tr(text)} ${shown(field)} ${tr(`${text}Unit`)}`"
          @update:model-value="draft[field] = $event ? last[field] : 0"
        />
        <input
          :id="id"
          :value="shown(field)"
          type="number"
          min="1"
          :max="max"
          :aria-label="tr(`${text}Name`)"
          class="browser-default fwcc-input"
          @input="set(field, $event)"
        />
        <span>{{ tr(`${text}Unit`) }}</span>
      </div>
    </FormRow>
    <FormRow
      path="behaviour.openInteraction"
      wide
    >
      <CheckBox
        v-model="draft.openInteraction"
        :label="tr('UiOpenInteraction')"
      />
    </FormRow>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import CheckBox from './CheckBox.vue';
import FormRow from './FormRow.vue';
import {
  isInRange, OPEN_DEFAULTS, OPEN_LIMITS, OpenField,
} from './opening';
import { tr } from './text';
import { Config } from './types';

export default defineComponent({
  components: { CheckBox, FormRow },
  props: {
    /** part of the editor's draft, changed in place */
    behaviour: { type: Object as PropType<Config['behaviour']>, required: true },
  },
  data() {
    const numbers: { field: OpenField; text: string; max: number }[] = [
      { field: 'openSeconds', text: 'UiOpenSeconds', max: OPEN_LIMITS.openSeconds },
      { field: 'openScroll', text: 'UiOpenScroll', max: OPEN_LIMITS.openScroll },
    ];
    // what comes back when it is switched on again
    const last = { ...OPEN_DEFAULTS };
    numbers.forEach(({ field }) => {
      if (isInRange(field, this.behaviour[field])) {
        last[field] = this.behaviour[field];
      }
    });
    return { numbers, last };
  },
  computed: {
    draft(): Config['behaviour'] {
      return this.behaviour;
    },
    scrollHelp(): string {
      const { openScroll, openInteraction } = this.behaviour;
      return tr(openScroll && openInteraction ? 'UiOpenScrollNoEffect' : 'UiOpenScrollHelp');
    },
  },
  methods: {
    tr,
    /** what is no valid number stays as it was typed and is on: the check says what is wrong */
    isOn(field: OpenField): boolean {
      return this.behaviour[field] !== 0;
    },
    shown(field: OpenField): number {
      return this.isOn(field) ? this.behaviour[field] : this.last[field];
    },
    /** whoever types a number wants it to count */
    set(field: OpenField, event: Event) {
      const { value } = event.target as HTMLInputElement;
      const isGood = isInRange(field, Number(value));
      this.draft[field] = isGood ? Number(value) : value as unknown as number;
      if (isGood) {
        this.last[field] = Number(value);
      }
    },
  },
});
</script>

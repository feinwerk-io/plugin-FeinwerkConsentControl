<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  How the banner looks: place, colours for light and dark, the way back to the settings. Both
  buttons of the first layer always look the same, so there is nothing to set about that.
-->
<template>
  <div class="fwcc-tab">
    <FormRow
      :label="tr('UiLayout')"
      path="design.layout"
      group
      wide
    >
      <SegmentedSwitch
        v-model="design.layout"
        :label="tr('UiLayout')"
        :options="options('UiLayout', ['box', 'bar', 'dialog'])"
        @update:model-value="fitPosition"
      />
    </FormRow>
    <FormRow
      v-if="positions.length"
      :label="tr('UiPosition')"
      path="design.position"
      group
      wide
    >
      <SegmentedSwitch
        v-model="design.position"
        :label="tr('UiPosition')"
        :options="options('UiPosition', positions)"
      />
    </FormRow>
    <CheckBox
      v-if="design.layout === 'bar'"
      v-model="design.compact"
      :label="tr('UiCompact')"
      :help="tr('UiCompactHelp')"
    />
    <FormRow
      :label="tr('UiColorMode')"
      :help="tr('UiColorModeHelp')"
      path="design.colorMode"
      group
      wide
    >
      <SegmentedSwitch
        v-model="design.colorMode"
        :label="tr('UiColorMode')"
        :options="options('UiColorMode', ['auto', 'light', 'dark'])"
      />
    </FormRow>
    <div class="fwcc-colors">
      <fieldset
        v-for="mode in modes"
        :key="mode"
      >
        <legend>{{ tr(`UiColors_${mode}`) }}</legend>
        <FormRow
          v-for="name in colors"
          :key="name"
          v-slot="{ id }"
          :label="tr(`UiColor_${name}`)"
          :path="`design.${mode}.${name}`"
        >
          <span class="fwcc-color">
            <input
              type="color"
              :value="design[mode][name]"
              :aria-label="tr(`UiColor_${name}`)"
              @input="design[mode][name] = valueOf($event)"
            />
            <input
              :id="id"
              v-model.trim="design[mode][name]"
              type="text"
              maxlength="7"
              size="8"
              class="browser-default fwcc-input"
            />
          </span>
        </FormRow>
      </fieldset>
    </div>
    <div class="fwcc-grid">
      <FormRow
        v-slot="{ id }"
        :label="tr('UiRadius')"
        path="design.radius"
      >
        <input
          :id="id"
          v-model.number="design.radius"
          type="number"
          min="0"
          max="32"
          class="browser-default fwcc-input"
        />
      </FormRow>
      <FormRow
        v-slot="{ id }"
        :label="tr('UiFontSize')"
        path="design.fontSize"
      >
        <input
          :id="id"
          v-model.number="design.fontSize"
          type="number"
          min="12"
          max="22"
          class="browser-default fwcc-input"
        />
      </FormRow>
    </div>
    <FormRow
      :label="tr('UiReopen')"
      :help="tr('UiReopenHelp')"
      path="design.reopen"
      group
      wide
    >
      <SegmentedSwitch
        v-model="design.reopen"
        :label="tr('UiReopen')"
        :options="options('UiReopen', ['icon', 'link'])"
      />
    </FormRow>
    <FormRow
      v-if="design.reopen === 'icon'"
      :label="tr('UiReopenSide')"
      path="design.reopenSide"
      group
      wide
    >
      <SegmentedSwitch
        v-model="design.reopenSide"
        :label="tr('UiReopenSide')"
        :options="options('UiPosition', ['left', 'right'])"
      />
    </FormRow>
    <CheckBox
      v-model="design.closeButton"
      :label="tr('UiCloseButton')"
      :help="tr('UiCloseButtonHelp')"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import CheckBox from './CheckBox.vue';
import FormRow from './FormRow.vue';
import SegmentedSwitch, { SegmentedOption } from './SegmentedSwitch.vue';
import { COLORS } from './model';
import { tr, valueOf } from './text';
import { Config, Design } from './types';

const POSITIONS: Record<string, string[]> = {
  box: ['left', 'right'],
  bar: ['top', 'bottom'],
  dialog: [],
};

export default defineComponent({
  components: { CheckBox, FormRow, SegmentedSwitch },
  props: {
    config: { type: Object as PropType<Config>, required: true },
  },
  data() {
    return { colors: COLORS };
  },
  computed: {
    design(): Design {
      return this.config.design;
    },
    positions(): string[] {
      return POSITIONS[this.design.layout] || [];
    },
    modes(): ('light' | 'dark')[] {
      const { colorMode } = this.design;
      if (colorMode === 'auto') {
        return ['light', 'dark'];
      }
      return [colorMode as 'light' | 'dark'];
    },
  },
  methods: {
    tr,
    valueOf,
    options(key: string, values: string[]): SegmentedOption[] {
      return values.map((value) => ({ value, label: tr(`${key}_${value}`) }));
    },
    fitPosition() {
      const allowed = this.positions;
      if (allowed.length && allowed.indexOf(this.design.position) < 0) {
        this.design.position = allowed[allowed.length - 1];
      }
    },
  },
});
</script>

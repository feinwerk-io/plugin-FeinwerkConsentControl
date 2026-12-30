<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  A checkbox with its label and an optional line of help.
-->
<template>
  <div class="fwcc-check">
    <label>
      <input
        type="checkbox"
        :checked="modelValue"
        :disabled="disabled"
        :aria-label="name || undefined"
        @change="$emit('update:modelValue', !modelValue)"
      />
      <span>{{ label }}</span>
    </label>
    <p
      v-if="help"
      class="fwcc-row__help"
    >{{ help }}</p>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  props: {
    modelValue: { type: Boolean, required: true },
    label: { type: String, required: true },
    help: { type: String, default: '' },
    /** for screen readers, where the label alone is only a part of it */
    name: { type: String, default: '' },
    disabled: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
});
</script>

<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  What left the banner because Matomo measures without cookies for good, and the way to have it
  back.
-->
<template>
  <p class="fwcc-note">
    <span
      v-if="$slots.default"
      class="fwcc-note__text"
    ><slot /></span>
    {{ tr('UiStayRemoved', names) }}
    <button
      v-if="canUndo"
      type="button"
      class="fwcc-link"
      @click="$emit('undo')"
    >{{ tr('UiUndo') }}</button>
    <template v-else>{{ tr('UiNoUndo', category) }}</template>
  </p>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { categoryName, serviceName } from './model';
import { tr } from './text';
import { Parted } from './types';

export default defineComponent({
  props: {
    parted: { type: Object as PropType<Parted>, required: true },
    language: { type: String, required: true },
    canUndo: { type: Boolean, required: true },
  },
  emits: ['undo'],
  computed: {
    category(): string {
      return categoryName(this.parted.category, this.language);
    },
    names(): string {
      const names = [serviceName(this.parted.service, this.language)];
      return names.concat(this.parted.isCategoryGone ? this.category : []).join(', ');
    },
  },
  methods: { tr },
});
</script>

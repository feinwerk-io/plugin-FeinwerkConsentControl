<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  A side panel that works on a copy: Apply takes it over, everything else asks first when something
  would be lost.
-->
<template>
  <SidePanel
    :open="open"
    :size="size"
    :title="title"
    :close-label="tr('UiClose')"
    @update:open="requestClose"
  >
    <slot />
    <template #footer>
      <template v-if="asking">
        <p
          class="fwcc-left fwcc-discard"
          role="alert"
        >{{ tr('UiDiscardQuestion') }}</p>
        <button
          type="button"
          class="btn btn-outline"
          @click="$emit('close')"
        >{{ tr('UiDiscard') }}</button>
        <button
          ref="keep"
          type="button"
          class="btn fwci-primary"
          @click="asking = false"
        >{{ tr('UiKeepEditing') }}</button>
      </template>
      <template v-else>
        <slot name="left" />
        <button
          type="button"
          class="btn btn-outline"
          @click="requestClose"
        >{{ tr('UiCancel') }}</button>
        <button
          type="button"
          class="btn fwci-primary"
          @click="$emit('apply')"
        >{{ tr('UiApply') }}</button>
      </template>
    </template>
  </SidePanel>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import SidePanel from './SidePanel.vue';
import { tr } from './text';

export default defineComponent({
  components: { SidePanel },
  props: {
    open: { type: Boolean, required: true },
    title: { type: String, required: true },
    size: { type: String as PropType<'default'|'narrow'>, default: 'default' },
    /** something was entered that closing would lose */
    changed: { type: Boolean, required: true },
  },
  emits: ['close', 'apply'],
  data() {
    return { asking: false };
  },
  watch: {
    open() {
      this.asking = false;
    },
  },
  methods: {
    tr,
    /** A second try to close answers with no: nothing gets lost by a key too many. */
    requestClose() {
      if (!this.changed) {
        this.$emit('close');
        return;
      }
      this.asking = !this.asking;
      if (this.asking) {
        this.$nextTick(() => (this.$refs.keep as HTMLElement | undefined)?.focus());
      }
    },
  },
});
</script>

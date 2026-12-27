<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  Own JavaScript for the moments of a decision. Without the permission it is shown, not changed.
-->
<template>
  <div class="fwcc-code">
    <p
      v-if="!codeDelivered"
      class="fwcc-note is-warn"
    >{{ tr('UiCodeOff') }}</p>
    <p
      v-else-if="!mayEditCode"
      class="fwcc-note"
    >{{ tr('ErrorCodeNotAllowed') }}</p>
    <button
      v-if="!mayEditCode && mayRemoveCode && Object.keys(modelValue).length"
      type="button"
      class="btn btn-outline fwcc-small"
      @click="$emit('update:modelValue', {})"
    >{{ tr('UiRemoveCode') }}</button>
    <FormRow
      v-for="hook in hooks"
      :key="hook"
      v-slot="{ id }"
      :label="tr(`UiHook_${hook}`)"
      :help="tr(`UiHook_${hook}Help`)"
      :path="`${path}.${hook}`"
      wide
    >
      <textarea
        :id="id"
        class="browser-default fwcc-input fwcc-input--code"
        rows="3"
        spellcheck="false"
        :readonly="!mayEditCode"
        :value="modelValue[hook] || ''"
        @input="set(hook, valueOf($event))"
      />
    </FormRow>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import FormRow from './FormRow.vue';
import { HOOKS } from './model';
import { tr, valueOf } from './text';
import { Code } from './types';

export default defineComponent({
  components: { FormRow },
  props: {
    modelValue: { type: Object as PropType<Code>, required: true },
    mayEditCode: { type: Boolean, required: true },
    mayRemoveCode: { type: Boolean, required: true },
    codeDelivered: { type: Boolean, required: true },
    path: { type: String, required: true },
  },
  emits: ['update:modelValue'],
  data() {
    return { hooks: HOOKS };
  },
  methods: {
    tr,
    valueOf,
    set(hook: string, value: string) {
      const code = { ...this.modelValue };
      if (value.trim()) {
        code[hook] = value;
      } else {
        delete code[hook];
      }
      this.$emit('update:modelValue', code);
    },
  },
});
</script>

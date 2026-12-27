<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  The languages of the banner: which there are, which one counts when a page has another one.
-->
<template>
  <SidePanel
    :open="open"
    size="narrow"
    :title="tr('UiManageLanguages')"
    :close-label="tr('UiClose')"
    @update:open="$emit('close')"
  >
    <p
      v-if="error"
      class="fwcc-note is-error"
      role="alert"
    >{{ error }}</p>
    <p>{{ tr('UiLanguagesIntro') }}</p>
    <ul class="fwcc-list">
      <li
        v-for="l in languages"
        :key="l"
      >
        <span class="fwcc-list__main">
          <span class="fwcc-list__name">{{ names[l] || l }}</span>
        </span>
        <span
          v-if="l === config.defaultLanguage"
          class="fwcc-badge"
        >{{ tr('UiDefaultLanguage') }}</span>
        <template v-else>
          <button
            type="button"
            class="fwcc-link"
            :disabled="busy"
            @click="$emit('standard', l)"
          >{{ tr('UiMakeDefault') }}</button>
          <button
            type="button"
            class="fwcc-icon"
            :disabled="busy"
            :title="tr('UiRemoveNamed', names[l] || l)"
            :aria-label="tr('UiRemoveNamed', names[l] || l)"
            @click="$emit('remove', l)"
          ><span
            class="icon-delete"
            aria-hidden="true"
          /></button>
        </template>
      </li>
    </ul>
    <FormRow
      v-slot="{ id }"
      :label="tr('UiAddLanguage')"
      :help="tr('UiAddLanguageHelp')"
      wide
    >
      <span class="fwcc-search">
        <select
          :id="id"
          v-model="added"
          class="browser-default fwcc-input"
        >
          <option value="">{{ tr('UiChoose') }}</option>
          <option
            v-for="l in others"
            :key="l"
            :value="l"
          >{{ names[l] }}</option>
        </select>
        <button
          type="button"
          class="btn btn-outline"
          :disabled="!added || busy"
          @click="add"
        >{{ tr('UiAdd') }}</button>
      </span>
    </FormRow>
  </SidePanel>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import FormRow from './FormRow.vue';
import SidePanel from './SidePanel.vue';
import { tr } from './text';
import { Config } from './types';

export default defineComponent({
  components: { FormRow, SidePanel },
  props: {
    open: { type: Boolean, required: true },
    config: { type: Object as PropType<Config>, required: true },
    languages: { type: Array as PropType<string[]>, required: true },
    names: { type: Object as PropType<Record<string, string>>, required: true },
    busy: { type: Boolean, required: true },
    error: { type: String, default: '' },
  },
  emits: ['close', 'add', 'remove', 'standard'],
  data() {
    return { added: '' };
  },
  computed: {
    others(): string[] {
      return Object.keys(this.names).filter((l) => this.languages.indexOf(l) < 0);
    },
  },
  methods: {
    tr,
    add() {
      this.$emit('add', this.added);
      this.added = '';
    },
  },
});
</script>

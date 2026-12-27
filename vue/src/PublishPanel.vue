<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  The last look before publishing: what is open, what changes, whether visitors are asked again.
-->
<template>
  <SidePanel
    :open="open"
    size="narrow"
    initial-focus="panel"
    :title="tr('UiPublishTitle')"
    :close-label="tr('UiClose')"
    @update:open="$emit('close')"
  >
    <p
      v-if="error"
      class="fwcc-note is-error"
      role="alert"
    >{{ error }}</p>
    <template v-if="stops.length">
      <p>{{ tr('UiPublishStops') }}</p>
      <ul class="fwcc-bullets">
        <li
          v-for="issue in stops"
          :key="issue.path"
        ><button
          type="button"
          class="fwcc-link"
          @click="$emit('go', issue.path)"
        >{{ issue.text }}</button></li>
      </ul>
    </template>
    <template v-else>
      <template v-if="banner.lastVersion">
        <h3>{{ tr('UiPublishChanges', banner.lastVersion) }}</h3>
        <ul
          v-if="shown.length"
          class="fwcc-bullets"
        >
          <li
            v-for="change in shown"
            :key="`${change.code} ${change.name}`"
          >{{ changeText(change) }}</li>
        </ul>
        <p v-else-if="!changes.length">{{ tr('UiNoChanges') }}</p>
        <p
          v-if="banner.newMatomoUrl"
          class="fwcc-note is-warn"
        >{{ tr('UiPublishMoved', banner.matomoUrl, banner.newMatomoUrl) }}</p>
        <p
          v-else-if="replaceCode"
          class="fwcc-note is-warn"
        >{{ tr('UiPublishReplace') }}</p>
        <CheckBox
          v-model="askAgain"
          :label="tr('UiAskAgain')"
          :help="tr(recommended ? 'UiAskAgainYes' : 'UiAskAgainNo')"
        />
      </template>
      <details
        v-if="hints.length"
        class="fwcc-fold"
        :open="!banner.lastVersion"
      >
        <summary>{{ tr('UiIssuesHints', hints.length) }}</summary>
        <ul class="fwcc-bullets">
          <li
            v-for="issue in hints"
            :key="`${issue.path} ${issue.text}`"
          ><button
            type="button"
            class="fwcc-link"
            @click="$emit('go', issue.path)"
          >{{ issue.text }}</button></li>
        </ul>
      </details>
      <FormRow
        v-slot="{ id }"
        :label="tr('UiNoteOptional')"
        wide
      >
        <input
          :id="id"
          v-model="note"
          type="text"
          maxlength="500"
          class="browser-default fwcc-input"
        />
      </FormRow>
    </template>
    <template #footer>
      <CheckBox
        v-if="!stops.length"
        v-model="confirmed"
        class="fwcc-confirm"
        :label="tr('ConfirmationText')"
      />
      <button
        type="button"
        class="btn btn-outline"
        @click="$emit('close')"
      >{{ tr('UiCancel') }}</button>
      <button
        type="button"
        class="btn fwci-primary"
        :disabled="stops.length > 0 || !confirmed || busy"
        @click="$emit('publish', { askAgain: !!banner.lastVersion && askAgain, note })"
      >{{ tr(busy ? 'UiPublishing' : 'UiPublish') }}</button>
    </template>
  </SidePanel>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import CheckBox from './CheckBox.vue';
import FormRow from './FormRow.vue';
import SidePanel from './SidePanel.vue';
import { changeText, tr } from './text';
import { Banner, Change, Issue } from './types';

export default defineComponent({
  components: { CheckBox, FormRow, SidePanel },
  props: {
    open: { type: Boolean, required: true },
    banner: { type: Object as PropType<Banner>, required: true },
    issues: { type: Array as PropType<Issue[]>, required: true },
    changes: { type: Array as PropType<Change[]>, required: true },
    recommended: { type: Boolean, required: true },
    replaceCode: { type: Boolean, required: true },
    busy: { type: Boolean, required: true },
    error: { type: String, default: '' },
  },
  emits: ['close', 'publish', 'go'],
  data() {
    return { askAgain: false, confirmed: false, note: '' };
  },
  computed: {
    stops(): Issue[] {
      return this.issues.filter((i) => i.level !== 'warn');
    },
    /** a new address has a note of its own */
    shown(): Change[] {
      return this.changes.filter((c) => c.code !== 'address');
    },
    hints(): Issue[] {
      return this.issues.filter((i) => i.level === 'warn');
    },
  },
  watch: {
    open: {
      immediate: true,
      handler(open: boolean) {
        if (open) {
          this.askAgain = this.recommended;
          this.confirmed = false;
          this.note = '';
        }
      },
    },
  },
  methods: { tr, changeText },
});
</script>

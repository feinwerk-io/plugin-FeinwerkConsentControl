<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  Matomo's own question dialog for steps that cannot be undone or lose something. Matomo copies the
  texts of the buttons the moment it opens, so it opens after they are in the page; the answer comes
  after it has closed, when its parts are back in their place.
-->
<template>
  <MatomoDialog
    :model-value="open"
    @update:model-value="open = $event"
    @yes="agreed = true"
    @close-end="answer"
  >
    <div class="ui-confirm fwcc-confirm">
      <h2>{{ shown.question }}</h2>
      <p v-if="shown.text">{{ shown.text }}</p>
      <input
        role="yes"
        type="button"
        :value="shown.yes"
      />
      <input
        role="no"
        type="button"
        :value="tr('UiCancel')"
      />
    </div>
  </MatomoDialog>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { MatomoDialog } from 'CoreHome';
import { tr } from './text';

/** how the open question is closed */
let closing: (() => void) | null = null;

/** Closes the open question without a yes. One that fades out counts; false: there is none. */
export function closeQuestion(): boolean {
  if (closing) {
    closing();
  }
  return closing !== null;
}

export default defineComponent({
  components: { MatomoDialog },
  props: {
    /** empty: closed */
    question: { type: String, required: true },
    text: { type: String, default: '' },
    yes: { type: String, required: true },
  },
  emits: ['yes', 'close'],
  data() {
    return { open: false, agreed: false, shown: { question: '', text: '', yes: '' } };
  },
  watch: {
    question(question: string) {
      if (!question) {
        this.open = false;
        return;
      }
      this.agreed = false;
      this.shown = { question, text: this.text, yes: this.yes };
      this.$nextTick(() => {
        this.open = this.question !== '';
        if (this.open) {
          closing = this.shut;
        }
      });
    },
  },
  beforeUnmount() {
    this.forget();
  },
  methods: {
    tr,
    shut() {
      this.open = false;
    },
    forget() {
      if (closing === this.shut) {
        closing = null;
      }
    },
    answer() {
      this.forget();
      const { agreed } = this;
      this.agreed = false;
      this.$emit(agreed ? 'yes' : 'close');
    },
  },
});
</script>

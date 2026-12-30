<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  Code to copy, with a button that says when it is done. The slot shows it in another way.
-->
<template>
  <div class="fwcc-copy">
    <pre
      class="fwcc-copy__code"
      tabindex="0"
      :aria-label="label"
    ><code :lang="language || undefined"><slot>{{ code }}</slot></code></pre>
    <button
      type="button"
      class="btn btn-outline fwcc-copy__button"
      :disabled="disabled"
      @click="copy"
    >{{ tr(done ? 'UiCopied' : 'UiCopy') }}</button>
    <span
      class="fwcc-sr"
      role="status"
    >{{ done ? tr('UiCopied') : '' }}</span>
    <p
      v-if="failed"
      class="fwcc-row__problem"
      role="alert"
    >{{ tr('UiCopyFailed') }}</p>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { copyText } from './clipboard';
import { tr } from './text';

export default defineComponent({
  props: {
    code: { type: String, required: true },
    label: { type: String, required: true },
    /** of a text in words, where it is not the one of the page */
    language: { type: String, default: '' },
    disabled: { type: Boolean, default: false },
  },
  data() {
    return { done: false, failed: false };
  },
  methods: {
    tr,
    async copy() {
      const copied = await copyText(this.code);
      this.done = copied;
      this.failed = !copied;
      window.setTimeout(() => { this.done = false; }, 2500);
    },
  },
});
</script>

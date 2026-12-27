<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  Code to copy, with a button that says when it is done.
-->
<template>
  <div class="fwcc-copy">
    <pre
      class="fwcc-copy__code"
      tabindex="0"
      :aria-label="label"
    ><code>{{ code }}</code></pre>
    <button
      type="button"
      class="btn btn-outline fwcc-copy__button"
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
import { tr } from './text';

export default defineComponent({
  props: {
    code: { type: String, required: true },
    label: { type: String, required: true },
  },
  data() {
    return { done: false, failed: false };
  },
  methods: {
    tr,
    async copy() {
      let copied = true;
      try {
        await navigator.clipboard.writeText(this.code);
      } catch (e) {
        // no clipboard on http pages or without the permission: the old way
        const field = document.createElement('textarea');
        field.value = this.code;
        field.style.position = 'fixed';
        document.body.appendChild(field);
        field.select();
        copied = document.execCommand('copy');
        field.remove();
      }
      this.done = copied;
      this.failed = !copied;
      window.setTimeout(() => { this.done = false; }, 2500);
    },
  },
});
</script>

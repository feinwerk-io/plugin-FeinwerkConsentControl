<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  What is left before publishing: one line, unfolded on demand; every entry leads to its field.
-->
<template>
  <div
    class="fwcc-issues"
    :class="{ 'has-stops': stops.length > 0 }"
  >
    <p
      v-if="!issues.length"
      class="fwcc-issues__line"
      role="status"
    ><span
      class="icon-ok"
      aria-hidden="true"
    /> {{ tr('UiNoIssues') }}</p>
    <template v-else>
      <button
        type="button"
        class="fwcc-issues__line"
        :aria-expanded="open ? 'true' : 'false'"
        @click="open = !open"
      >
        <span
          :class="stops.length ? 'icon-warning' : 'icon-info'"
          aria-hidden="true"
        />
        <span>{{ summary }}</span>
        <span
          class="fwcc-issues__toggle"
        >{{ tr(open ? 'UiHide' : 'UiShow') }}</span>
      </button>
      <ul v-if="open">
        <li
          v-for="issue in issues"
          :key="`${issue.path} ${issue.text}`"
          :class="`is-${issue.level}`"
        >
          <button
            type="button"
            class="fwcc-link"
            @click="$emit('go', issue.path)"
          >{{ issue.text }}</button>
        </li>
      </ul>
    </template>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { tr } from './text';
import { Issue } from './types';

export default defineComponent({
  props: {
    issues: { type: Array as PropType<Issue[]>, required: true },
  },
  emits: ['go'],
  data() {
    return { open: false };
  },
  computed: {
    stops(): Issue[] {
      return this.issues.filter((i) => i.level !== 'warn');
    },
    summary(): string {
      const stops = this.stops.length;
      const hints = this.issues.length - stops;
      if (!stops) {
        return tr('UiIssuesHints', hints);
      }
      return hints ? tr('UiIssuesBoth', stops, hints) : tr('UiIssuesStops', stops);
    },
  },
  methods: { tr },
});
</script>

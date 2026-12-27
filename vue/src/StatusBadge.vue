<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  Whether a banner is on the website: live, live with unpublished changes, or a draft.
-->
<template>
  <span
    class="fwcc-badge"
    :class="{ 'is-live': banner.liveVersion > 0 }"
  >{{ text }}</span>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { tr } from './text';
import { BannerSummary } from './types';

export default defineComponent({
  props: {
    banner: { type: Object as PropType<BannerSummary>, required: true },
  },
  computed: {
    text(): string {
      if (!this.banner.liveVersion) {
        return tr('UiStatusDraft');
      }
      const changed = this.banner.hasChanges ? 'UiStatusChanged' : 'UiStatusLive';
      return tr(this.banner.newMatomoUrl ? 'UiStatusMoved' : changed, this.banner.liveVersion);
    },
  },
});
</script>

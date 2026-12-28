<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  The page of Matomo where a superuser sets something up; everybody else reads who can.
-->
<template>
  <a
    v-if="page.url"
    :href="page.url"
    target="_blank"
    rel="noreferrer noopener"
  >{{ page.name }}</a>
  <span v-else>{{ tr('UiNeedSuperuser', page.name) }}</span>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { tr } from './text';
import { MatomoPage } from './types';

export default defineComponent({
  props: {
    page: { type: Object as PropType<MatomoPage>, required: true },
  },
  methods: { tr },
});
</script>

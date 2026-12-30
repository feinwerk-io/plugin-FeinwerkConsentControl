<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  Picks a service: one of the templates or an own one.
-->
<template>
  <SidePanel
    :open="open"
    size="narrow"
    :title="tr('UiAddService')"
    :close-label="tr('UiClose')"
    @update:open="$emit('close')"
  >
    <p>{{ tr('UiTemplatesIntro') }}</p>
    <input
      v-model="search"
      type="search"
      class="browser-default fwcc-input"
      :placeholder="tr('UiSearchService')"
      :aria-label="tr('UiSearchService')"
    />
    <ul
      v-if="found.length"
      class="fwcc-list fwcc-list--pick"
    >
      <li
        v-for="template in found"
        :key="template.id"
      >
        <button
          type="button"
          class="fwcc-list__main"
          :disabled="used.indexOf(template.id) >= 0"
          @click="$emit('pick', template)"
        >
          <span class="fwcc-list__name">{{ serviceName(template, language) }}</span>
          <span class="fwcc-list__more">{{
            used.indexOf(template.id) >= 0 ? tr('UiAlreadyThere') : about(template) }}</span>
        </button>
      </li>
    </ul>
    <p
      v-else
      class="fwcc-nothing"
    >{{ tr('UiNothingFound') }}</p>
    <ReportLink
      place="services"
      topic="service"
      :detail="search"
    />
    <template #footer>
      <button
        type="button"
        class="btn btn-outline"
        @click="$emit('pick', null)"
      >{{ tr('UiOwnService') }}</button>
    </template>
  </SidePanel>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import ReportLink from './ReportLink.vue';
import SidePanel from './SidePanel.vue';
import { categoryName, serviceName } from './model';
import { tr } from './text';
import { Category, Service } from './types';

export default defineComponent({
  components: { ReportLink, SidePanel },
  props: {
    open: { type: Boolean, required: true },
    templates: { type: Array as PropType<Service[]>, required: true },
    /** the categories a service can go to */
    categories: { type: Array as PropType<Category[]>, required: true },
    used: { type: Array as PropType<string[]>, required: true },
    language: { type: String, required: true },
  },
  emits: ['close', 'pick'],
  data() {
    return { search: '' };
  },
  computed: {
    found(): Service[] {
      const words = this.search.trim().toLowerCase();
      return this.templates.filter((t) => `${serviceName(t, this.language)} ${t.provider}`
        .toLowerCase().indexOf(words) >= 0);
    },
  },
  watch: {
    open() {
      this.search = '';
    },
  },
  methods: {
    tr,
    serviceName,
    /** who provides it and the category it goes to */
    about(template: Service): string {
      const category = this.categories.find((c) => c.id === template.category);
      return [template.provider, category ? categoryName(category, this.language) : '']
        .filter(Boolean).join(' · ');
    },
  },
});
</script>

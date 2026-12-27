<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  The services of the banner by category: what visitors decide about.
-->
<template>
  <div class="fwcc-tab">
    <div class="fwcc-lead">
      <p>{{ tr('UiServicesIntro') }}</p>
      <button
        type="button"
        class="btn btn-outline fwcc-add"
        @click="$emit('add')"
      >{{ tr('UiAddService') }}</button>
    </div>
    <section
      v-for="(category, index) in config.categories"
      :key="category.id"
      class="fwcc-group"
    >
      <header class="fwcc-group__head">
        <h3>{{ categoryName(category, language) }}</h3>
        <span
          v-if="category.required"
          class="fwcc-badge"
        >{{ tr('UiAlwaysOn') }}</span>
        <button
          type="button"
          class="fwcc-link"
          @click="$emit('category', index)"
        >{{ tr('UiEditCategory') }}</button>
      </header>
      <ul
        v-if="servicesOf(category.id).length"
        class="fwcc-list"
      >
        <li
          v-for="entry in servicesOf(category.id)"
          :key="entry.index"
        >
          <button
            type="button"
            class="fwcc-list__main"
            @click="$emit('service', entry.index)"
          >
            <span class="fwcc-list__name">{{ serviceName(entry.service, language) }}</span>
            <span class="fwcc-list__more">{{ entry.service.provider || tr('UiNoProvider') }}</span>
          </button>
          <span
            v-if="stops(entry.index).length"
            class="fwcc-badge is-error"
          >{{ tr('UiIssuesToDo', stops(entry.index).length) }}</span>
          <span
            v-else-if="problems(entry.index).length"
            class="fwcc-badge is-warn"
          >{{ tr('UiIssuesHints', problems(entry.index).length) }}</span>
          <button
            type="button"
            class="fwcc-icon"
            :title="tr('UiRemoveNamed', serviceName(entry.service, language))"
            :aria-label="tr('UiRemoveNamed', serviceName(entry.service, language))"
            @click="$emit('remove', entry.index)"
          ><span
            class="icon-delete"
            aria-hidden="true"
          /></button>
        </li>
      </ul>
      <p
        v-else
        class="fwcc-empty"
      >{{ tr(category.required ? 'UiNoServicesRequired' : 'UiNoServices') }}</p>
    </section>
    <button
      type="button"
      class="fwcc-link fwcc-add"
      @click="$emit('category', -1)"
    >{{ tr('UiAddCategory') }}</button>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { categoryName, serviceName } from './model';
import { tr } from './text';
import { Config, Issue, Service } from './types';

export default defineComponent({
  props: {
    config: { type: Object as PropType<Config>, required: true },
    language: { type: String, required: true },
    issues: { type: Array as PropType<Issue[]>, required: true },
  },
  emits: ['service', 'category', 'add', 'remove'],
  methods: {
    tr,
    categoryName,
    serviceName,
    servicesOf(id: string): { service: Service; index: number }[] {
      return this.config.services
        .map((service, index) => ({ service, index }))
        .filter((entry) => entry.service.category === id);
    },
    problems(index: number): Issue[] {
      return this.issues.filter((i) => i.path.indexOf(`services.${index}.`) === 0);
    },
    /** what has to be done before the banner can be published */
    stops(index: number): Issue[] {
      return this.problems(index).filter((i) => i.level !== 'warn');
    },
  },
});
</script>

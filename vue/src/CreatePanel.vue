<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  A new banner: name, languages, who runs the website. Everything else starts with the template.
-->
<template>
  <SidePanel
    :open="open"
    size="narrow"
    :title="tr('UiCreate')"
    :close-label="tr('UiClose')"
    @update:open="$emit('close', !!unheard)"
  >
    <p
      v-if="error"
      class="fwcc-note is-error"
      role="alert"
    >{{ error }}</p>
    <FormRow
      v-slot="{ id }"
      :label="tr('UiBannerName')"
      wide
    >
      <input
        :id="id"
        v-model="name"
        type="text"
        maxlength="100"
        class="browser-default fwcc-input"
      />
    </FormRow>
    <FormRow
      v-slot="{ id }"
      :label="tr('UiOperator')"
      :help="tr('UiOperatorHelp')"
      wide
    >
      <input
        :id="id"
        v-model="operator"
        type="text"
        maxlength="200"
        class="browser-default fwcc-input"
      />
    </FormRow>
    <FormRow
      v-for="(_, link) in links"
      :key="link"
      v-slot="{ id }"
      :label="tr(`UiText_${link}`)"
      :error="wrong[link]"
      wide
    >
      <input
        :id="id"
        v-model.trim="links[link]"
        type="url"
        placeholder="https://"
        class="browser-default fwcc-input"
      />
    </FormRow>
    <FormRow
      :label="tr('UiLanguages')"
      :help="tr('UiLanguagesHelp')"
      group
      wide
    >
      <CheckBox
        v-for="l in ready"
        :key="l"
        :model-value="chosen.indexOf(l) >= 0"
        :label="names[l] || l"
        @update:model-value="toggle(l, $event)"
      />
    </FormRow>
    <template #footer>
      <button
        type="button"
        class="btn btn-outline"
        @click="$emit('close', !!unheard)"
      >{{ tr('UiCancel') }}</button>
      <button
        type="button"
        class="btn fwci-primary"
        :disabled="busy || !name.trim() || !chosen.length"
        @click="create"
      >{{ tr('UiCreate') }}</button>
    </template>
  </SidePanel>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import CheckBox from './CheckBox.vue';
import FormRow from './FormRow.vue';
import SidePanel from './SidePanel.vue';
import { api } from './api';
import { freeName, isLink } from './model';
import { errorText, isUnanswered, tr } from './text';
import { Banner } from './types';

/** languages with ready texts; more can be added in the editor */
const READY = ['de', 'en', 'fr', 'es', 'it'];

export default defineComponent({
  components: { CheckBox, FormRow, SidePanel },
  props: {
    open: { type: Boolean, required: true },
    idSite: { type: Number, required: true },
    siteName: { type: String, required: true },
    /** names of the banners this website has already */
    taken: { type: Array as PropType<string[]>, required: true },
    language: { type: String, required: true },
    names: { type: Object as PropType<Record<string, string>>, required: true },
  },
  emits: ['close', 'created'],
  data() {
    return {
      ready: READY,
      name: '',
      operator: '',
      links: { privacyUrl: '', imprintUrl: '' } as Record<string, string>,
      /** what is wrong with a link, until the next try */
      wrong: {} as Record<string, string>,
      chosen: [] as string[],
      busy: false,
      error: '',
      /** what was sent without hearing an answer: the banner may be there */
      unheard: '',
    };
  },
  watch: {
    open: {
      immediate: true,
      handler(open: boolean) {
        if (open) {
          this.name = freeName(this.siteName, this.taken);
          this.operator = '';
          this.links = { privacyUrl: '', imprintUrl: '' };
          this.wrong = {};
          this.chosen = [READY.indexOf(this.language) >= 0 ? this.language : 'en'];
          this.error = '';
          this.unheard = '';
        }
      },
    },
  },
  methods: {
    tr,
    /** The banner of the click before this one, when only the answer got lost. */
    async found(name: string): Promise<Banner | null> {
      const known = this.taken.indexOf(name) >= 0 ? undefined
        : (await api.banners(this.idSite)).find((b) => b.name === name);
      if (!known) {
        return null;
      }
      const banner = await api.banner(this.idSite, known.idBanner);
      const { operator, texts } = banner.config;
      const { privacyUrl, imprintUrl } = this.links;
      // somebody else may have used the same name: theirs is another one, or already in work
      const isOwn = banner.draftRevision === 1 && !banner.lastVersion
        && operator === this.operator.trim()
        && Object.keys(texts).sort().join() === [...this.chosen].sort().join()
        && Object.values(texts).every((t) => t.privacyUrl === privacyUrl.trim()
          && t.imprintUrl === imprintUrl.trim());
      return isOwn ? banner : null;
    },
    toggle(language: string, on: boolean) {
      this.chosen = this.chosen.filter((l) => l !== language).concat(on ? [language] : []);
    },
    async create() {
      this.wrong = {};
      Object.keys(this.links).filter((name) => this.links[name] && !isLink(this.links[name]))
        .forEach((name) => { this.wrong[name] = tr('Rule_link', 'https://'); });
      if (Object.keys(this.wrong).length) {
        this.$nextTick(() => document
          .querySelector<HTMLElement>('.fwcc-sidepanel [aria-invalid="true"]')?.focus());
        return;
      }
      this.busy = true;
      this.error = '';
      const name = this.name.trim();
      const owner = {
        operator: this.operator,
        privacyUrl: this.links.privacyUrl,
        imprintUrl: this.links.imprintUrl,
      };
      const sent = JSON.stringify([name, this.chosen, owner]);
      try {
        const banner = (this.unheard === sent && await this.found(name))
          || await api.create(this.idSite, name, this.chosen, owner);
        this.$emit('created', banner);
      } catch (e) {
        this.error = errorText(e);
        this.unheard = isUnanswered(e) ? sent : '';
      }
      this.busy = false;
    },
  },
});
</script>

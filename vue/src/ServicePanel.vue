<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  One service: what visitors read about it, what it stores, and behind a fold how it starts. Works
  on a copy until "Apply".
-->
<template>
  <EditPanel
    :open="service !== null"
    :title="title"
    :changed="changed"
    @close="$emit('close')"
    @apply="apply"
  >
    <template v-if="copy">
      <p
        v-if="copy.template"
        class="fwcc-note"
      >{{ tr('UiTemplateNote') }}</p>
      <p
        v-if="signal"
        class="fwcc-note"
      >{{ tr(signal) }}</p>
      <LanguageTabs
        v-if="languages.length > 1"
        v-model="shown"
        :languages="languages"
        :names="names"
      />
      <div class="fwcc-grid">
        <FormRow
          v-slot="{ id }"
          :label="tr('UiServiceName')"
          :path="textPath('name')"
        >
          <input
            :id="id"
            v-model="texts.name"
            type="text"
            maxlength="120"
            class="browser-default fwcc-input"
          />
        </FormRow>
        <FormRow
          v-slot="{ id }"
          :label="tr('UiCategory')"
          :path="`services.${index}.category`"
        >
          <select
            :id="id"
            v-model="copy.category"
            class="browser-default fwcc-input"
          >
            <option
              v-for="category in categories"
              :key="category.id"
              :value="category.id"
            >{{ isNew(category) ? tr('UiNewCategory', categoryName(category, shown))
              : categoryName(category, shown) }}</option>
          </select>
        </FormRow>
        <FormRow
          v-slot="{ id }"
          :label="tr('UiPurpose')"
          :help="tr('UiPurposeHelp')"
          :path="textPath('purpose')"
          wide
        >
          <textarea
            :id="id"
            v-model="texts.purpose"
            rows="3"
            class="browser-default fwcc-input"
          />
        </FormRow>
        <FormRow
          v-slot="{ id }"
          :label="tr('UiProvider')"
          :path="`services.${index}.provider`"
        >
          <input
            :id="id"
            v-model="copy.provider"
            type="text"
            class="browser-default fwcc-input"
          />
        </FormRow>
        <FormRow
          v-slot="{ id }"
          :label="tr('UiAddress')"
          :path="`services.${index}.address`"
        >
          <input
            :id="id"
            v-model="copy.address"
            type="text"
            class="browser-default fwcc-input"
          />
        </FormRow>
        <FormRow
          v-slot="{ id }"
          :label="tr('UiCountries')"
          :help="tr('UiCountriesHelp')"
          :path="`services.${index}.countries`"
        >
          <input
            :id="id"
            v-model="countries"
            type="text"
            class="browser-default fwcc-input"
          />
        </FormRow>
        <FormRow
          v-slot="{ id }"
          :label="tr('UiServicePrivacyUrl')"
          :path="`services.${index}.privacyUrl`"
        >
          <input
            :id="id"
            v-model.trim="copy.privacyUrl"
            type="url"
            placeholder="https://"
            class="browser-default fwcc-input"
          />
        </FormRow>
        <FormRow
          v-for="name in ['retention', 'recipients', 'transfer', 'intro']"
          :key="name"
          v-slot="{ id }"
          :label="tr(`UiService_${name}`)"
          :help="tr(`UiService_${name}Help`)"
          :path="textPath(name)"
          wide
        >
          <textarea
            :id="id"
            v-model="texts[name]"
            rows="2"
            class="browser-default fwcc-input"
          />
        </FormRow>
      </div>
      <CheckBox
        v-model="copy.profiles"
        :label="tr('UiProfiles')"
        :help="tr('UiProfilesHelp')"
      />

      <h3>{{ tr('UiStorage') }}</h3>
      <FormRow
        class="fwcc-storagerow"
        :help="tr('UiStorageHelp')"
        :path="`services.${index}.storage`"
        group
        wide
      >
        <table
          v-if="copy.storage.length"
          class="entityTable fwcc-storage"
        >
          <thead>
            <tr>
              <th
                v-for="column in ['Type', 'Match', 'Name', 'Domain', 'Duration']"
                :key="column"
              >{{ tr(`UiStorage${column}`) }}</th>
              <th><span class="fwcc-sr">{{ tr('UiRemove') }}</span></th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(entry, i) in copy.storage"
              :key="i"
            >
              <td :data-label="tr('UiStorageType')">
                <select
                  v-model="entry.type"
                  class="browser-default fwcc-input"
                  :aria-label="tr('UiStorageType')"
                >
                  <option
                    v-for="type in ['cookie', 'local', 'session', 'indexeddb']"
                    :key="type"
                    :value="type"
                  >{{ tr(`UiStorage_${type}`) }}</option>
                </select>
              </td>
              <td :data-label="tr('UiStorageMatch')">
                <select
                  v-model="entry.match"
                  class="browser-default fwcc-input"
                  :aria-label="tr('UiStorageMatch')"
                >
                  <option
                    v-for="match in ['exact', 'wildcard', 'regex']"
                    :key="match"
                    :value="match"
                  >{{ tr(`UiMatch_${match}`) }}</option>
                </select>
              </td>
              <td :data-label="tr('UiStorageName')">
                <input
                  v-model.trim="entry.name"
                  type="text"
                  class="browser-default fwcc-input"
                  :aria-label="tr('UiStorageName')"
                />
              </td>
              <td :data-label="tr('UiStorageDomain')">
                <input
                  v-model.trim="entry.domain"
                  type="text"
                  class="browser-default fwcc-input"
                  :aria-label="tr('UiStorageDomain')"
                />
              </td>
              <td :data-label="tr('UiStorageDuration')">
                <input
                  v-model.trim="entry.duration"
                  type="text"
                  size="6"
                  placeholder="13mo"
                  class="browser-default fwcc-input"
                  :aria-label="tr('UiStorageDuration')"
                />
              </td>
              <td>
                <button
                  type="button"
                  class="fwcc-icon"
                  :title="tr('UiRemoveNamed', entry.name)"
                  :aria-label="tr('UiRemoveNamed', entry.name)"
                  @click="copy.storage.splice(i, 1)"
                ><span
                  class="icon-delete"
                  aria-hidden="true"
                /></button>
              </td>
            </tr>
          </tbody>
        </table>
      </FormRow>
      <button
        type="button"
        class="btn btn-outline fwcc-small"
        @click="addStorage"
      >{{ tr('UiAddEntry') }}</button>

      <details
        ref="fold"
        class="fwcc-fold"
      >
        <summary>{{ tr('UiStarting') }}</summary>
        <FormRow
          v-slot="{ id }"
          :label="tr('UiIdentifier')"
          :help="tr('UiIdentifierHelp')"
          :path="`services.${index}.id`"
          :error="idError"
        >
          <input
            :id="id"
            ref="identifier"
            v-model.trim="copy.id"
            type="text"
            maxlength="32"
            :readonly="fixed"
            :placeholder="suggestedId"
            class="browser-default fwcc-input"
          />
        </FormRow>
        <FormRow
          v-slot="{ id }"
          :label="tr('UiScripts')"
          :help="tr('UiScriptsHelp')"
          :path="`services.${index}.scripts`"
          wide
        >
          <textarea
            :id="id"
            v-model="scripts"
            rows="2"
            spellcheck="false"
            :readonly="!mayEditCode"
            class="browser-default fwcc-input fwcc-input--code"
          />
        </FormRow>
        <FormRow
          v-if="others.length"
          :label="tr('UiDependsOn')"
          :help="tr('UiDependsOnHelp')"
          :path="`services.${index}.dependsOn`"
          group
          wide
        >
          <CheckBox
            v-for="other in others"
            :key="other.id"
            :model-value="copy.dependsOn.indexOf(other.id) >= 0"
            :label="serviceName(other, shown)"
            @update:model-value="depend(other.id, $event)"
          />
        </FormRow>
        <FormRow
          v-slot="{ id }"
          :label="tr('UiPriority')"
          :help="tr('UiPriorityHelp')"
          :path="`services.${index}.priority`"
        >
          <input
            :id="id"
            v-model.number="copy.priority"
            type="number"
            min="0"
            max="1000"
            class="browser-default fwcc-input"
          />
        </FormRow>
        <CheckBox
          v-model="copy.reloadOnRevoke"
          :label="tr('UiReload')"
          :help="tr('UiReloadHelp')"
        />
        <h4>{{ tr('UiOwnCode') }}</h4>
        <CodeFields
          v-model="copy.code"
          :may-edit-code="mayEditCode"
          :may-remove-code="mayRemoveCode"
          :code-delivered="codeDelivered"
          :path="`services.${index}.code`"
        />
      </details>
    </template>
  </EditPanel>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import CheckBox from './CheckBox.vue';
import CodeFields from './CodeFields.vue';
import EditPanel from './EditPanel.vue';
import FormRow from './FormRow.vue';
import LanguageTabs from './LanguageTabs.vue';
import {
  categoryName, clone, emptyServiceTexts, emptyStorage, idRule, newId, serviceName,
} from './model';
import { countryCodes, countryNames } from './countries';
import { tr } from './text';
import { Category, Config, Service } from './types';

export default defineComponent({
  components: {
    CheckBox, CodeFields, EditPanel, FormRow, LanguageTabs,
  },
  props: {
    config: { type: Object as PropType<Config>, required: true },
    /** those of the banner and the known ones it could get */
    categories: { type: Array as PropType<Category[]>, required: true },
    /** null: the panel is closed */
    service: { type: Object as PropType<Service | null>, default: null },
    /** place in the configuration, -1 for a new service */
    index: { type: Number, required: true },
    /** the identifier has been saved: scripts on the website may use it */
    fixed: { type: Boolean, required: true },
    language: { type: String, required: true },
    /** the language of the page, for the names of countries */
    uiLanguage: { type: String, required: true },
    languages: { type: Array as PropType<string[]>, required: true },
    names: { type: Object as PropType<Record<string, string>>, required: true },
    mayEditCode: { type: Boolean, required: true },
    mayRemoveCode: { type: Boolean, required: true },
    codeDelivered: { type: Boolean, required: true },
  },
  emits: ['close', 'apply', 'changed'],
  data() {
    return {
      copy: null as Service | null,
      shown: this.language,
      countries: '',
      scripts: '',
      /** what the panel held when it opened */
      before: '',
      idError: '',
    };
  },
  computed: {
    entered(): string {
      return JSON.stringify([this.copy, this.countries, this.scripts]);
    },
    changed(): boolean {
      return this.copy !== null && this.entered !== this.before;
    },
    title(): string {
      if (this.index < 0) {
        return tr('UiAddService');
      }
      return this.service ? serviceName(this.service, this.language) : '';
    },
    texts(): Record<string, string> {
      return this.copy ? this.copy.texts[this.shown] : emptyServiceTexts();
    },
    /** what the banner tells the script of this service by itself */
    signal(): string {
      const { copy } = this;
      const category = this.categories.find((c) => copy && c.id === copy.category);
      if (!copy || !category || category.required) {
        return ''; // nobody is asked, so there is nothing to tell
      }
      const template = copy.template.split(':')[0];
      if (template === 'microsoft-ads-uet') {
        return 'UiSignalUet';
      }
      return template === 'microsoft-clarity' ? 'UiSignalClarity' : '';
    },
    others(): Service[] {
      return this.config.services.filter((_, i) => i !== this.index);
    },
    suggestedId(): string {
      const name = this.copy ? serviceName(this.copy, this.config.defaultLanguage) : '';
      return newId(name, this.config, 'service');
    },
  },
  watch: {
    service: {
      immediate: true,
      handler(service: Service | null) {
        this.copy = service ? clone(service) : null;
        this.shown = this.language;
        this.countries = service ? countryNames(service.countries, this.uiLanguage) : '';
        this.scripts = service ? service.scripts.join('\n') : '';
        this.before = this.entered;
        this.idError = '';
      },
    },
    changed(changed: boolean) {
      this.$emit('changed', changed);
    },
    'copy.id': function forgetError() {
      this.idError = '';
    },
  },
  methods: {
    tr,
    categoryName,
    serviceName,
    textPath(name: string): string {
      return `services.${this.index}.texts.${this.shown}.${name}`;
    },
    isNew(category: Category): boolean {
      return this.config.categories.indexOf(category) < 0;
    },
    addStorage() {
      if (this.copy) {
        this.copy.storage.push(emptyStorage());
      }
    },
    depend(id: string, on: boolean) {
      if (this.copy) {
        this.copy.dependsOn = this.copy.dependsOn.filter((o) => o !== id).concat(on ? [id] : []);
      }
    },
    apply() {
      if (!this.copy) {
        return;
      }
      const result = clone(this.copy);
      result.id = result.id || this.suggestedId;
      const broken = this.fixed ? '' : idRule(result.id, this.config, 'services', this.index);
      if (broken) {
        this.idError = tr(`Rule_${broken}`);
        (this.$refs.fold as HTMLDetailsElement).open = true;
        this.$nextTick(() => (this.$refs.identifier as HTMLElement).focus());
        return;
      }
      result.countries = countryCodes(this.countries, this.uiLanguage);
      result.scripts = this.scripts.split(/\s+/).filter(Boolean);
      result.storage = result.storage.filter((entry) => entry.name);
      if (typeof result.priority !== 'number') {
        result.priority = 100;
      }
      this.$emit('apply', result);
    },
  },
});
</script>

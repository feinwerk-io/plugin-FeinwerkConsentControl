<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  A category: its name and description in every language, always on or by choice.
-->
<template>
  <EditPanel
    :open="category !== null"
    size="narrow"
    :title="tr(index < 0 ? 'UiAddCategory' : 'UiEditCategory')"
    :changed="changed"
    @close="$emit('close')"
    @apply="apply"
  >
    <template v-if="copy">
      <template
        v-for="l in languages"
        :key="l"
      >
        <h3 v-if="languages.length > 1">{{ names[l] || l }}</h3>
        <FormRow
          v-slot="{ id }"
          :label="tr('UiCategoryTitle')"
          :path="`categories.${index}.texts.${l}.title`"
          wide
        >
          <input
            :id="id"
            v-model="copy.texts[l].title"
            type="text"
            maxlength="120"
            class="browser-default fwcc-input"
          />
        </FormRow>
        <FormRow
          v-slot="{ id }"
          :label="tr('UiCategoryDescription')"
          :path="`categories.${index}.texts.${l}.description`"
          wide
        >
          <textarea
            :id="id"
            v-model="copy.texts[l].description"
            rows="3"
            class="browser-default fwcc-input"
          />
        </FormRow>
      </template>
      <CheckBox
        v-model="copy.required"
        :label="tr('UiCategoryRequired')"
        :help="tr('UiCategoryRequiredHelp')"
      />
      <details
        ref="fold"
        class="fwcc-fold"
      >
        <summary>{{ tr('UiOwnCode') }}</summary>
        <FormRow
          v-slot="{ id }"
          :label="tr('UiIdentifier')"
          :help="tr('UiIdentifierHelp')"
          :path="`categories.${index}.id`"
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
        <CodeFields
          v-model="copy.code"
          :may-edit-code="mayEditCode"
          :may-remove-code="mayRemoveCode"
          :code-delivered="codeDelivered"
          :path="`categories.${index}.code`"
        />
      </details>
      <p
        v-if="index >= 0 && hasServices"
        class="fwcc-row__help"
      >{{ tr('UiCategoryHasServices') }}</p>
    </template>
    <template #left>
      <button
        v-if="index >= 0"
        type="button"
        class="btn btn-outline fwcc-left"
        :disabled="hasServices"
        @click="$emit('remove', category ? category.id : '')"
      >{{ tr('UiRemove') }}</button>
    </template>
  </EditPanel>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import CheckBox from './CheckBox.vue';
import CodeFields from './CodeFields.vue';
import EditPanel from './EditPanel.vue';
import FormRow from './FormRow.vue';
import {
  categoryName, clone, idRule, newId,
} from './model';
import { tr } from './text';
import { Category, Config } from './types';

export default defineComponent({
  components: {
    CheckBox, CodeFields, EditPanel, FormRow,
  },
  props: {
    config: { type: Object as PropType<Config>, required: true },
    category: { type: Object as PropType<Category | null>, default: null },
    index: { type: Number, required: true },
    /** the identifier has been saved: scripts on the website may use it */
    fixed: { type: Boolean, required: true },
    languages: { type: Array as PropType<string[]>, required: true },
    names: { type: Object as PropType<Record<string, string>>, required: true },
    mayEditCode: { type: Boolean, required: true },
    mayRemoveCode: { type: Boolean, required: true },
    codeDelivered: { type: Boolean, required: true },
  },
  emits: ['close', 'apply', 'remove', 'changed'],
  data() {
    return { copy: null as Category | null, before: '', idError: '' };
  },
  computed: {
    changed(): boolean {
      return this.copy !== null && JSON.stringify(this.copy) !== this.before;
    },
    hasServices(): boolean {
      const { category } = this;
      return !!category && this.config.services.some((s) => s.category === category.id);
    },
    suggestedId(): string {
      const name = this.copy ? categoryName(this.copy, this.config.defaultLanguage) : '';
      return newId(name, this.config, 'category');
    },
  },
  watch: {
    category: {
      immediate: true,
      handler(category: Category | null) {
        this.copy = category ? clone(category) : null;
        this.before = JSON.stringify(this.copy);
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
    apply() {
      if (!this.copy) {
        return;
      }
      const id = this.copy.id || this.suggestedId;
      const broken = this.fixed ? '' : idRule(id, this.config, 'categories', this.index);
      if (broken) {
        this.idError = tr(`Rule_${broken}`);
        (this.$refs.fold as HTMLDetailsElement).open = true;
        this.$nextTick(() => (this.$refs.identifier as HTMLElement).focus());
        return;
      }
      this.$emit('apply', { ...clone(this.copy), id });
    },
  },
});
</script>

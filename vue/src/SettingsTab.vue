<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  When the banner asks and what happens with a choice: how long it counts, what Google learns,
  what is recorded.
-->
<template>
  <div class="fwcc-tab">
    <section>
      <h3>{{ tr('UiAskTitle') }}</h3>
      <FormRow
        :label="tr('UiOpens')"
        :help="tr(`UiOpens_${opens}Help`)"
        path="behaviour.opens"
        wide
      >
        <template #default="{ id }">
          <select
            :id="id"
            v-model="opens"
            class="browser-default fwcc-input"
          >
            <option
              v-for="when in ['visit', 'later', 'never']"
              :key="when"
              :value="when"
            >{{ tr(`UiOpens_${when}`) }}</option>
          </select>
        </template>
        <template #more>
          <OpenTriggers
            v-if="opens === 'later'"
            :behaviour="draft.behaviour"
          />
        </template>
      </FormRow>
      <div
        ref="stay"
        class="fwcc-place"
        role="status"
        tabindex="-1"
      >
        <p
          v-if="opens === 'never' && isWaiting"
          class="fwcc-note is-warn"
        >{{ tr('Hint_quietMatomo') }}
          <span class="fwcc-note__ways">
            <button
              type="button"
              class="btn btn-outline"
              @click="stay"
            >{{ tr('UiStay') }}</button>
            <button
              type="button"
              class="fwcc-link"
              @click="$emit('matomo')"
            >{{ tr('UiStayOther') }}</button>
          </span>
        </p>
        <StayNote
          v-else-if="parted && isGone && config.matomo.mode === 'cookieless'"
          :parted="parted"
          :language="language"
          :can-undo="canUndo"
          @undo="undo"
        >{{ tr('Hint_matomoAlways') }}</StayNote>
      </div>
    </section>
    <section>
      <h3>{{ tr('UiChoiceTitle') }}</h3>
      <div class="fwcc-grid">
        <FormRow
          v-for="name in days"
          :key="name"
          v-slot="{ id }"
          :label="tr(`UiBehaviour_${name}`)"
          :help="tr(`UiBehaviour_${name}Help`)"
          :path="`behaviour.${name}`"
        >
          <input
            :id="id"
            v-model.number="draft.behaviour[name]"
            type="number"
            min="1"
            max="400"
            class="browser-default fwcc-input"
          />
        </FormRow>
      </div>
    </section>
    <section>
      <h3>{{ tr('UiMatomoAndCountries') }}</h3>
      <p>{{ tr('UiSettingsRegions') }}
        <button
          type="button"
          class="fwcc-link"
          @click="$emit('regions')"
        >{{ tr('UiTab_regions') }}</button>
      </p>
    </section>
    <section>
      <h3>{{ tr('UiGoogle') }}</h3>
      <CheckBox
        v-model="draft.google.enabled"
        class="fwcc-place"
        data-path="google.enabled"
        :label="tr('UiGoogleEnabled')"
        :help="tr('UiGoogleEnabledHelp')"
      />
      <template v-if="config.google.enabled">
        <p>{{ tr('UiGoogleMap') }}</p>
        <ul class="fwcc-bullets">
          <li
            v-for="group in googleGroups"
            :key="group.target"
          >{{ tr('UiGoogleGroup', group.name, group.types.join(', ')) }}</li>
        </ul>
        <details class="fwcc-fold">
          <summary>{{ tr('UiGoogleAdjust') }}</summary>
          <div class="fwcc-grid">
            <FormRow
              v-for="type in googleTypes"
              :key="type"
              v-slot="{ id }"
              :label="type"
              :path="`google.map.${type}`"
            >
              <select
                :id="id"
                class="browser-default fwcc-input"
                :value="config.google.map[type] || ''"
                @change="draft.google.map[type] = valueOf($event)"
              >
                <option value="">{{ tr('UiGoogleNever') }}</option>
                <optgroup :label="tr('UiCategories')">
                  <option
                    v-for="category in config.categories"
                    :key="category.id"
                    :value="category.id"
                  >{{ categoryName(category, language) }}</option>
                </optgroup>
                <optgroup :label="tr('UiServices')">
                  <option
                    v-for="service in config.services"
                    :key="service.id"
                    :value="service.id"
                  >{{ serviceName(service, language) }}</option>
                </optgroup>
              </select>
            </FormRow>
          </div>
          <CheckBox
            v-model="draft.google.adsDataRedaction"
            :label="tr('UiGoogleRedaction')"
            :help="tr('UiGoogleRedactionHelp')"
          />
          <CheckBox
            v-model="draft.google.urlPassthrough"
            :label="tr('UiGooglePassthrough')"
            :help="tr('UiGooglePassthroughHelp')"
          />
          <FormRow
            v-slot="{ id }"
            :label="tr('UiGoogleWait')"
            :help="tr('UiGoogleWaitHelp')"
            path="google.waitForUpdate"
          >
            <input
              :id="id"
              v-model.number="draft.google.waitForUpdate"
              type="number"
              min="0"
              max="5000"
              class="browser-default fwcc-input"
            />
          </FormRow>
        </details>
      </template>
    </section>
    <section>
      <h3>{{ tr('UiProof') }}</h3>
      <FormRow
        v-slot="{ id }"
        :label="tr('UiProofMode')"
        :help="tr(`UiProofMode_${config.proof.mode}Help`)"
        path="proof.mode"
        wide
      >
        <select
          :id="id"
          v-model="draft.proof.mode"
          class="browser-default fwcc-input"
        >
          <option
            v-for="mode in ['anonymous', 'id', 'off']"
            :key="mode"
            :value="mode"
          >{{ tr(`UiProofMode_${mode}`) }}</option>
        </select>
      </FormRow>
      <FormRow
        v-if="config.proof.mode !== 'off'"
        v-slot="{ id }"
        :label="tr('UiProofMonths')"
        :help="tr('UiProofMonthsHelp')"
        path="proof.retentionMonths"
      >
        <input
          :id="id"
          v-model.number="draft.proof.retentionMonths"
          type="number"
          min="1"
          max="60"
          class="browser-default fwcc-input"
        />
      </FormRow>
    </section>
    <details class="fwcc-fold">
      <summary>{{ tr('UiAdvanced') }}</summary>
      <FormRow
        v-slot="{ id }"
        :label="tr('UiChoiceStorage')"
        :help="tr('UiChoiceStorageHelp')"
        path="behaviour.storage"
      >
        <select
          :id="id"
          v-model="draft.behaviour.storage"
          class="browser-default fwcc-input"
        >
          <option value="cookie">{{ tr('UiStorage_cookie') }}</option>
          <option value="local">{{ tr('UiStorage_local') }}</option>
        </select>
      </FormRow>
      <FormRow
        v-if="config.behaviour.storage === 'cookie'"
        v-slot="{ id }"
        :label="tr('UiCookieDomain')"
        :help="tr('UiCookieDomainHelp')"
        path="behaviour.cookieDomain"
      >
        <input
          :id="id"
          v-model.trim="draft.behaviour.cookieDomain"
          type="text"
          placeholder="example.org"
          class="browser-default fwcc-input"
        />
      </FormRow>
      <FormRow
        v-slot="{ id }"
        :label="tr('UiCallbackTimeout')"
        :help="tr('UiCallbackTimeoutHelp')"
        path="behaviour.callbackTimeout"
      >
        <input
          :id="id"
          v-model.number="draft.behaviour.callbackTimeout"
          type="number"
          min="500"
          max="10000"
          step="500"
          class="browser-default fwcc-input"
        />
      </FormRow>
      <h4>{{ tr('UiOwnCodeAll') }}</h4>
      <CodeFields
        v-model="draft.code"
        :may-edit-code="mayEditCode"
        :may-remove-code="mayRemoveCode"
        :code-delivered="codeDelivered"
        path="code"
      />
    </details>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import CheckBox from './CheckBox.vue';
import CodeFields from './CodeFields.vue';
import FormRow from './FormRow.vue';
import {
  askAgain, canAskAgain, categoryName, GOOGLE_TYPES, isStillGone, serviceName, stopAsking,
  waitsForConsent,
} from './model';
import OpenTriggers from './OpenTriggers.vue';
import { chooseOpening } from './opening';
import StayNote from './StayNote.vue';
import { tr, valueOf } from './text';
import { Config, Parted } from './types';

export default defineComponent({
  components: {
    CheckBox, CodeFields, FormRow, OpenTriggers, StayNote,
  },
  props: {
    config: { type: Object as PropType<Config>, required: true },
    language: { type: String, required: true },
    mayEditCode: { type: Boolean, required: true },
    mayRemoveCode: { type: Boolean, required: true },
    codeDelivered: { type: Boolean, required: true },
    /** what left the banner with the choice "always without cookies" */
    parted: { type: Object as PropType<Parted | null>, default: null },
  },
  /** the ways to the tab that holds the rest, and to the field for Matomo in it */
  emits: ['regions', 'matomo', 'parted'],
  data() {
    const days: ('acceptDays' | 'rejectDays')[] = ['acceptDays', 'rejectDays'];
    return { days, googleTypes: GOOGLE_TYPES };
  },
  computed: {
    /** the editor's draft: the tabs change it in place, the editor watches it */
    draft(): Config {
      return this.config;
    },
    opens: {
      get(): string {
        return this.config.behaviour.opens;
      },
      set(opens: string) {
        this.draft.behaviour = chooseOpening(this.draft.behaviour, opens);
      },
    },
    canUndo(): boolean {
      return !!this.parted && canAskAgain(this.config, this.parted);
    },
    isGone(): boolean {
      return !!this.parted && !this.config.matomo.service && isStillGone(this.config, this.parted);
    },
    isWaiting(): boolean {
      return waitsForConsent(this.config);
    },
    /** which signals follow the same decision; those that are always denied come last */
    googleGroups(): { target: string; name: string; types: string[] }[] {
      const { categories, services, google } = this.config;
      const groups: { target: string; name: string; types: string[] }[] = [];
      const add = (target: string, name: string) => {
        const types = this.googleTypes.filter((type) => (google.map[type] || '') === target);
        if (types.length) {
          groups.push({ target, name, types });
        }
      };
      categories.forEach((c) => add(c.id, categoryName(c, this.language)));
      services.forEach((s) => add(s.id, serviceName(s, this.language)));
      add('', tr('UiGoogleNever'));
      return groups;
    },
  },
  methods: {
    tr,
    valueOf,
    categoryName,
    serviceName,
    stay() {
      const parted = stopAsking(this.draft);
      if (parted) {
        this.$emit('parted', parted);
      }
      this.focusStay();
    },
    undo() {
      if (this.parted) {
        askAgain(this.draft, this.parted);
      }
      this.$emit('parted', null);
      this.focusStay();
    },
    /** The button is gone with what it changed. */
    focusStay() {
      this.$nextTick(() => (this.$refs.stay as HTMLElement).focus());
    },
  },
});
</script>

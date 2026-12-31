<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  Writes a report to Feinwerk: a wrong wording, a missing country, something that does not work.
  Opened from the editor or, through openReport.ts, below a report of another plugin. The
  Matomo server sends it. The form names everything that goes along, and nobody loses a text: what
  is written stays with the page until it has arrived.
-->
<template>
  <SidePanel
    :open="shown"
    size="narrow"
    :title="tr('ReportTitle')"
    :close-label="tr('UiClose')"
    @update:open="close"
  >
    <!-- there from the start, so that a screen reader says what appears in it -->
    <p
      class="fwcc-said"
      :class="{ 'fwcc-note is-ok': thanks }"
      role="status"
    >{{ thanks }}</p>
    <template v-if="!thanks">
      <p>{{ tr('ReportIntro') }}
        <template v-if="feedback.supportUrl">{{ tr('ReportSupport') }}
          <a
            :href="feedback.supportUrl"
            target="_blank"
            rel="noopener noreferrer"
          >{{ tr('ReportSupportLink') }}</a>
        </template>
      </p>
      <FormRow
        v-slot="{ id }"
        :label="tr('ReportTopic')"
        wide
      >
        <select
          :id="id"
          v-model="draft.topic"
          :data-start="start === 'topic' ? '' : undefined"
          class="browser-default fwcc-input"
        >
          <option
            v-for="topic in topics"
            :key="topic"
            :value="topic"
          >{{ tr(`ReportTopic_${topic}`) }}</option>
        </select>
      </FormRow>
      <FormRow
        v-if="hasDetail"
        v-slot="{ id }"
        :key="draft.topic"
        :label="tr(`ReportDetail_${draft.topic}`)"
        wide
      >
        <input
          :id="id"
          v-model="draft.details[draft.topic]"
          type="text"
          maxlength="60"
          :data-start="start === 'detail' ? '' : undefined"
          class="browser-default fwcc-input"
        />
      </FormRow>
      <FormRow
        v-slot="{ id }"
        :label="tr(`ReportAsk_${draft.topic}`)"
        :help="messageHelp"
        :error="wrongLength"
        wide
      >
        <textarea
          :id="id"
          v-model="draft.message"
          rows="6"
          :data-start="start === 'message' ? '' : undefined"
          class="browser-default fwcc-input"
        />
      </FormRow>
      <FormRow
        v-slot="{ id }"
        :label="tr('ReportEmail')"
        :help="tr('ReportEmailHelp')"
        :error="tried && isNoAddress ? tr('ReportEmailWrong') : ''"
        wide
      >
        <input
          :id="id"
          v-model="draft.email"
          type="email"
          maxlength="190"
          autocomplete="email"
          class="browser-default fwcc-input"
        />
      </FormRow>
      <details class="fwcc-fold">
        <summary>{{ tr('ReportAlong') }}</summary>
        <dl class="fwcc-along">
          <div
            v-for="[name, value] in along"
            :key="name"
          >
            <dt>{{ name }}</dt>
            <dd>{{ value }}</dd>
          </div>
        </dl>
        <p>{{ tr('ReportNotAlong') }}
          <a
            :href="feedback.privacyUrl"
            target="_blank"
            rel="noopener noreferrer"
          >{{ tr('ReportPrivacy') }}</a>
        </p>
      </details>
    </template>
    <template #footer>
      <!-- beside the buttons: below the fields a low window would not show it -->
      <div
        v-if="error"
        class="fwcc-note is-error fwcc-notsent"
        role="alert"
      >
        {{ error }}
        <div
          v-if="mayWriteElsewhere"
          class="fwcc-buttons"
        >
          <button
            type="button"
            class="fwcc-link"
            @click="copy"
          >{{ tr(copied ? 'UiCopied' : 'ReportCopy') }}</button>
          <a
            v-if="feedback.supportUrl"
            :href="feedback.supportUrl"
            target="_blank"
            rel="noopener noreferrer"
          >{{ tr('ReportSupportLink') }}</a>
        </div>
      </div>
      <button
        v-if="thanks"
        ref="done"
        type="button"
        class="btn fwci-primary"
        @click="close"
      >{{ tr('UiClose') }}</button>
      <template v-else>
        <button
          type="button"
          class="btn btn-outline"
          :disabled="busy"
          @click="close"
        >{{ tr('UiCancel') }}</button>
        <!-- not "disabled" while it sends: the button keeps the focus -->
        <button
          type="button"
          class="btn fwci-primary"
          :aria-disabled="busy ? 'true' : undefined"
          @click="send"
        >{{ tr(busy ? 'ReportSending' : 'ReportSend') }}</button>
      </template>
    </template>
  </SidePanel>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import FormRow from './FormRow.vue';
import SidePanel from './SidePanel.vue';
import { api } from './api';
import { copyText } from './clipboard';
import { errorText, isUnanswered, tr } from './text';
import { Report, ReportAbout, ReportTopic } from './types';

const TOPICS: ReportTopic[] = ['text', 'region', 'service', 'fault', 'other'];
/** the same below a report */
const REPORT_TOPICS: ReportTopic[] = ['numbers', 'fault', 'text', 'other'];
/** these name what they are about: a language, a country, a service */
const WITH_DETAIL: ReportTopic[] = ['text', 'region', 'service'];
/** these have a hint what to write */
const WITH_HELP: ReportTopic[] = ['region', 'service', 'numbers'];
/** the server's limits for the length of a message */
const LEAST = 10;
const MOST = 2000;
/** Matomo gives up on the store much earlier; this is for a Matomo that itself does not answer */
const PATIENCE = 20000;

function inTime<T>(answer: Promise<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    const late = window.setTimeout(() => reject(new Error()), PATIENCE);
    answer.then(resolve, reject).then(() => window.clearTimeout(late));
  });
}

/** what goes along: names of products as they are, the others in the language of the page */
const ALONG: [string, string][] = [
  ['plugin_version', 'Feinwerk Consent Control'],
  ['pro_version', 'Feinwerk Consent Control Pro'],
  ['matomo_version', 'Matomo'],
  ['php_version', 'PHP'],
  ['browser', ''],
  ['language', ''],
];

/** where the form was opened, named as on the page */
const PLACES: Record<string, string> = {
  texts: 'UiTab_texts',
  regions: 'UiTab_regions',
  services: 'UiAddService',
  vote: 'ReportPlace_vote',
  support: 'Support',
};

function isReport(place: string): boolean {
  return place.startsWith('report_');
}

export default defineComponent({
  components: { FormRow, SidePanel },
  props: {
    idSite: { type: Number, required: true },
    /** belongs to the page, which keeps it while the form is closed */
    report: { type: Object as PropType<Report>, required: true },
    feedback: { type: Object as PropType<ReportAbout>, required: true },
    /** names of the languages by code */
    names: { type: Object as PropType<Record<string, string>>, required: true },
    /** name of the report below which the form was opened, as on the page */
    placeName: { type: String, default: '' },
  },
  emits: ['sent', 'closed'],
  data() {
    const { topic, place, details } = this.report;
    const isEmpty = WITH_DETAIL.includes(topic) && !details[topic];
    const isGuess = place === 'support' || isReport(place);
    return {
      /** the first thing to fill in: the topic where the page can only guess it */
      start: (isGuess && 'topic') || (isEmpty && 'detail') || 'message',
      /** an address the server has refused */
      refused: '',
      topics: isReport(place) ? REPORT_TOPICS : TOPICS,
      shown: false,
      /** the button was pressed: from now on the fields say what is wrong */
      tried: false,
      busy: false,
      error: '',
      mayWriteElsewhere: false,
      copied: false,
      thanks: '',
    };
  },
  computed: {
    draft(): Report {
      return this.report;
    },
    hasDetail(): boolean {
      return WITH_DETAIL.includes(this.report.topic);
    },
    detail(): string {
      const { topic, details } = this.report;
      return this.hasDetail ? (details[topic] || '').trim() : '';
    },
    messageHelp(): string {
      const { topic } = this.report;
      const hasHelp = WITH_HELP.includes(topic);
      return [hasHelp && tr(`ReportHelp_${topic}`), tr('ReportNoSecrets')].filter(Boolean).join(' ');
    },
    wrongLength(): string {
      const { length } = Array.from(this.report.message.trim());
      if (length > MOST) {
        return tr('Rule_length', MOST);
      }
      return this.tried && length < LEAST ? tr('ReportTooShort', LEAST) : '';
    },
    isNoAddress(): boolean {
      const address = this.report.email.trim();
      return address !== '' && (address === this.refused || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address));
    },
    along(): [string, string][] {
      const names: Record<string, string> = { browser: 'ReportBrowser', language: 'ReportLanguage' };
      const rows = ALONG.filter(([key]) => this.feedback.along[key])
        .map(([key, name]): [string, string] => {
          const value = String(this.feedback.along[key]);
          const language = key === 'language' && this.names[value];
          return [name || tr(names[key]), language ? `${language} (${value})` : value];
        });
      return rows.concat([[tr('ReportPlace'), this.placeName || tr(PLACES[this.report.place])]]);
    },
  },
  mounted() {
    // a moment later than the panel, which slides in then
    this.shown = true;
  },
  methods: {
    tr,
    /** Not while it sends: whoever closed it would not hear whether the report has arrived. */
    close() {
      if (!this.busy) {
        this.shown = false;
        this.$emit('closed');
      }
    },
    async send() {
      if (this.busy) {
        return;
      }
      this.tried = true;
      if (this.wrongLength || this.isNoAddress) {
        this.lead();
        return;
      }
      this.busy = true;
      this.error = '';
      this.copied = false;
      const { topic, place } = this.report;
      const email = this.report.email.trim();
      try {
        const { sent, reason } = await inTime(api.report(this.idSite, {
          topic,
          message: this.report.message.trim(),
          email,
          place,
          detail: this.detail,
        }));
        if (sent) {
          this.thanks = [tr('ReportThanks'), email && tr('ReportThanksEmail')].filter(Boolean).join(' ');
          this.$emit('sent');
          this.$nextTick(() => (this.$refs.done as HTMLElement | undefined)?.focus());
        } else if (reason === 'email') {
          this.refused = email;
          this.lead();
        } else {
          this.error = tr(`ReportError_${reason}`);
          this.mayWriteElsewhere = reason !== 'wait';
        }
      } catch (e) {
        if (/^email:/.test(errorText(e))) {
          this.refused = email;
          this.lead();
        } else {
          this.error = isUnanswered(e) ? tr('ReportError_failed') : errorText(e);
          this.mayWriteElsewhere = true;
        }
      }
      this.busy = false;
    },
    /** to the first field with something wrong */
    lead() {
      this.$nextTick(() => document
        .querySelector<HTMLElement>('.fwcc-sidepanel [aria-invalid="true"]')?.focus());
    },
    /** Everything the report would have said, so that nobody types it again on the contact page. */
    async copy() {
      this.copied = await copyText([
        [tr(`ReportTopic_${this.report.topic}`), this.detail].filter(Boolean).join(': '),
        '',
        this.report.message.trim(),
        '',
        ...this.along.map((row) => row.join(': ')),
      ].join('\n'));
      if (!this.copied) {
        this.error = tr('UiCopyFailed');
      }
    },
  },
});
</script>

<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  Feinwerk feedback kit: a question with thumbs up and down, sent through the plugin's API method
  sendFeedback (the Matomo server talks to Feinwerk, never the browser), and a support link in a new
  tab; with "reports" it opens the plugin's own form for a report instead. To reuse it in another
  plugin, change PLUGIN and the "fwcc-" class prefix; nothing else is plugin specific.
-->
<template>
  <!-- one row, never wrapped, the question cut with an ellipsis, borderless thumbs, a quiet Support
       link at the end. Where only a scrap of the question would be left, a short one takes its
       place and the link shows its icon only (is-narrow, feedback.less); screen readers keep the
       whole question and the word. After a vote the thanks takes the place of question and
       thumbs; after a thumb down it ends with the link to the support, which replaces the one
       beside it and stays alone where both have no room. Its title is for what the row cuts: a
       tooltip that opens by itself under a pointer that has just voted is in the way -->
  <div
    v-if="feedback.enabled || leads"
    ref="bar"
    class="fwcc-feedback"
    :class="{ 'is-voted': vote !== '', 'is-narrow': narrow, 'has-write-link': writes }"
  >
    <template v-if="feedback.enabled">
      <span
        ref="question"
        class="fwcc-feedback__question"
        :title="question"
      >{{ question }}</span>
      <span
        class="fwcc-feedback__short"
        :title="question"
        aria-hidden="true"
      >{{ tr('FeedbackQuestionShort') }}</span>
      <button
        v-for="choice in choices"
        :key="choice"
        ref="thumbs"
        type="button"
        class="fwcc-feedback__thumb"
        :title="vote === '' ? label(choice) : undefined"
        :aria-label="label(choice)"
        :aria-pressed="vote === choice ? 'true' : 'false'"
        :disabled="vote !== ''"
        @click="send(choice, $event)"
      >
        <svg
          viewBox="0 0 24 24"
          width="14"
          height="14"
          aria-hidden="true"
          :class="`fwcc-feedback__icon--${choice}`"
        >
          <path
            :d="thumbPath"
          />
        </svg>
      </button>
      <span
        ref="thanks"
        class="fwcc-feedback__thanks"
        role="status"
        :title="(narrow && thanks) || undefined"
      ><template v-if="writes"><span class="fwcc-feedback__lead">{{
        tr('FeedbackThanksDown') }}{{ ' ' }}</span><component
          :is="reports ? 'button' : 'a'"
          ref="write"
          class="fwcc-feedback__write"
          v-bind="way"
          @click="go($event, 'vote')"
        >{{ tr('FeedbackThanksDownLink') }}</component></template><template
          v-else
        >{{ thanks }}</template></span>
    </template>
    <component
      :is="reports ? 'button' : 'a'"
      v-if="leads && !writes"
      ref="support"
      class="fwcc-feedback__support"
      v-bind="way"
      :title="tr(reports ? 'ReportTitle' : 'SupportTitle')"
      @click="go($event, 'support')"
    ><svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      aria-hidden="true"
      focusable="false"
    ><circle cx="12" cy="12" r="9" /><path :d="helpPath" /></svg><span
      class="fwcc-feedback__word"
    >{{ tr('Support') }}</span></component>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { AjaxHelper, translate } from 'CoreHome';

const PLUGIN = 'FeinwerkConsentControl';

/** a thumb outline (24 x 24); the down thumb is the same, rotated */
const THUMB_PATH = 'M3 10h4v10H3zM7 10l4-7c1.3 0 2.2 1.1 2 2.4L12.4 9H19a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.8 20H7';

/** a row that leaves the question less than this and cuts it shows the short one (px) */
const ROOM = 160;

/** the support link appears where the thumb was: a second click this soon is not for it (ms) */
const DOUBLE_CLICK = 600;

type Vote = 'up' | 'down';

/** delivered by the plugin with the page: switch, support URL, plugin version */
export interface FeedbackSettings {
  enabled: boolean;
  supportUrl: string;
  version: string;
}

/** localStorage: this browser's vote per question and plugin version (a convenience only) */
function storageKey(topic: string): string {
  return `${PLUGIN}.feedback.${topic}`;
}

function storedVote(topic: string, version: string): '' | Vote {
  try {
    const stored = JSON.parse(window.localStorage.getItem(storageKey(topic)) || '{}');
    return stored.version === version && (stored.vote === 'up' || stored.vote === 'down') ? stored.vote : '';
  } catch (e) {
    return '';
  }
}

export default defineComponent({
  props: {
    idSite: { type: Number, required: true },
    /** the store "topic": one of the plugin's PluginFeedback::TOPICS */
    topic: { type: String, required: true },
    /** the question, already translated */
    question: { type: String, required: true },
    feedback: {
      type: Object as PropType<FeedbackSettings>,
      default: () => ({ enabled: false, supportUrl: '', version: '' }),
    },
    /** the page has a form for a report: support and "write to us" open it (event "report") */
    reports: { type: Boolean, default: false },
  },
  emits: ['report'],
  data() {
    return {
      vote: storedVote(this.topic, this.feedback.version) as '' | Vote,
      /** too little room for the text beside the word "Support": the icon alone */
      narrow: false,
      votedAt: 0,
      resize: null as ResizeObserver | null,
    };
  },
  computed: {
    choices(): Vote[] {
      return ['up', 'down'];
    },
    thumbPath(): string {
      return THUMB_PATH;
    },
    helpPath(): string {
      return 'M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6M12 17h.01';
    },
    thanks(): string {
      if (this.vote === '') {
        return '';
      }
      return this.writes ? `${this.tr('FeedbackThanksDown')} ${this.tr('FeedbackThanksDownLink')}`
        : this.tr('FeedbackThanks');
    },
    /**
     * After a thumb down the thanks asks what is missing and ends with the link to write it. With
     * the question switched off since then there is no thanks, and the support link stays.
     */
    writes(): boolean {
      return this.feedback.enabled && this.vote === 'down' && this.leads;
    },
    /** there is somewhere to write to: the form or the support page */
    leads(): boolean {
      return this.reports || !!this.feedback.supportUrl;
    },
    way(): Record<string, string> {
      return this.reports ? { type: 'button' }
        : { href: this.feedback.supportUrl, target: '_blank', rel: 'noopener noreferrer' };
    },
  },
  watch: {
    vote() {
      this.fit();
    },
  },
  mounted() {
    this.fit();
    const bar = this.$refs.bar as HTMLElement | undefined;
    // a hidden row (a widget minimised) has no width and is measured when it appears
    if (bar && typeof ResizeObserver !== 'undefined') {
      this.resize = new ResizeObserver(() => this.fit());
      this.resize.observe(bar);
    }
  },
  beforeUnmount() {
    if (this.resize) {
      this.resize.disconnect();
    }
  },
  methods: {
    /**
     * Where the question has less than ROOM and is cut, the short one takes its place and the word
     * "Support" goes. After a vote it goes as soon as the thanks is cut; after a thumb down the
     * link in it stays alone then. Measured with all the words there; a hidden row has no width
     * and stays as it is until it appears.
     */
    fit(): void {
      this.narrow = false;
      this.$nextTick(() => {
        const voted = this.vote !== '';
        const text = this.$refs[voted ? 'thanks' : 'question'] as HTMLElement | undefined;
        this.narrow = !!text && (voted || text.clientWidth < ROOM)
          && text.scrollWidth > text.clientWidth + 1;
      });
    },
    tr(key: string): string {
      return translate(`${PLUGIN}_${key}`);
    },
    label(choice: Vote): string {
      return choice === 'up' ? this.tr('FeedbackYes') : this.tr('FeedbackNo');
    },
    /**
     * Matomo's tooltip closes when the pointer or the focus leaves its element. A thumb that a
     * finger has just tapped goes without either, and its tooltip would stay over the page.
     */
    closeTooltips(): void {
      const left = { bubbles: true, relatedTarget: document.body };
      (this.$refs.thumbs as HTMLElement[]).forEach((thumb) => {
        thumb.dispatchEvent(new MouseEvent('mouseout', left));
        thumb.dispatchEvent(new FocusEvent('focusout', left));
      });
    },
    go(event: MouseEvent, place: 'vote' | 'support'): void {
      if (Date.now() - this.votedAt < DOUBLE_CLICK) {
        event.preventDefault();
      } else if (this.reports) {
        this.$emit('report', place);
      }
    },
    send(vote: Vote, event: MouseEvent) {
      // before the thumbs go: a closing tooltip gives the title back
      this.closeTooltips();
      this.votedAt = Date.now();
      this.vote = vote;
      // the thumb is gone: whoever voted by keyboard goes on at the link to the support, not at the
      // top of the page. A click by keyboard counts no mouse clicks, one by a screen reader has no
      // pointer
      if (event.detail === 0 || (event as PointerEvent).pointerType === '') {
        this.$nextTick(() => {
          const link = (this.$refs.write || this.$refs.support) as HTMLElement | undefined;
          if (link) {
            link.focus({ preventScroll: true });
          }
        });
      }
      try {
        const stored = { version: this.feedback.version, vote };
        window.localStorage.setItem(storageKey(this.topic), JSON.stringify(stored));
      } catch (e) {
        // private mode or blocked storage: the thanks is shown anyway
      }
      // Best effort: the vote is a hint for Feinwerk, a failed request needs no error message.
      AjaxHelper.post(
        { method: `${PLUGIN}.sendFeedback`, idSite: this.idSite },
        { topic: this.topic, vote },
        { createErrorNotification: false },
      ).catch(() => undefined);
    },
  },
});
</script>

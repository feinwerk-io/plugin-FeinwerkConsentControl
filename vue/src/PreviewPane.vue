<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  The real banner script in a closed frame: it cannot reach Matomo, the page around it or the
  network, and it stores nothing. The configuration comes from the server's check of the draft.
-->
<template>
  <section
    ref="pane"
    class="fwcc-preview"
    :class="{ 'is-open': open }"
    :aria-label="tr('UiPreview')"
    @keydown.esc="$emit('close')"
    @keydown.tab="stay"
  >
    <div class="fwcc-preview__tools">
      <button
        ref="close"
        type="button"
        class="btn btn-outline fwcc-small fwcc-preview__close"
        @click="$emit('close')"
      >{{ tr('UiClose') }}</button>
      <SegmentedSwitch
        v-model="view"
        :label="tr('UiPreviewView')"
        :options="views"
      />
      <SegmentedSwitch
        v-model="device"
        :label="tr('UiPreviewDevice')"
        :options="devices"
      />
      <SegmentedSwitch
        v-if="colorMode === 'auto'"
        v-model="mode"
        :label="tr('UiPreviewMode')"
        :options="modes"
      />
      <SegmentedSwitch
        v-if="places.length > 1"
        v-model="chosenPlace"
        :label="tr('UiPreviewPlace')"
        :options="places"
      />
    </div>
    <p
      v-if="heightText"
      class="fwcc-row__help fwcc-preview__height"
    >{{ heightText }}</p>
    <div
      ref="stage"
      class="fwcc-preview__stage"
      :class="{ 'is-phone': device === 'phone' }"
      :style="{ height: `${Math.round(size.height * scale)}px` }"
    >
      <iframe
        ref="frame"
        class="fwcc-preview__frame"
        sandbox="allow-scripts"
        tabindex="-1"
        :src="url"
        :title="tr('UiPreview')"
        :style="frameStyle"
      />
    </div>
    <p
      v-if="remark"
      class="fwcc-row__help"
    >{{ tr(remark) }}</p>
    <p
      v-if="config"
      class="fwcc-row__help"
    >{{ tr('UiPreviewHelp') }}</p>
  </section>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import SegmentedSwitch, { SegmentedOption } from './SegmentedSwitch.vue';
import { percent, tr } from './text';
import { Look } from './types';

/** the exception for the signal of the browser, also the visitor who sends it */
const SIGNAL = 'us-gpc';

const SIZES: Record<string, { width: number; height: number }> = {
  desktop: { width: 1000, height: 720 },
  phone: { width: 375, height: 700 },
};

export default defineComponent({
  components: { SegmentedSwitch },
  props: {
    url: { type: String, required: true },
    config: { type: Object as PropType<Record<string, unknown> | null>, default: null },
    colorMode: { type: String, required: true },
    language: { type: String, required: true },
    /** of the user, not of the banner */
    uiLanguage: { type: String, default: '' },
    /** on a narrow window the preview covers the form while it is open */
    open: { type: Boolean, default: false },
    /** what to show for the text somebody writes, null: what was there before */
    look: { type: Object as PropType<Look | null>, default: null },
  },
  emits: ['close'],
  data() {
    return {
      view: 'first',
      device: window.innerWidth < 800 ? 'phone' : 'desktop',
      mode: 'light',
      /** the exception of the visitor who looks at the banner, empty: the rule for everybody */
      chosenPlace: '',
      /** the choice before the look of a text took its place */
      before: null as Look | null,
      ready: false,
      /** what the banner in the frame needs, in its own pixels; 0: it shows none */
      height: 0,
      width: 500,
      observer: null as ResizeObserver | null,
    };
  },
  computed: {
    views(): SegmentedOption[] {
      return [
        { value: 'first', label: tr('UiPreviewFirst') },
        { value: 'settings', label: tr('UiPreviewSettings') },
      ];
    },
    devices(): SegmentedOption[] {
      return [
        { value: 'desktop', label: tr('UiPreviewDesktop') },
        { value: 'phone', label: tr('UiPreviewPhone') },
      ];
    },
    modes(): SegmentedOption[] {
      return [
        { value: 'light', label: tr('UiPreviewLight') },
        { value: 'dark', label: tr('UiPreviewDark') },
      ];
    },
    /** the exceptions that change something in this banner */
    places(): SegmentedOption[] {
      const isEverywhere = (this.config || {}).gpc === 'reject';
      return [
        { value: '', label: tr('UiPlace_all') },
        ...(isEverywhere ? [{ value: SIGNAL, label: tr('UiPlace_signal') }] : []),
        ...this.regions.map((id) => ({ value: id, label: tr(`UiPlace_${id.slice(0, 2)}`) })),
      ];
    },
    regions(): string[] {
      return ((this.config || {}).regions || []) as string[];
    },
    /** A bar covers the page over its whole width, so its height says how much stays free. */
    heightText(): string {
      const design = ((this.config || {}).design || {}) as Record<string, unknown>;
      if (design.layout !== 'bar' || this.view !== 'first' || !this.height) {
        return '';
      }
      const { width, height } = this.size;
      if (this.height > height) {
        return tr('UiPreviewHeightFull', this.height, height);
      }
      return tr('UiPreviewHeight', this.height, percent(this.height / height, this.uiLanguage), width, height);
    },
    /** what the picture alone does not say */
    remark(): string {
      if (this.view !== 'first') {
        return '';
      }
      if (this.place !== SIGNAL && (this.config || {}).quiet) {
        return 'UiPreviewQuiet';
      }
      const isLater = !!(this.config || {}).later;
      return { [SIGNAL]: 'UiPreviewNoBanner', 'fr-cnil': 'UiPreviewExempt' }[this.place]
        || (isLater ? 'UiPreviewLater' : '');
    },
    place(): string {
      return this.places.some((p) => p.value === this.chosenPlace) ? this.chosenPlace : '';
    },
    size(): { width: number; height: number } {
      return SIZES[this.device];
    },
    scale(): number {
      return Math.min(1, this.width / this.size.width);
    },
    frameStyle(): Record<string, string> {
      return {
        width: `${this.size.width}px`,
        height: `${this.size.height}px`,
        transform: `scale(${this.scale})`,
      };
    },
    /** what the frame gets; a string, so that only a real change sends it again */
    message(): string {
      if (!this.config) {
        return '';
      }
      const design = this.config.design as Record<string, unknown>;
      const matomo = (this.config.matomo || {}) as { hybrid?: boolean };
      const place = { rules: this.place ? [this.place] : [], hybrid: !!matomo.hybrid };
      // where the signal counts everywhere it is no exception, but its visitor needs one here
      const regions = this.regions.filter((id) => id !== this.place).concat(place.rules);
      const colorMode = this.colorMode === 'auto' ? this.mode : this.colorMode;
      return JSON.stringify({
        fwConsentPreview: {
          language: this.language,
          config: {
            ...this.config,
            design: { ...design, colorMode },
            preview: this.view,
            place,
            regions,
          },
        },
      });
    },
  },
  watch: {
    message() {
      this.send();
    },
    look(look: Look | null, last: Look | null) {
      const isUntouched = !!last && this.chosenPlace === last.place && this.view === last.view;
      const now = { place: this.chosenPlace, view: this.view };
      const next = look || (isUntouched && this.before) || now;
      this.before = look ? (isUntouched && this.before) || now : null;
      this.chosenPlace = next.place;
      this.view = next.view;
    },
    open(open: boolean) {
      if (open) {
        this.$nextTick(() => (this.$refs.close as HTMLElement).focus());
      }
    },
  },
  mounted() {
    window.addEventListener('message', this.onMessage);
    const stage = this.$refs.stage as HTMLElement;
    this.width = stage.clientWidth || this.width;
    if (typeof ResizeObserver === 'function') {
      this.observer = new ResizeObserver(() => {
        this.width = stage.clientWidth || this.width;
        // a wide window shows form and preview side by side: nothing is left to close
        if (this.open && getComputedStyle(this.$refs.close as HTMLElement).display === 'none') {
          this.$emit('close');
        }
      });
      this.observer.observe(stage);
    }
  },
  beforeUnmount() {
    window.removeEventListener('message', this.onMessage);
    if (this.observer) {
      this.observer.disconnect();
    }
  },
  methods: {
    tr,
    /** While the preview covers the form the focus stays in it, so Escape always works. */
    stay(event: KeyboardEvent) {
      if (!this.open) {
        return;
      }
      const pane = this.$refs.pane as HTMLElement;
      const all = Array.from(pane.querySelectorAll<HTMLElement>('button'))
        .filter((button) => button.tabIndex >= 0 && button.getClientRects().length > 0);
      const last = all[all.length - 1];
      const [from, to] = event.shiftKey ? [all[0], last] : [last, all[0]];
      if (document.activeElement === from) {
        event.preventDefault();
        to.focus();
      }
    },
    onMessage(event: MessageEvent) {
      const frame = this.$refs.frame as HTMLIFrameElement | undefined;
      if (!frame || event.source !== frame.contentWindow) {
        return;
      }
      const [, height] = /^fwConsentPreviewHeight:(\d{1,5})$/.exec(String(event.data)) || [];
      if (height) {
        this.height = Number(height);
      } else if (event.data === 'fwConsentPreviewReady') {
        this.ready = true;
        this.send();
      }
    },
    send() {
      const frame = this.$refs.frame as HTMLIFrameElement | undefined;
      if (this.ready && this.message && frame && frame.contentWindow) {
        // the frame is sandboxed, so it has no origin of its own that could be named here
        frame.contentWindow.postMessage(this.message, '*');
      }
    },
  },
});
</script>

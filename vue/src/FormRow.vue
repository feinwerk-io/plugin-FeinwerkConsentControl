<!--
  Matomo - free/libre analytics platform

  @link    https://matomo.org
  @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later

  One field: label, control, help, and below it what the check says about the path of the field.
  The slot "more" is for fields that belong to the choice: what the check says does not move them.
-->
<template>
  <div
    ref="row"
    class="fwcc-row"
    :class="{ 'has-problem': problems.length > 0, 'fwcc-row--wide': wide }"
    :data-path="path || undefined"
    :role="group ? 'group' : undefined"
    :aria-labelledby="group && label ? `${id}-label` : undefined"
  >
    <component
      :is="group ? 'span' : 'label'"
      v-if="label"
      :id="`${id}-label`"
      class="fwcc-row__label"
      :for="group ? undefined : id"
    >{{ label }}</component>
    <div class="fwcc-row__control">
      <slot :id="id" />
    </div>
    <slot name="more" />
    <p
      v-if="help"
      :id="`${id}-help`"
      class="fwcc-row__help"
    >{{ help }}</p>
    <p
      v-for="(problem, i) in problems"
      :id="`${id}-problem-${i}`"
      :key="problem.text"
      class="fwcc-row__problem"
      :class="`is-${problem.level}`"
    >{{ problem.text }}</p>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { covers } from './model';
import { Issue } from './types';

let last = 0;

export default defineComponent({
  props: {
    label: { type: String, default: '' },
    help: { type: String, default: '' },
    /** the place in the configuration, for example behaviour.rejectDays */
    path: { type: String, default: '' },
    wide: { type: Boolean, default: false },
    /** several controls, or one that has a name of its own */
    group: { type: Boolean, default: false },
    /** what is wrong before the server has seen the value */
    error: { type: String, default: '' },
  },
  inject: {
    fwccIssues: { default: () => () => [] },
  },
  data() {
    last += 1;
    return { id: `fwcc-field-${last}` };
  },
  computed: {
    problems(): Issue[] {
      const all = (this.fwccIssues as unknown as () => Issue[])()
        .filter((i) => covers(this.path, i.path));
      if (this.error) {
        all.unshift({ level: 'error', text: this.error, path: this.path });
      }
      // one line for the same problem in several entries of a list
      return all.filter((i, n) => all.findIndex((other) => other.text === i.text) === n);
    },
  },
  mounted() {
    this.describe();
  },
  updated() {
    this.describe();
  },
  methods: {
    /** Ties the help and the problems to the control, for every kind of control in one place. */
    describe() {
      const control = (this.$refs.row as HTMLElement).querySelector(`#${this.id}`);
      if (!control) {
        return;
      }
      const ids = this.help ? [`${this.id}-help`] : [];
      this.problems.forEach((_, i) => ids.push(`${this.id}-problem-${i}`));
      const wrong = this.problems.some((p) => p.level !== 'warn');
      const set = (name: string, value: string) => (
        value ? control.setAttribute(name, value) : control.removeAttribute(name));
      set('aria-describedby', ids.join(' '));
      set('aria-invalid', wrong ? 'true' : '');
    },
  },
});
</script>

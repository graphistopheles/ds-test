<script setup lang="ts">
// Adaptador Vue sobre specs/components/checkbox.spec.json (specs/requirements/checkbox.a11y.md). Admite v-model.
import { computed, ref, watchEffect } from 'vue';
import { checkbox, icons, type CheckboxContract } from '@ds/core';

defineOptions({ inheritAttrs: false });
const props = withDefaults(defineProps<Omit<CheckboxContract, 'checked'>>(), { indeterminate: false, hideLabel: false, disabled: false });
const model = defineModel<boolean>();
const input = ref<HTMLInputElement>();
watchEffect(() => {
  if (input.value) input.value.indeterminate = props.indeterminate;
});
const c = computed(() => checkbox(props));
</script>

<template>
  <label :class="c.root">
    <span :class="c.box">
      <input v-bind="$attrs" ref="input" v-model="model" :class="c.control" type="checkbox" :disabled="props.disabled" />
      <span :class="c.mark" aria-hidden="true"><svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false"><path :d="props.indeterminate ? icons.partial : icons.check" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg></span>
    </span>
    <span :class="c.text"><slot /></span>
  </label>
</template>

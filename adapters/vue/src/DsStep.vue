<script setup lang="ts">
// Adaptador Vue sobre specs/components/step.spec.json (specs/requirements/stepper.a11y.md).
import { computed } from 'vue';
import { step, icons, type StepContract } from '@ds/core';

const props = withDefaults(defineProps<StepContract>(), { state: 'todo', first: false, last: false });
const STATUS = { done: 'Completado', current: 'En curso', todo: 'Pendiente' };
const c = computed(() => step(props));
</script>

<template>
  <li :class="c.root" :aria-current="props.state === 'current' ? 'step' : undefined">
    <span :class="c.track" aria-hidden="true"><span :class="c.lineStart"></span><span :class="c.marker"><span :class="c.icon"><svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false"><path :d="icons.check" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></span><span :class="c.lineEnd"></span></span>
    <span :class="c.label"><slot /></span>
    <span :class="c.status">{{ props.statusText ?? STATUS[props.state] }}</span>
  </li>
</template>

<script setup lang="ts">
// Adaptador Vue sobre specs/components/stepper.spec.json (specs/requirements/stepper.a11y.md).
import { computed } from 'vue';
import { stepper, type StepperContract } from '@ds/core';
import DsStep from './DsStep.vue';

const props = defineProps<StepperContract & { ariaLabel: string; items: string[] }>();
const c = computed(() => stepper({ current: props.current }));
const n = computed(() => Number(props.current) || 1);
const stateOf = (i: number) => (i + 1 < n.value ? 'done' : i + 1 === n.value ? 'current' : 'todo');
</script>

<template>
  <ol :class="c.root" role="list" :aria-label="props.ariaLabel">
    <DsStep v-for="(label, i) in props.items" :key="label" :state="stateOf(i)" :first="i === 0" :last="i === props.items.length - 1">{{ label }}</DsStep>
  </ol>
</template>

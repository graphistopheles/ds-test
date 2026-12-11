<script setup lang="ts">
// Adaptador Vue sobre specs/components/progressring.spec.json (specs/requirements/progressring.a11y.md).
// Medidas del círculo en unidades del viewBox (ADR-0016): el tamaño real lo da el contrato.
import { computed } from 'vue';
import { progressRing, dataPercent, type ProgressRingContract } from '@ds/core';

const props = defineProps<ProgressRingContract & { valueText: string }>();
const c = progressRing();
const p = computed(() => dataPercent(props.value, props.max));
</script>

<template>
  <div :class="c.root">
    <svg :class="c.drawing" viewBox="0 0 80 80" role="img" :aria-label="props.label">
      <circle :class="c.track" cx="40" cy="40" r="34" fill="none" stroke="currentColor" stroke-width="6" />
      <circle v-if="p > 0" :class="c.fill" cx="40" cy="40" r="34" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" pathLength="100" stroke-dasharray="100" :stroke-dashoffset="100 - p" transform="rotate(-90 40 40)" />
    </svg>
    <span :class="c.valueText">{{ props.valueText }}</span>
  </div>
</template>

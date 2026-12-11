<script setup lang="ts">
// Adaptador Vue sobre specs/components/progressbar.spec.json (specs/requirements/progressbar.a11y.md).
import { computed } from 'vue';
import { progressBar, dataPercent, type ProgressBarContract } from '@ds/core';

const props = defineProps<ProgressBarContract & { startText: string; endText?: string }>();
const c = progressBar();
const width = computed(() => `${dataPercent(props.value, props.max)}%`);
</script>

<template>
  <div :class="c.root">
    <div :class="c.track" role="img" :aria-label="props.label"><div :class="c.fill" :style="{ width }"></div></div>
    <div :class="c.labels">
      <span :class="c.startText">{{ props.startText }}</span>
      <span v-if="props.endText" :class="c.endText">{{ props.endText }}</span>
    </div>
  </div>
</template>

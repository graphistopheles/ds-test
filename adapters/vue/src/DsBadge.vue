<script setup lang="ts">
// Adaptador Vue sobre specs/components/badge.spec.json (specs/requirements/badge.a11y.md).
import { computed } from 'vue';
import { badge, type BadgeContract } from '@ds/core';

const props = defineProps<BadgeContract>();
const c = computed(() => badge(props));
</script>

<template>
  <span :class="c.root">
    <span v-if="props.dot" :class="c.indicator" aria-hidden="true">
      <svg viewBox="0 0 16 16" width="100%" height="100%" focusable="false"><circle cx="8" cy="8" r="3" fill="currentColor" /></svg>
    </span>
    <slot />
  </span>
</template>

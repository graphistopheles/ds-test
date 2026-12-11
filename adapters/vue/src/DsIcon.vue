<script setup lang="ts">
// Adaptador Vue sobre specs/components/icon.spec.json (specs/requirements/icon.a11y.md). Trazo en unidades del viewBox (ADR-0017).
import { computed } from 'vue';
import { icon, iconPath, type IconName } from '@ds/core';

const props = withDefaults(defineProps<{ name: IconName; size?: 'sm' | 'md' | 'lg'; label?: string }>(), { size: 'md' });
const c = computed(() => icon({ size: props.size }));
const d = computed(() => iconPath(props.name));
</script>

<template>
  <span v-if="d" :class="c.root" :role="props.label ? 'img' : undefined" :aria-label="props.label || undefined" :aria-hidden="props.label ? undefined : 'true'">
    <svg :class="c.glyph" viewBox="0 0 24 24" fill="none" focusable="false" aria-hidden="true">
      <path :d="d" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </span>
</template>

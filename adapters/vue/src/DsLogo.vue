<script setup lang="ts">
// Adaptador Vue sobre specs/components/logo.spec.json (specs/requirements/logo.a11y.md). Dibujo: ADR-0018.
import { computed } from 'vue';
import { logo, logoSrc } from '@ds/core';

const props = withDefaults(defineProps<{ size?: 'sm' | 'md'; label?: string }>(), { size: 'md', label: 'Marca' });
const c = computed(() => logo({ size: props.size }));
</script>

<template>
  <span :class="c.root"><img :class="c.image" :src="logoSrc" :alt="props.label" /></span>
</template>

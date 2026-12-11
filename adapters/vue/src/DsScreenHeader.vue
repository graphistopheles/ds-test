<script setup lang="ts">
// Adaptador Vue sobre specs/components/screenheader.spec.json (specs/requirements/screenheader.a11y.md).
import { useSlots } from 'vue';
import { screenHeader, safeHref, icons, type ScreenHeaderContract } from '@ds/core';

const props = withDefaults(defineProps<ScreenHeaderContract & { title: string }>(), { backLabel: 'Volver' });
const slots = useSlots();
const c = screenHeader();
</script>

<template>
  <header :class="c.root">
    <a v-if="props.backHref" :class="c.back" :href="safeHref(props.backHref)" :aria-label="props.backLabel"><span :class="c.backIcon" aria-hidden="true"><svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false"><path :d="icons.back" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></a>
    <h1 :class="c.title">{{ props.title }}</h1>
    <div v-if="slots.action" :class="c.action"><slot name="action" /></div>
  </header>
</template>

<script setup lang="ts">
// Adaptador Vue sobre specs/components/sectiontitle.spec.json (specs/requirements/sectiontitle.a11y.md).
import { computed } from 'vue';
import { sectionTitle, safeHref, type SectionTitleContract } from '@ds/core';

const props = withDefaults(defineProps<SectionTitleContract & { title: string }>(), { level: 'h2' });
const c = computed(() => sectionTitle(props));
</script>

<template>
  <div :class="c.root">
    <component :is="props.level" :class="c.title">{{ props.title }}</component>
    <a v-if="props.actionLabel && props.actionHref" :class="c.action" :href="safeHref(props.actionHref)" :aria-label="`${props.actionLabel}: ${props.title}`">{{ props.actionLabel }}</a>
  </div>
</template>

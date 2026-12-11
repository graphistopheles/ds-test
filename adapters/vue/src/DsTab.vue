<script setup lang="ts">
// Adaptador Vue sobre specs/components/tab.spec.json (specs/requirements/tabs.a11y.md).
import { computed } from 'vue';
import { tab, safeHref, type TabContract } from '@ds/core';

const props = withDefaults(defineProps<TabContract>(), { current: false });
const c = computed(() => tab(props));
</script>

<template>
  <a :class="c.root" :href="safeHref(props.href)" :aria-current="props.current ? 'page' : undefined"><slot /></a>
</template>

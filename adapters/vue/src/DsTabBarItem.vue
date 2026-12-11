<script setup lang="ts">
// Adaptador Vue sobre specs/components/tabbaritem.spec.json (specs/requirements/tabbar.a11y.md).
import { computed, useSlots } from 'vue';
import { tabBarItem, safeHref, type TabBarItemContract } from '@ds/core';

const props = withDefaults(defineProps<TabBarItemContract>(), { current: false });
const slots = useSlots();
const c = computed(() => tabBarItem(props));
</script>

<template>
  <a :class="c.root" :href="safeHref(props.href)" :aria-current="props.current ? 'page' : undefined">
    <span v-if="slots.icon" :class="c.icon" aria-hidden="true"><slot name="icon" /></span>
    <span :class="c.label"><slot /></span>
  </a>
</template>

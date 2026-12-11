<script setup lang="ts">
// Adaptador Vue sobre specs/components/tabbar.spec.json (specs/requirements/tabbar.a11y.md).
// Con iconos: pasa DsTabBarItem (con #icon) en el slot por defecto en vez de items.
import { tabBar } from '@ds/core';
import DsTabBarItem from './DsTabBarItem.vue';

const props = withDefaults(defineProps<{ ariaLabel?: string; items?: { label: string; href: string; current?: boolean }[] }>(), { ariaLabel: 'Principal', items: () => [] });
const c = tabBar();
</script>

<template>
  <nav :class="c.root" :aria-label="props.ariaLabel">
    <DsTabBarItem v-for="item in props.items" :key="item.href" :href="item.href" :current="item.current">{{ item.label }}</DsTabBarItem>
    <slot />
  </nav>
</template>

<script setup lang="ts">
// Adaptador Vue sobre specs/components/sidenav.spec.json (specs/requirements/sidenav.a11y.md).
// Slot "brand" (o prop brand) e items como prop.
import { sideNav } from '@ds/core';
import DsSideNavItem from './DsSideNavItem.vue';

const props = withDefaults(defineProps<{ ariaLabel?: string; brand?: string; items: { label: string; href: string; current?: boolean }[] }>(), { ariaLabel: 'Principal' });
const c = sideNav();
</script>

<template>
  <nav :class="c.root" :aria-label="props.ariaLabel">
    <div :class="c.brand"><slot name="brand">{{ props.brand }}</slot></div>
    <div :class="c.list">
      <DsSideNavItem v-for="item in props.items" :key="item.href" :href="item.href" :current="item.current">{{ item.label }}</DsSideNavItem>
    </div>
  </nav>
</template>

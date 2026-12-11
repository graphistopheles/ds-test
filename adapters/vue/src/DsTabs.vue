<script setup lang="ts">
// Adaptador Vue sobre specs/components/tabs.spec.json (specs/requirements/tabs.a11y.md).
import { tabs } from '@ds/core';
import DsTab from './DsTab.vue';

const props = defineProps<{ ariaLabel: string; items: { label: string; href: string; current?: boolean }[] }>();
const c = tabs();
</script>

<template>
  <nav :class="c.root" :aria-label="props.ariaLabel">
    <div :class="c.list">
      <DsTab v-for="item in props.items" :key="item.href" :href="item.href" :current="item.current">{{ item.label }}</DsTab>
    </div>
  </nav>
</template>

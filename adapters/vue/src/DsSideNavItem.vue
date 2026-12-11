<script setup lang="ts">
// Adaptador Vue sobre specs/components/sidenavitem.spec.json (specs/requirements/sidenav.a11y.md).
import { computed } from 'vue';
import { sideNavItem, safeHref, type SideNavItemContract } from '@ds/core';

const props = withDefaults(defineProps<SideNavItemContract>(), { current: false });
const c = computed(() => sideNavItem(props));
</script>

<template>
  <a :class="c.root" :href="safeHref(props.href)" :aria-current="props.current ? 'page' : undefined"><slot /></a>
</template>

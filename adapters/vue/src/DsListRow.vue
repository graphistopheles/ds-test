<script setup lang="ts">
// Adaptador Vue sobre specs/components/listrow.spec.json (specs/requirements/listrow.a11y.md).
import { computed, useSlots } from 'vue';
import { listRow, safeHref, icons, type ListRowContract } from '@ds/core';

const props = defineProps<ListRowContract & { label: string; value?: string }>();
const slots = useSlots();
const c = computed(() => listRow(props));
</script>

<template>
  <component :is="props.href ? 'a' : 'div'" :class="c.root" :href="safeHref(props.href)">
    <span :class="c.label">{{ props.label }}</span>{{ ' ' }}<span v-if="slots.trailing" :class="c.trailing"><slot name="trailing" /></span>
    <span v-else-if="props.value" :class="c.value">{{ props.value }}</span>
    <span v-if="props.href" :class="c.arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false"><path :d="icons.forward" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
  </component>
</template>

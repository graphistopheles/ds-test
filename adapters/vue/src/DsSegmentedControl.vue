<script setup lang="ts">
// Adaptador Vue sobre specs/components/segmentedcontrol.spec.json (specs/requirements/segmentedcontrol.a11y.md).
import { segmentedControl } from '@ds/core';
import DsSegmentOption from './DsSegmentOption.vue';

const props = defineProps<{ ariaLabel: string; items: { label: string; value: string; selected?: boolean }[] }>();
const emit = defineEmits<{ change: [value: string] }>();
const c = segmentedControl();
</script>

<template>
  <div :class="c.root" role="group" :aria-label="props.ariaLabel">
    <DsSegmentOption v-for="item in props.items" :key="item.value" :selected="item.selected" @click="emit('change', item.value)">{{ item.label }}</DsSegmentOption>
  </div>
</template>

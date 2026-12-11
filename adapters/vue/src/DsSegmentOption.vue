<script setup lang="ts">
// Adaptador Vue sobre specs/components/segmentoption.spec.json (specs/requirements/segmentedcontrol.a11y.md).
import { computed } from 'vue';
import { segmentOption, type SegmentOptionContract } from '@ds/core';

const props = withDefaults(defineProps<SegmentOptionContract>(), { selected: false });
const c = computed(() => segmentOption(props));
</script>

<template>
  <button type="button" :class="c.root" :aria-pressed="props.selected"><slot /></button>
</template>

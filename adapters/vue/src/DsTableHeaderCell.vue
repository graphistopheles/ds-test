<script setup lang="ts">
// Adaptador Vue sobre specs/components/tableheadercell.spec.json (specs/requirements/table.a11y.md). Emite "sort".
import { computed } from 'vue';
import { tableHeaderCell, icons, type TableHeaderCellContract } from '@ds/core';

const props = withDefaults(defineProps<TableHeaderCellContract>(), { sort: 'off' });
const emit = defineEmits<{ sort: [] }>();
const c = computed(() => tableHeaderCell(props));
const PATH = { none: icons.sort, ascending: icons['sort-up'], descending: icons['sort-down'] } as Record<string, string>;
</script>

<template>
  <th :class="c.root" scope="col" :aria-sort="props.sort === 'off' ? undefined : props.sort">
    <span v-if="props.sort === 'off'" :class="c.label"><slot /></span>
    <button v-else :class="c.button" type="button" @click="emit('sort')">
      <span :class="c.label"><slot /></span>
      <span :class="c.indicator" aria-hidden="true"><svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false"><path :d="PATH[props.sort]" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg></span>
    </button>
  </th>
</template>

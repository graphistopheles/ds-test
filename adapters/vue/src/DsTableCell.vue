<script setup lang="ts">
// Adaptador Vue sobre specs/components/tablecell.spec.json (specs/requirements/table.a11y.md).
import { computed } from 'vue';
import { tableCell, type TableCellContract } from '@ds/core';

const props = defineProps<TableCellContract>();
const c = computed(() => tableCell(props));
</script>

<template>
  <td :class="c.root"><span :class="c.content"><slot /></span></td>
</template>

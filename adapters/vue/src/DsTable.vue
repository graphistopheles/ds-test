<script setup lang="ts">
// Adaptador Vue sobre specs/components/table.spec.json (specs/requirements/table.a11y.md).
// Slots "head" (filas de cabecera) y "default" (filas de datos); usa table().row en cada <tr>.
import { table } from '@ds/core';

const props = defineProps<{ label?: string; labelledBy?: string }>();
const c = table({ label: props.label ?? '' });
defineExpose({ rowClass: c.row });
</script>

<template>
  <div :class="c.root">
    <table :class="c.table" :aria-label="props.labelledBy ? undefined : props.label" :aria-labelledby="props.labelledBy">
      <thead :class="c.head"><slot name="head" :row-class="c.row" /></thead>
      <tbody :class="c.body"><slot :row-class="c.row" /></tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
// Adaptador Vue sobre specs/components/note.spec.json (specs/requirements/note.a11y.md).
import { note } from '@ds/core';

const props = withDefaults(defineProps<{ live?: boolean }>(), { live: false });
const c = note();
</script>

<template>
  <p :class="c.root" :role="props.live ? 'status' : undefined"><slot /></p>
</template>

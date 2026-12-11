<script setup lang="ts">
// Adaptador Vue sobre specs/components/notice.spec.json (specs/requirements/notice.a11y.md).
import { notice } from '@ds/core';

const props = defineProps<{ title: string }>();
const c = notice();
</script>

<template>
  <div :class="c.root">
    <p :class="c.title">{{ props.title }}</p>
    <p :class="c.body"><slot /></p>
  </div>
</template>

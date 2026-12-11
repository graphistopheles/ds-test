<script setup lang="ts">
// Adaptador Vue sobre specs/components/stat.spec.json (specs/requirements/stat.a11y.md).
// Slots: label, value, total, caption (o las props homónimas para texto).
import { computed, useSlots } from 'vue';
import { stat, type StatContract } from '@ds/core';

const props = defineProps<StatContract & { label?: string; value?: string; total?: string; caption?: string }>();
const slots = useSlots();
const c = computed(() => stat(props));
</script>

<template>
  <div :class="c.root">
    <p :class="c.label"><slot name="label">{{ props.label }}</slot></p>
    <p :class="c.value">
      <slot name="value">{{ props.value }}</slot>
      <span v-if="slots.total || props.total" :class="c.total"><slot name="total">{{ props.total }}</slot></span>
    </p>
    <p v-if="slots.caption || props.caption" :class="c.caption"><slot name="caption">{{ props.caption }}</slot></p>
  </div>
</template>

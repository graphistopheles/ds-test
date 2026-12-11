<script setup lang="ts">
// Adaptador Vue sobre specs/components/button.spec.json. Estilos: @ds/core (clases) + @ds/css.
// Aquí solo estructura, semántica y a11y (specs/requirements/button.a11y.md). `class` = capa "extensions" (fallthrough).
import { computed, useSlots } from 'vue';
import { button, safeHref, type ButtonContract } from '@ds/core';

const props = withDefaults(defineProps<ButtonContract>(), { brand: false, disabled: false, type: 'button' });
const slots = useSlots();
const c = computed(() => button(props));
</script>

<template>
  <!-- Un enlace nunca se deshabilita (button.a11y.md) -->
  <a v-if="props.href" :class="c.root" :href="safeHref(props.href)">
    <span :class="c.label"><slot /></span>
    <span v-if="slots.icon" :class="c.icon" aria-hidden="true"><slot name="icon" /></span>
  </a>
  <button v-else :class="c.root" :type="props.type" :disabled="props.disabled">
    <span :class="c.label"><slot /></span>
    <span v-if="slots.icon" :class="c.icon" aria-hidden="true"><slot name="icon" /></span>
  </button>
</template>

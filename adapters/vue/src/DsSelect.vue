<script setup lang="ts">
// Adaptador Vue sobre specs/components/select.spec.json (specs/requirements/select.a11y.md). Admite v-model.
// Las opciones van en el slot por defecto (<option>).
import { computed, useAttrs, useId } from 'vue';
import { select, icons, type SelectContract } from '@ds/core';

// Atributos extra (@change, @blur…) van al <select>; class y style, al contenedor.
defineOptions({ inheritAttrs: false });
const attrs = useAttrs();
const selectAttrs = computed(() => Object.fromEntries(Object.entries(attrs).filter(([k]) => !['class', 'style', 'aria-describedby'].includes(k))));
const props = withDefaults(defineProps<Omit<SelectContract, 'options'> & { id?: string }>(), { invalid: false, required: false, disabled: false });
const model = defineModel<string>();
const auto = useId();
const id = computed(() => props.id ?? `field-${props.name}-${auto}`);
const helperId = computed(() => (props.helper ? `${id.value}-helper` : undefined));
const c = computed(() => select(props));
</script>

<template>
  <div :class="[c.root, attrs.class]" :style="attrs.style as any">
    <label :class="c.label" :for="id">{{ props.label }}</label>
    <div :class="c.field">
      <select
        v-bind="selectAttrs"
        v-model="model"
        :class="c.control"
        :id="id"
        :name="props.name"
        :required="props.required"
        :disabled="props.disabled"
        :aria-invalid="props.invalid ? 'true' : undefined"
        :aria-describedby="[attrs['aria-describedby'], helperId].filter(Boolean).join(' ') || undefined"
      >
        <slot />
      </select>
      <span :class="c.chevron" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false"><path :d="icons.expand" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </span>
    </div>
    <p v-if="props.helper" :class="c.helper" :id="helperId">{{ props.helper }}</p>
  </div>
</template>

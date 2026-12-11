<script setup lang="ts">
// Adaptador Vue sobre specs/components/input.spec.json (specs/requirements/input.a11y.md). Admite v-model.
import { computed, useAttrs, useId, useSlots } from 'vue';
import { input, type InputContract } from '@ds/core';

// Atributos extra (maxlength, inputmode, @blur, @focus…) van al <input>; class y style, al contenedor.
defineOptions({ inheritAttrs: false });
const attrs = useAttrs();
const slots = useSlots();
const inputAttrs = computed(() => Object.fromEntries(Object.entries(attrs).filter(([k]) => !['class', 'style', 'aria-describedby'].includes(k))));
const props = withDefaults(defineProps<InputContract & { id?: string; autocomplete?: string }>(), { type: 'text', invalid: false, required: false, disabled: false });
const model = defineModel<string>();
const auto = useId();
const id = computed(() => props.id ?? `field-${props.name}-${auto}`);
const helperId = computed(() => (props.helper ? `${id.value}-helper` : undefined));
// input.a11y: autocomplete deducido del type cuando hay un valor estándar
const autocomplete = computed(() => props.autocomplete ?? ({ email: 'email', url: 'url', password: 'current-password' } as Record<string, string>)[props.type]);
const inputmode = computed(() => (props.type === 'number' ? 'decimal' : undefined));
const c = computed(() => input(props));
</script>

<template>
  <div :class="[c.root, attrs.class]" :style="attrs.style as any">
    <label :class="c.label" :for="id">{{ props.label }}</label>
    <div :class="c.field">
    <span v-if="slots.icon" :class="c.icon" aria-hidden="true"><slot name="icon" /></span>
    <input
      v-bind="inputAttrs"
      v-model="model"
      :class="c.control"
      :id="id"
      :name="props.name"
      :type="props.type"
      :placeholder="props.placeholder"
      :required="props.required"
      :disabled="props.disabled"
      :autocomplete="autocomplete"
      :inputmode="inputmode"
      :aria-invalid="props.invalid ? 'true' : undefined"
      :aria-describedby="[attrs['aria-describedby'], helperId].filter(Boolean).join(' ') || undefined"
    />
    </div>
    <p v-if="props.helper" :class="c.helper" :id="helperId">{{ props.helper }}</p>
  </div>
</template>

<script setup lang="ts">
// Adaptador Vue sobre specs/components/textarea.spec.json (specs/requirements/textarea.a11y.md).
import { computed, useAttrs, useId } from 'vue';
import { textarea, type TextareaContract } from '@ds/core';

// Atributos extra (@blur, rows…) van al <textarea>; class y style, al contenedor.
defineOptions({ inheritAttrs: false });
const attrs = useAttrs();
const areaAttrs = computed(() => Object.fromEntries(Object.entries(attrs).filter(([k]) => !['class', 'style', 'aria-describedby'].includes(k))));
const props = withDefaults(defineProps<TextareaContract & { id?: string; counter?: string }>(), { invalid: false, required: false, disabled: false });
const model = defineModel<string>();
const auto = useId();
const id = computed(() => props.id ?? `area-${props.name}-${auto}`);
const helperId = computed(() => (props.helper ? `${id.value}-helper` : undefined));
const counterId = computed(() => (props.counter ? `${id.value}-counter` : undefined));
const c = computed(() => textarea(props));
</script>

<template>
  <div :class="[c.root, attrs.class]" :style="attrs.style as any">
    <label :class="c.label" :for="id">{{ props.label }}</label>
    <div :class="c.field">
      <textarea
        rows="4"
        v-bind="areaAttrs"
        v-model="model"
        :class="c.control"
        :id="id"
        :name="props.name"
        :placeholder="props.placeholder"
        :maxlength="props.maxlength"
        :required="props.required"
        :disabled="props.disabled"
        :aria-invalid="props.invalid ? 'true' : undefined"
        :aria-describedby="[attrs['aria-describedby'], helperId, counterId].filter(Boolean).join(' ') || undefined"
      ></textarea>
    </div>
    <div v-if="props.helper || props.counter" :class="c.footer">
      <p v-if="props.helper" :class="c.helper" :id="helperId">{{ props.helper }}</p>
      <span v-else></span>
      <p v-if="props.counter" :class="c.counter" :id="counterId">{{ props.counter }}</p>
    </div>
  </div>
</template>

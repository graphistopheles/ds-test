<script setup lang="ts">
// Adaptador Vue sobre specs/components/card.spec.json (specs/requirements/card.a11y.md).
// Slots: eyebrow, title (o prop title), description (o prop description), default, footer.
import { computed, useSlots } from 'vue';
import { card, safeHref, type CardContract } from '@ds/core';

const props = withDefaults(defineProps<CardContract & { title?: string; description?: string; headingLevel?: 'h2' | 'h3' | 'h4' }>(), {
  interactive: false,
  selected: false,
  headingLevel: 'h3',
});
const slots = useSlots();
// card.a11y: interactiva = un único enlace sin controles dentro (sin footer ni contenido extra).
const isLink = computed(() => Boolean(props.interactive && props.href));
const c = computed(() => card({ ...props, interactive: isLink.value }));
const tag = computed(() => (isLink.value ? 'a' : 'article'));
</script>

<template>
  <component :is="tag" :class="c.root" :href="isLink ? safeHref(props.href) : undefined" :aria-current="isLink && props.selected ? 'true' : undefined">
    <div v-if="slots.eyebrow" :class="c.eyebrow"><slot name="eyebrow" /></div>
    <component :is="props.headingLevel" :class="c.title"><slot name="title">{{ props.title }}</slot></component>
    <p v-if="slots.description || props.description" :class="c.description"><slot name="description">{{ props.description }}</slot></p>
    <slot v-if="!isLink" />
    <div v-if="slots.footer && !isLink" :class="c.footer"><slot name="footer" /></div>
  </component>
</template>

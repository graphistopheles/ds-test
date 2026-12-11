<script setup lang="ts">
// Adaptador Vue sobre specs/components/breadcrumb.spec.json (specs/requirements/breadcrumb.a11y.md).
import { breadcrumb, safeHref } from '@ds/core';

const props = withDefaults(defineProps<{ items: { label: string; href?: string }[]; ariaLabel?: string }>(), { ariaLabel: 'Ruta' });
const c = breadcrumb();
</script>

<template>
  <nav :class="c.root" :aria-label="props.ariaLabel">
    <ol :class="c.list">
      <li v-for="(item, i) in props.items" :key="`${i}-${item.label}`" :class="c.item">
        <span v-if="i === props.items.length - 1" :class="c.current" aria-current="page">{{ item.label }}</span>
        <template v-else>
          <a :class="c.link" :href="safeHref(item.href)">{{ item.label }}</a>
          <span :class="c.separator" aria-hidden="true">/</span>
        </template>
      </li>
    </ol>
  </nav>
</template>

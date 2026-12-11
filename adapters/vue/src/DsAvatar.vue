<script setup lang="ts">
// Adaptador Vue sobre specs/components/avatar.spec.json (specs/requirements/avatar.a11y.md).
import { computed } from 'vue';
import { avatar, type AvatarContract } from '@ds/core';

// decorative: el nombre ya está escrito al lado.
const props = withDefaults(defineProps<AvatarContract & { initials: string; decorative?: boolean }>(), { decorative: false });
const c = computed(() => avatar({ size: props.size, name: props.name }));
</script>

<template>
  <span :class="c.root" :role="props.decorative ? undefined : 'img'" :aria-label="props.decorative ? undefined : props.name" :aria-hidden="props.decorative ? 'true' : undefined">
    <span :class="c.initials" aria-hidden="true">{{ props.initials }}</span>
  </span>
</template>

# Vue

Adaptador: `adapters/vue/src` (`DsButton`, `DsInput`, `DsCard`, `DsBadge`). Requiere Vue 3.5+ (`useId`, `defineModel`). Verificado con Vue 3 + Vite 8 (`vue-tsc -b && vite build`).

## Crear una app
```bash
npm run add:app -- --framework vue --name web
npm run dev -w apps/web
npm run build -w apps/web
```
Qué hace: `npm create vite@latest web -- --template vue-ts`, copia el adaptador a `src/ds`, reemplaza `App.vue`, quita `style.css`, `components/` y `assets/` de la plantilla, añade `import '@ds/css/ds.css'` en `main.ts` y `base` configurable en `vite.config.ts`.

## Proyecto existente (Vite, Nuxt)
```bash
npm run add:app -- --framework vue --target ../mi-app
cd ../mi-app && npm install @<scope>/core @<scope>/css @<scope>/tokens
```
- Vite: `import '@<scope>/css/ds.css'` en `main.ts`.
- Nuxt: `css: ['@<scope>/css/ds.css']` en `nuxt.config.ts` y copia el adaptador a `components/ds` (auto-import como `DsButton`…).

## Uso
```vue
<script setup lang="ts">
import { ref } from 'vue';
import { DsBadge, DsButton, DsCard, DsInput } from './ds';
const email = ref('');
</script>

<template>
  <DsButton variant="primary" @click="save">Guardar</DsButton>
  <DsButton href="/docs">Ver documentación <template #icon><ArrowIcon /></template></DsButton>
  <DsInput v-model="email" label="Correo de trabajo" name="email" type="email" helper="Nunca lo compartimos." :invalid="!valid" />
  <DsCard title="Tokens" description="Tres capas">
    <template #eyebrow><DsBadge tone="category" category="teal">Nuevo</DsBadge></template>
    <template #footer><DsButton variant="outline">Abrir</DsButton></template>
  </DsCard>
</template>
```
`class` en un componente se aplica a su raíz (fallthrough de Vue) y es capa extensions.

## Tema oscuro
`document.documentElement.dataset.theme = 'dark'`.

## Pruebas
Vitest + `@vue/test-utils` + axe-core.

## Deploy
Igual que React: salida `dist`. Ver [05-despliegue.md](../05-despliegue.md).

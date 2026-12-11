<script setup lang="ts">
// Pantalla de ejemplo creada por `npm run add:app`. Solo componentes del sistema + maquetación con tokens (app.css).
import { ref } from 'vue';
import { DsBadge, DsButton, DsCard, DsInput } from './ds';
import './app.css';

const email = ref('');
const sent = ref(false);
</script>

<template>
  <a class="app-skip" href="#contenido">Saltar al contenido</a>
  <main id="contenido" class="app">
    <header class="app-stack">
      <DsBadge tone="category" category="teal">Vue</DsBadge>
      <h1 class="app-title">Hola desde el design system</h1>
      <p class="app-lead">Estos componentes salen del mismo contrato que Figma y el resto de frameworks.</p>
    </header>
    <div class="app-grid">
      <DsCard heading-level="h2" title="Tokens en 3 capas" description="Primitivos, semánticos y de componente.">
        <template #footer><DsButton variant="outline">Ver tokens</DsButton></template>
      </DsCard>
      <DsCard heading-level="h2" title="Contratos como fuente" description="Figma y código son superficies del mismo spec.">
        <template #footer><DsButton variant="ghost">Ver contratos</DsButton></template>
      </DsCard>
    </div>
    <form class="app-stack" @submit.prevent="sent = true">
      <DsInput v-model="email" label="Correo de trabajo" name="email" type="email" helper="Te escribiremos solo para esta demo." required />
      <DsButton type="submit">Enviar</DsButton>
      <DsBadge v-if="sent" tone="success" emphasis="solid">Enviado a {{ email }}</DsBadge>
    </form>
  </main>
</template>

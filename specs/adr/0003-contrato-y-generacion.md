# ADR-0003 · Contrato de componente y generación agnóstica de framework

## 1. Metadata
- Autor: plantilla del boilerplate
- Fecha: 2026-10-21
- Estado: Aceptado

## 2. Contexto
El mismo sistema debe funcionar en React, Vue, Angular, React Native y HTML puro, y en frameworks que aún no están en el proyecto. Cada uno aplica estilos a su manera (clases, CSS-in-JS, StyleSheet).

## 3. Problema
Si los estilos se escriben por framework, hay N copias del mismo componente que divergen. Si se generan para un solo motor (p. ej. Tailwind), las demás plataformas quedan fuera (React Native no tiene CSS).

## 4. Alternativas
1. Estilos a mano en cada adaptador con `var(--token)`. Rechazada: no se puede verificar contra el contrato.
2. Utilidades Tailwind generadas (la prueba de concepto). Funciona en web con Tailwind; no en Angular sin Tailwind ni en React Native.
3. Web Components con Shadow DOM. Aíslan estilos, pero complican formularios, SSR y personalización.
4. **Tres salidas generadas desde el mismo contrato + adaptadores delgados** (elegida).

## 5. Decisión
`scripts/generate.mjs` produce, de forma determinística:
- `packages/core`: JS + `.d.ts` sin dependencias. Por componente: interfaz del contrato, defaults, partes, ejemplos y `button(props)` → clases BEM por parte (`ds-button ds-button--variant-primary`, `ds-button__label`).
- `packages/css`: `components.css` con las reglas de cada contrato sobre `var(--token)`, dentro de `@layer components.<prefijo>` (subcapa de la capa estándar `components`, así el orden de imports con Tailwind no importa). Especificidad plana con `:where()`: el orden decide (base → variantes → compuestos → estados; `focus-visible` después de `active` e `invalid` para que nada oculte el foco, y `disabled` al final) y la app gana sin `!important`. Un reset de especificidad 0 por parte neutraliza los estilos del navegador; el preflight de la app queda por debajo por capas.
- `packages/native`: el contrato normalizado + un resolutor que traduce cada propiedad a estilos de React Native con valores del tema (`buttonStyles(props, { pressed }, 'dark')`).
- Opcional: `packages/tokens/dist/theme.css` (tema Tailwind v4 con escalas anuladas) para apps que usen Tailwind en su maquetación.

Cascada del contrato: una variante que redefine una propiedad **reemplaza** la de base (`normalizeCascade`), igual en CSS, React Native y Figma.
Capas: **generated** (desde el spec) · **extensions** (clases o estilos que añade la app, controlados por `lint:consumption`) · **overrides** (no existen; requerirían ADR).

## 6. Consecuencias
- (+) Un framework nuevo solo necesita un adaptador delgado; los estilos ya existen.
- (+) El CI compara lo generado con el spec (`generate --check`) y prueba que cada clase del resolutor existe en el CSS.
- (−) El contrato aún no expresa responsive (breakpoints por prop); se resuelve en la capa extensions.
- (−) Una card dentro de otra card con distinto `padding` hereda por selector de la exterior si el orden de las reglas la favorece; anidar el mismo componente con variantes distintas se evita o se resuelve con ADR.

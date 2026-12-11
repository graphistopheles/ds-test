---
name: ds-specs-to-figma
description: Actualiza Figma después de un cambio aprobado en /specs (token, variante, componente nuevo). Usar cuando se hizo merge de un PR de specs, cuando ds-guardian reporta "superficie-atrasada" en Figma, o cuando piden "sincroniza Figma con el repo".
---

# Specs → Figma (actualización)

Mismo mecanismo que `ds-figma-bootstrap`, pero solo con lo que cambió.

1. `git pull` en `main` (Figma refleja lo **aprobado**, nunca una rama sin revisar).
2. `figma_get_status`; si no hay conexión, pide abrir el plugin Desktop Bridge.
3. ¿Qué cambió? `npm run diff -- <tag o commit anterior>` o el informe de `npm run coherence`.
4. `npm run figma:payload -- <Componentes cambiados>` (sin argumentos regenera todos).
5. Tokens: ejecuta `00-variables.js` (idempotente: crea o actualiza por nombre). Componentes: ejecuta el `render-<Componente>.js` de cada uno; el motor reemplaza el component set completo en su página.
6. Si se reemplazó un component set, las instancias del archivo pueden perder overrides: avisa a la persona y lista las páginas que lo usan (`figma_search_components`).
7. Verifica con los extractores (`90`, `91`, `92`) y `npm run roundtrip:tokens` / `npm run roundtrip`: ambos en **Diff vacío**.
8. Comenta en el PR de origen (o abre uno `figma/sync-<tema>` con el `nodeId` actualizado) con capturas.

## Convenciones del motor (`scripts/figma/render-component.figma.js`)
- Propiedades de variante = props del contrato que aparecen en `variants`/`compounds`; los estados (`hover`, `active`, `focus-visible`, `disabled`…) forman la propiedad `state`.
- Cada texto es una propiedad TEXT; cada parte `optional` una BOOLEAN `show-<parte>`.
- Todo fill, stroke, padding, gap, radio, alto y max-width ligado a variables de **Semantic**; textos a text styles; sombras a effect styles. El foco se emula con un DROP_SHADOW ligado a variables.
- Sin equivalente en Figma: `z-index`, `position: sticky`, `transition`, `cursor`.
- Árbol de capas y opciones por componente en `spec.figma.tree` y `spec.figma.render`.

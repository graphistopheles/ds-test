---
name: ds-new-component
description: Crea un componente nuevo en todas las superficies a partir de su contrato (spec, requisitos, código generado, adaptadores de todos los frameworks, Figma y pruebas). Usar cuando se necesita un patrón que no existe en /specs/components.
---

# Nuevo componente

1. **Criterio de aceptación**: se usa (o se necesita) en 3+ contextos, su propósito cabe en una frase y no duplica otro (misma finalidad + mismo comportamiento = mismo patrón).
2. **Nombre** por estructura, no por contenido (`Card`, no `ProductCard`); igual en Figma y en código.
3. **Contrato** `specs/components/<nombre>.spec.json`: `$schema`, `version: "0.1.0"`, `status: "proposed"`, `props`, `anatomy`, `base`, `states`, `variants` (máx. 5 valores visuales por prop), `examples`, `requirements`, y `figma.tree` (capas para el motor de Figma). Solo tokens **semánticos**.
4. **Requisitos** `specs/requirements/<nombre>.a11y.md` con MUST/SHOULD (roles ARIA, teclado, contraste, contenido).
5. **Generar**: `npm run tokens && npm run validate && npm run generate`. Salen solos: tipos y clases (`packages/core`), CSS (`packages/css`), estilos nativos (`packages/native`). `generate` avisa de los adaptadores que faltan.
6. **Adaptadores** (a mano, sin estilos propios; solo estructura, semántica y a11y). Copia el patrón de uno existente:
   - React `adapters/react/src/<Nombre>.tsx` (+ export en `index.ts`). Next.js usa este mismo adaptador: si el componente usa estado, efectos o recibe handlers, empieza con `'use client';`
   - Astro `adapters/astro/src/<Nombre>.astro` (+ export en `index.ts`)
   - Vue `adapters/vue/src/Ds<Nombre>.vue`
   - Angular `adapters/angular/src/ds-<nombre>.component.ts` (+ `DS_COMPONENTS`)
   - React Native `adapters/react-native/src/<Nombre>.tsx` (estilos con `<nombre>Styles` de `@ds/native`)
   - HTML `adapters/vanilla/src/<nombre>.js` (`render<Nombre>`) y su entrada en `apps/playground/build.mjs → RENDER`
7. **Pruebas**: añade en `tests/a11y.test.mjs` una prueba por cada MUST verificable, etiquetada `[<nombre>.a11y]`. `npm test` corre axe sobre el playground con todas sus variantes.
8. **Figma**: tras el merge, `ds-specs-to-figma` con `npm run figma:payload -- <Nombre>`.
9. `npm run check && npm test && npm run build`, captura del playground (`npm run dev`) y PR con etiqueta `component`. Cuando se apruebe: `status: "stable"`, `version: "1.0.0"`.
10. Las apps que ya copiaron adaptadores (`apps/*/src/ds`) no se actualizan solas: indica en el PR que ejecuten de nuevo la copia (`npm run add:app -- --framework <fw> --target apps/<app>`) o copien el archivo nuevo.

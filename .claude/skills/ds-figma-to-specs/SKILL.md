---
name: ds-figma-to-specs
description: Lleva al contrato (/specs) un cambio que el diseñador hizo en Figma (variables o componentes) y lo entrega como pull request. Usar cuando el diseñador dice "cambié algo en Figma", "sincroniza desde Figma" o ds-guardian reporta "figma-adelantado".
---

# Figma → specs

Nunca adivines leyendo capturas: los extractores determinísticos dicen exactamente qué cambió.

## 0. Antes
1. Lee `AGENTS.md` y `specs/adr/0004-coherencia-y-precedencia.md` (qué superficie manda en cada tipo de decisión).
2. `git fetch && git switch -c figma/<tema> origin/main`.
3. `figma_get_status`; si falla, pide abrir el plugin Desktop Bridge en el archivo del sistema.
4. `npm run figma:payload` (genera los extractores listos en `scripts/figma/.payload/`).

## 1. Variables (tokens)
1. Ejecuta `90-extract-variables-digest.js` y guarda `{ "digest": <salida> }` en `scripts/figma/.roundtrip-tokens.json`.
2. `npm run roundtrip:tokens`. Si dice "Diff vacío", no hay nada que sincronizar.
3. Si pide más detalle, ejecuta `extract-variables.figma.js` con `mode "names"` (`{ collection }`) y luego `mode "lines"` (`{ names: [...] }`), agregando cada salida al mismo JSON como indica el comando.
4. Lee la **clase** de cada variable: `figma-adelantado` se puede aplicar; `conflicto` → **detente** y escala (formato en ds-guardian); `superficie-atrasada` → el que va atrás es Figma (usa ds-specs-to-figma).
5. `npm run roundtrip:tokens -- --apply` escribe lo seguro (color primitivo y alias semántico) parcheando solo el valor. Lo demás se lista para edición manual; una variable nueva exige ADR.
6. Un semántico con valor crudo en Figma es un error de Figma: repórtalo, no lo copies.

## 2. Componentes
1. Ejecuta `91-extract-facts-hashes.js` → `scripts/figma/.roundtrip-input.json` → `npm run roundtrip`.
2. Por cada capa que difiere, `extract-facts.figma.js` con `mode "drill"` y `{ set, variant, path }`: devuelve el token real (`background: "color.bg.fill-primary-hover"`). Ese es el valor nuevo del contrato.
3. `raw:#rrggbb` o `raw:<número>` = valor suelto sin variable: error de Figma, no se copia.
4. Dónde va cada hecho: token de una variante/estado → `variants.*` / `states`; valor de propiedad de variante → `props`; capa nueva o ausente → `anatomy`.
5. Lo que Figma no expresa (comportamiento, a11y, transiciones) vive en `specs/requirements/`: no lo toques desde aquí.

## 3. Cerrar
```bash
npm run check     # incluye contraste WCAG en todos los temas: si falla, el cambio de Figma no es aceptable tal cual
npm test
npm run diff      # sube la version de cada componente según la clasificación
```
PR con etiqueta `figma`: nodo de origen, diff clasificado, capturas (`figma_take_screenshot`) y el informe de `npm run coherence`.

## Nunca
- Commitear a `main` ni hacer merge.
- Aceptar un primitivo en un contrato de componente, o inventar tokens sin ADR.

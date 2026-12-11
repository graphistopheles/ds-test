# ADR-0006 · Estado warning y ampliación de la escala inset

## 1. Metadata
- Autor: diseño (propuesta asistida por Claude Code, origen: Figma de producto, pantalla Finanzas)
- Fecha: 2026-10-22
- Estado: Propuesto

## 2. Contexto
Al vincular a variables la pantalla "Finanzas" de Figma (borde Figma → specs, ADR-0001) quedaron valores sin semántico que los resuelva:
- Un estado de **advertencia** (icono de triángulo, su fondo suave y su borde en ámbar). El sistema solo tiene feedback `success` y `error`; el ámbar existe únicamente como paleta categórica (`category-amber`).
- Padding de **12 px** (≈ 53 usos: celdas, enlaces, botones, inputs) y de **20 px** (7 tarjetas). Los primitivos `space.3` y `space.5` existen, pero `space/inset/*` salta de 8 a 16 y de 16 a 24.
- Radio de **6 px** (48 usos), que no existe en la escala cerrada de radios.

## 3. Problema
- La regla 4 de `AGENTS.md` y `specs/requirements/general.md` prohíben usar paletas categóricas para indicar estado. Si se usa `category-amber` para advertir, se rompe esa regla; si no se hace, la advertencia queda sin token y cada diseñador pone un ámbar distinto.
- Un componente nunca consume un primitivo (regla 1): `amber.*` no puede usarse directamente.
- Sin `inset` de 12 y 20, los valores quedan sueltos o se fuerzan a 8/16/24 y se altera el diseño.

## 4. Alternativas
**Advertencia**
1. **Reutilizar la rampa `amber` con semánticos `color.*.warning`** (elegida). No añade primitivos; separa el uso (estado) del categórico por nombre de semántico.
2. **Rampa primitiva `warning` propia.** Evita compartir primitivos con la categoría, pero duplica 12 valores idénticos.
3. **Usar `category-amber`.** Contradice la regla 4. Descartada.

**Padding 12 y 20**
1. **Añadir `space/inset/compact` (12) y `space/inset/comfortable` (20)** (elegida): usa primitivos existentes, no renombra nada (minor).
2. Reescalar `inset` (xs, sm, md…) para intercalar 12 y 20. Renombra tokens: major. Descartada.
3. Forzar 12→8/16 y 20→16/24. Cambia el tamaño de celdas y tarjetas. Descartada.

**Radio 6 px**
1. **Sin token nuevo** (elegida): controles interactivos a `radius.interactive` (8) y badges a `radius.tag` (4). Mantiene la escala cerrada.
2. Primitivo `radius.6` más un semántico. Rompe la escala cerrada con un valor casi duplicado. Descartada.

## 5. Decisión
- Semánticos nuevos de advertencia (reutilizan primitivos `amber`):

  | Token | Light | Dark |
  |---|---|---|
  | `color.bg.warning` | `amber.50` | `amber.950` |
  | `color.text.warning` | `amber.700` | `amber.300` |
  | `color.border.warning` | `amber.600` | `amber.400` |
  | `color.icon.warning` | `amber.600` | `amber.400` |

- Contraste calculado: `text.warning` sobre `bg.warning` 5,71:1 (Light) y 10,85:1 (Dark); `border.warning` e `icon.warning` 3,93:1 sobre blanco (≥ 3:1). Se añaden los pares `text.warning` / `bg.warning` y `text.warning` / `bg.surface-subtle` a `GLOBAL_PAIRS` en `scripts/validate-specs.mjs`.
- No se crea `bg.warning-solid`: con texto blanco `amber.600` da 3,93:1 (< 4,5:1) y ningún componente lo necesita hoy.
- `space.inset.compact` = `{space.3}` (12 px) y `space.inset.comfortable` = `{space.5}` (20 px).
- Radio 6 px: sin token. Controles interactivos usan `radius.interactive`; badges usan `radius.tag`.
- `specs/requirements/general.md` incluye `warning` en la regla de feedback y exige consumirlo solo por `color.*.warning`.

## 6. Consecuencias
- (+) La advertencia tiene un token con contraste verificado por CI en Light y Dark.
- (+) Cambios aditivos: versión **minor** de los tokens; ningún contrato de componente cambia.
- (+) 12 y 20 px dejan de ser valores sueltos sin tocar la escala existente.
- (−) El ámbar de advertencia pasa de `#F59E0B` (2,58:1 sobre blanco) a `amber.700` (marrón `#8C5307`) en texto: el importe "$1,4 M" de la pantalla Finanzas dejará de verse naranja brillante.
- (−) Radios 6 → 8 (+2 px) en controles y 6 → 4 (−2 px) en badges: cambio visual leve en la pantalla Finanzas.
- (−) `amber` queda con dos roles (categórico y estado). La separación depende del nombre del semántico, no de la paleta.

## 7. Otras consideraciones
- Sincronización: tras el merge, `/ds-specs-to-figma` regenera las variables en Figma y se vinculan los elementos pendientes de la pantalla Finanzas.
- Si aparece un componente que necesite advertencia sólida o más estados, se evalúa una rampa `warning` propia (alternativa 2) en otro ADR.
- Relacionados: ADR-0002 (capas de tokens y modos), ADR-0004 (coherencia y precedencia).

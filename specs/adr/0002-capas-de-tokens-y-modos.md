# ADR-0002 · Tres capas de tokens y modos por archivo

## 1. Metadata
- Autor: plantilla del boilerplate
- Fecha: 2026-10-21
- Estado: Aceptado

## 2. Contexto
Los tokens se organizan en primitivos (valores crudos: 11 paletas, escalas numéricas y tipográficas), semánticos (intención: `color.bg.fill-primary`, `space.inset.md`) y de componente (excepciones). Un mismo sistema necesita variar valores por contexto: tema claro/oscuro y tipografía de escritorio/móvil.

## 3. Problema
Si los componentes consumen primitivos, cambiar la marca o añadir un tema obliga a tocar cada componente. Si cada plataforma define sus propios modos, Figma, la web y React Native divergen.

## 4. Alternativas
1. Componentes sobre primitivos y temas por sobrescritura en cada framework. Rechazada: no se puede verificar.
2. Un archivo por modo con todos los tokens duplicados. Rechazada: duplicación y deriva entre modos.
3. **Capas estrictas + archivos de modo que solo sobrescriben alias** (elegida).

## 5. Decisión
- Regla verificada en build: semántico → primitivo; componente → semántico; solo los primitivos tienen valores crudos (excepción: textos `copy.*`). Un componente nunca consume un primitivo.
- Nombres con la fórmula `{type}/{element}/{role}-{emphasis}-{state}`, idénticos en Figma (`color/bg/fill-primary`), CSS (`--color-bg-fill-primary`) y DTCG (`color.bg.fill-primary`).
- Padding = `space/inset/*`; gap vertical = `space/stack/*`; gap horizontal = `space/inline/*`.
- Los modos se declaran en `ds.config.json → modes`: un archivo en `specs/tokens/semantic/` que **solo** sobrescribe alias existentes.
  - `kind: theme` (p. ej. `dark`): CSS bajo `[data-theme="dark"]` y, con `followSystem`, `prefers-color-scheme`; React Native recibe un tema propio; Figma, un modo en la colección Semantic. El contraste WCAG se valida en **cada** tema.
  - `kind: breakpoint` (p. ej. `mobile`): CSS bajo `@media`; React Native lo aplica siempre; Figma, un modo en Typography.

## 6. Consecuencias
- (+) Cambiar la marca es cambiar 12 valores primitivos (`npm run init -- --brand`); los gates dicen si sigue siendo accesible.
- (+) Un tema nuevo es un archivo y una entrada de configuración; todas las superficies lo reciben.
- (−) Un caso que ningún semántico resuelve obliga a crear el semántico (con ADR) antes de usarlo.

## 7. Otras consideraciones
La capa de componente (`specs/tokens/component/`) está vacía a propósito: cada excepción requiere ADR.

# Arquitectura

## La idea en una frase
El contrato (`/specs`) es el hub. Figma y cada framework son **superficies**: proponen cambios por PR y reciben lo aprobado de forma determinística. Los agentes trabajan en los bordes; los scripts hacen las transformaciones; el CI decide si algo entra (ADR-0001).

## Capas de tokens (ADR-0002)
```
primitivos (valores crudos)        brand.500 = #2952CC · space.4 = 16px
   ↑ alias
semánticos (intención)             color.bg.fill-primary = {brand.500} · space.inset.md = {space.4}
   ↑ alias (excepciones con ADR)
de componente                      (vacía a propósito)
```
- Un componente o una app **solo** consume semánticos. El build falla si un semántico tiene un valor crudo o apunta a otro semántico.
- **Modos** (`ds.config.json → modes`): un archivo que sobrescribe alias.
  - `color.dark.json` (`kind: theme`) → CSS `[data-theme="dark"]` + `prefers-color-scheme`, tema `dark` en React Native, modo Dark en Figma.
  - `typography.mobile.json` (`kind: breakpoint`) → `@media (max-width: 47.9375rem)`, valores por defecto en React Native, modo Mobile en Figma.
- El contraste WCAG 2.2 AA se valida para cada combinación de variante × estado **en cada tema**.

## Contrato de componente (ADR-0003)
`specs/components/<nombre>.spec.json`, validado por `specs/schema/component.schema.json`:

| Campo | Qué es |
|---|---|
| `props` | API pública: `enum`, `boolean`, `string`, `slot`. Quitar o renombrar = MAJOR |
| `anatomy` | Partes con nombre (`root`, `label`, `icon`…). Son capas en Figma y clases `__parte` en CSS |
| `base`, `states`, `variants`, `compounds` | Estilos por parte; cada valor es una ruta de token semántico |
| `requirements` | `specs/requirements/*.md` (MUST/SHOULD) |
| `examples` | Ejemplos: alimentan el playground, las pruebas y los snippets |
| `figma.tree`, `figma.render` | Árbol de capas y opciones para el motor de Figma |

Reglas de cascada: base → variantes (en orden) → compuestos → estados (`hover`, `focus`, `active`, `invalid`, `focus-visible`, `disabled`; el último gana: nada oculta el foco y `disabled` manda). Una variante que redefine una propiedad la **reemplaza** (`normalizeCascade`), igual en todas las superficies.

## Salidas generadas
| Paquete | Contenido | Lo consume |
|---|---|---|
| `@ds/tokens` | `tokens.css`, `tokens.scss`, `theme.css` (Tailwind v4), `tokens.js` + `.d.ts` (rutas, `cssVars`, `values`, `copy`), `tokens.native.js` (temas), `tokens.json`, `figma-variables.json` | Todo |
| `@ds/core` | Por componente: tipos del contrato, defaults, partes, ejemplos y `button(props)` → `{ root, label, icon }` con clases BEM. Registro `components` | Adaptadores web, playground, pruebas, agentes |
| `@ds/css` | `components.css` (`@layer components.ds`, especificidad plana con `:where`), `base.css` (`@layer base.ds`), `dist/ds.css` (todo junto) | Web |
| `@ds/native` | `buttonStyles(props, interacción, tema)` → `{ root: { view, text }, label: {…} }` | React Native |

```
.ds-button                                   ← raíz (contrato base)
.ds-button:where(.ds-button--variant-primary) ← variante (misma especificidad)
:where(.ds-button--size-lg) .ds-button__icon  ← parte según variante
.ds-button:disabled, .ds-button[aria-disabled="true"]   ← estado (al final: gana)
```

## Superficies
| Superficie | Cómo recibe el contrato | Cómo propone cambios |
|---|---|---|
| Figma | `figma:payload` → `push-variables` (variables, estilos) + `render-component` (component sets) | `extract-variables` / `extract-facts` → `roundtrip*` → PR |
| Apps web (React, Vue, Angular, HTML) | `@ds/core` + `@ds/css` + adaptador copiado | `ds-code-to-specs` (extensiones repetidas, casos sin token) |
| React Native | `@ds/native` + `@ds/tokens/native` + adaptador | ídem |
| Playground | Generado desde el contrato con el adaptador HTML | — |

Un framework nuevo solo necesita un adaptador: estructura HTML/nativa, semántica y a11y, llamando a `@ds/core` (web) o `@ds/native`. Sin estilos propios.

## Coherencia y precedencia (ADR-0004)
| Decisión | Quién propone |
|---|---|
| Valores de primitivos, qué token usa cada variante/estado, estructura visual | Figma |
| API (props, valores, defaults) | Contrato / código |
| Comportamiento, accesibilidad, contenido | Requisitos |
| Componentes y variantes nacidas de patrones repetidos | Código (apps) |
| Archivos generados (código y Figma) | Nadie: se regeneran |

`npm run coherence` mide las tres superficies y clasifica la deriva: `superficie-atrasada`, `figma-adelantado`, `codigo-adelantado`, `convergente`, `conflicto` (lo decide una persona, etiqueta `needs-decision`) y `violacion`. Estados: ✔ medido y coincide · ✖ medido y difiere · ○ no medido (no cuenta como éxito).

## Gates
| Gate | Script | Falla si… |
|---|---|---|
| Capas | `packages/tokens/build.mjs` | un semántico tiene valor crudo o apunta a otro semántico; un modo define un token inexistente |
| Contrato | `scripts/validate-specs.mjs` | esquema inválido, token inexistente o primitivo, variante sin prop, contraste < 4.5:1 (3:1 texto grande y foco) en cualquier tema |
| Generado | `scripts/generate.mjs --check` | lo generado no coincide con el contrato |
| Consumo | `scripts/lint-consumption.mjs` | hex, px, rem, `rgb()`, primitivos, Tailwind arbitrario o números sueltos en estilos RN en apps y adaptadores |
| Pruebas | `tests/*.test.mjs` | axe encuentra violaciones, un MUST verificable falla, una clase no existe en el CSS, un estilo nativo queda sin resolver, el round trip de Figma simulado no da vacío |
| Semver | `scripts/spec-diff.mjs` | la `version` de un componente no sube lo que exige el cambio |

## Limitaciones conocidas (decisiones conscientes)
| Limitación | Por qué / cómo se gestiona |
|---|---|
| Un componente anidado dentro de otro del **mismo** tipo con distinta variante (Card dentro de Card) hereda por selector la variante de la exterior en las partes | Los modificadores van en la raíz y las partes los leen por descendencia. Evita anidar el mismo componente o resuélvelo con un ADR (p. ej. modificadores también en las partes) |
| Las variables CSS no llevan el prefijo del sistema (`--color-bg-canvas`, no `--acme-color-bg-canvas`) | Mantiene la traducción mecánica Figma ↔ CSS ↔ DTCG. Dos design systems en la misma página chocarían: si es tu caso, añade el prefijo en `cssBlock` de `packages/tokens/build.mjs` con un ADR |
| `followSystem` solo funciona con temas llamados `light` o `dark` | Es lo único que admite `prefers-color-scheme`; otros temas (p. ej. alto contraste) se activan solo con `data-theme` |
| El contraste no textual se mide en bordes de campos y en el foco; no en otros bordes decorativos | Los bordes decorativos no son obligatorios en WCAG 1.4.11; añade pares a `contrast` en el spec si un borde transmite información |
| El lint de consumo usa expresiones regulares | Rápido y sin dependencias; para cobertura total añade stylelint y eslint-plugin-react-native (ver 04-desarrollador.md) |
| `ds-input` de Angular genera ids con un contador de módulo | En SSR con hidratación pasa un `id` explícito para que servidor y cliente coincidan |
| El job `adapters` de CI no es 100 % reproducible | Los generadores están fijados (`add-app.mjs → GEN`), pero sus plantillas declaran dependencias con rangos `^` (y Expo resuelve su SDK). Un cambio upstream puede romper el job sin cambios en el repo: el fallo es real (es lo que verá quien cree una app hoy) y se corrige actualizando adaptador o versiones |
| La app de HTML puro solo se verifica con `vite build` | No tiene tipos; su marcado lo cubren las pruebas de `tests/a11y.test.mjs` (axe sobre el playground, que usa el mismo adaptador) |
| El lint de `style={{…}}` en React DOM mira la línea del `style` | Un objeto de estilo en varias líneas o en una constante no se detecta; para eso, eslint (ver 04-desarrollador.md) |

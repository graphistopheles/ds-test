# Reglas para agentes

Este repositorio es el **hub de specs** del design system (`specs/adr/0001-specs-como-hub.md`).
Cualquier agente (Claude Code, Claude con MCP de Figma, Claude Code Action en GitHub, otros) lee este archivo antes de actuar.

## Primera vez aquí
Si la persona dice "empezar" o no trae una tarea concreta, usa la skill `ds-inicio` (`.claude/skills/ds-inicio/SKILL.md`): hace una pregunta a la vez y termina con un plan para aprobar. Si ya pide algo concreto, no la obligues a pasar por las preguntas.

## Qué es fuente y qué es generado
| Ruta | Tipo | ¿Se edita a mano? |
|---|---|---|
| `ds.config.json` | Configuración del cliente (nombre, scope, prefijo, marca, modos, Figma, GitHub) | Sí (o `npm run init`) |
| `specs/tokens/**` | Tokens W3C DTCG: primitivos, semánticos (+ modos dark/mobile), componente | Sí, vía PR |
| `specs/components/*.spec.json` | Contratos de componente | Sí, vía PR |
| `specs/screens/*.screen.json` | Contratos de pantalla (ADR-0007): solo instancias de componentes y layout con tokens | Sí, vía PR |
| `specs/requirements/*.md` | Requisitos MUST/SHOULD | Sí, vía PR |
| `specs/icons/icons.json` + `specs/icons/lucide/*.svg` | Iconos: nombre por función y dibujo sin cambios de Lucide (ADR-0017) | Sí, vía PR |
| `specs/logo/logo.svg` | Dibujo del logo, exportado de Figma (ADR-0018) | Sí, vía PR |
| `specs/adr/*.md` | Decisiones de arquitectura | Sí, vía PR |
| `specs/tokens/product/*.json` + `ds.config.json → products` | Modo de producto (marca de otra app de la misma empresa): rampa reasignada + pocos semánticos, por tema (ADR-0015). Se activa con `<html data-product="…">` | Sí, vía PR |
| `specs/intake/*.intake.md` | Bitácora de intake de un archivo de Figma: alcance, inventario, decisiones (ADR-0007) | Sí, vía PR |
| `packages/tokens/dist/**` | CSS, Sass, Tailwind, JS, React Native, JSON, Figma | **No**: `npm run tokens` |
| `packages/core/src/**`, `packages/css/src/**`, `packages/native/src/**` | Contratos, clases, CSS y estilos nativos | **No**: `npm run generate` |
| `adapters/<framework>/src/**` | Componentes por framework: estructura, semántica, a11y (ADR-0005) | Sí, sin estilos propios |
| `apps/*/**` | Apps (capa "extensions") | Sí, pasa por `lint:consumption` |
| `apps/playground/dist`, `scripts/figma/.payload`, `*.roundtrip-*.json` | Salidas de build y de agentes | **No** (no se versionan) |

## Reglas no negociables
1. **Un componente nunca consume un primitivo.** Si ningún semántico resuelve el caso, crea el semántico en `specs/tokens/semantic/` y, si cambia la arquitectura, escribe un ADR (skill `ds-adr`).
2. **Nombres** con la fórmula `{type}/{element}/{role}-{emphasis}-{state}`; se omite lo que es default. Figma `color/bg/fill-primary` · CSS `--color-bg-fill-primary` · DTCG `color.bg.fill-primary` · clase `ds-button--variant-primary`.
3. **Padding = `space/inset/*`**, gap vertical = `space/stack/*`, gap horizontal = `space/inline/*`. No intercambiables.
4. **Feedback ≠ categoría**: success/error solo para correcto/incorrecto; las 7 paletas categóricas solo clasifican.
5. **Nunca** hex, px, rem, `rgb()`, valores arbitrarios de Tailwind (`bg-[…]`) ni números sueltos en estilos de React Native en apps o adaptadores. `npm run lint:consumption` lo verifica.
6. **Todo termina en un pull request.** Nunca commits directos a `main`. El PR dice el origen de la intención (Figma, código, requisito).
7. **Semver**: quitar/renombrar prop, cambiar un default o el elemento HTML de una parte → major; agregar parte/prop/valor → minor; cambiar token asignado o layout → patch. Sube `version` en el spec; `npm run diff` lo verifica.
8. La transformación specs → código y specs → Figma es **determinística** (scripts). Un agente no reescribe a mano lo que un script genera, ni dibuja componentes en Figma a mano.
9. **Secretos**: nunca pidas, muestres ni escribas tokens (Figma, GitHub, Anthropic) en el chat, en el repo o en un commit. Van en variables de entorno, en `claude mcp add -e …` o en los secretos de GitHub.
10. **Scope npm**: la documentación y las skills escriben `@ds/` (el valor por defecto). El scope real es `ds.config.json → scope`: úsalo en imports y comandos.
11. Acciones externas (crear repos, push, tags, publicar paquetes, escribir en Figma) se confirman con la persona antes de ejecutarlas.

## Comandos
```bash
npm run inicio            # asistente de inicio: preguntas para diseño y desarrollo, y plan para aprobar
npm run doctor            # ¿está todo listo? (Node, git, gh, MCP de Figma, gates)
npm run check             # tokens + validación (esquema, capas, contraste WCAG por tema) + generación + lint de consumo
npm test                  # generado al día + axe, requisitos MUST, core ↔ css, React Native, Figma simulado, ataques a los gates
npm run verify:adapters   # compila cada adaptador en una app real (tipos incluidos) y pasa axe al HTML estático
npm run dev               # playground en http://localhost:4321 (recarga al editar specs/)
npm run build             # check + playground estático (apps/playground/dist)
npm run diff [ref]        # clasificación semver contra origin/main
npm run coherence         # informe de deriva contrato ↔ código ↔ Figma (ADR-0004)
npm run figma:payload     # scripts listos para figma_execute (variables, componentes, extractores)
npm run roundtrip / roundtrip:tokens     # Figma vs contrato (componentes / variables)
npm run add:app -- --framework <react|next|astro|vue|angular|react-native|vanilla> --name <app>
npm run init              # alta de cliente (nombre, scope, prefijo, marca, GitHub, Figma)
npm run github:setup      # etiquetas, Pages y protección de main (gh)
```

## Bordes y skills (`.claude/skills`)
| Borde / tarea | Skill | Determinístico |
|---|---|---|
| Empezar (preguntas para diseño y desarrollo) | `ds-inicio` | `npm run inicio` |
| Alta de cliente | `ds-onboard` | `npm run init`, `doctor`, `github:setup` |
| Figma de producto → sistema (entrevista) | `ds-figma-intake` | extractores + `check` por fase |
| Figma desde cero | `ds-figma-bootstrap` | `figma:payload` + `push-variables` + `render-component` |
| Specs → Figma | `ds-specs-to-figma` | `render-component.figma.js` |
| Figma → specs | `ds-figma-to-specs` | `extract-*.figma.js` + `roundtrip*` |
| Código → specs | `ds-code-to-specs` | `lint:consumption`, `coherence` |
| Specs → código | (sin agente) | `npm run tokens && npm run generate` |
| Nuevo componente | `ds-new-component` | `generate` avisa de adaptadores faltantes |
| Nueva app o framework | `ds-add-framework` | `npm run add:app` |
| Coherencia de los cuatro bordes | `ds-guardian` | `npm run coherence` (ADR-0004) |
| Release | `ds-release` | `npm run diff`, `release.yml` |
| Decisión de arquitectura | `ds-adr` | — |

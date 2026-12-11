# Design System · boilerplate spec-driven con agentes de IA

Plantilla para montar, en horas y no en semanas, un design system donde **Figma y el código no se copian entre sí: los dos leen y escriben un contrato versionado** en este repositorio. Los agentes de IA (Claude Code + MCP de Figma) operan los bordes; scripts determinísticos generan todo lo demás; el CI impide que algo se rompa en silencio.

Funciona con **React, Next.js, Astro, Vue, Angular, React Native y HTML puro** (y cualquier otro framework web, porque el núcleo no depende de ninguno).

```mermaid
flowchart LR
  F[Figma<br/>variables + componentes] -- ds-figma-to-specs --> S[(/specs<br/>tokens · contratos<br/>requisitos · ADR)]
  S -- ds-specs-to-figma --> F
  S -- npm run tokens + generate --> P[packages/<br/>tokens · core · css · native]
  P --> A[adapters/<br/>React · Vue · Angular<br/>React Native · HTML]
  A --> APPS[apps/*]
  APPS -- ds-code-to-specs --> S
  G{{ds-guardian<br/>npm run coherence}} -.mide.- F & S & APPS
```

| Qué ves | Dónde |
|---|---|
| Contrato (lo único que se edita a mano) | `specs/` |
| Configuración del cliente | `ds.config.json` |
| Código generado (no se edita) | `packages/tokens`, `packages/core`, `packages/css`, `packages/native` |
| Componentes por framework | `adapters/<framework>/src` |
| Apps conectadas | `apps/` (`playground` viene incluida) |
| Agentes | `.claude/skills/*`, `AGENTS.md`, `.mcp.json` |
| Automatización | `.github/workflows/*` |

---

## Índice
1. [Requisitos](#1-requisitos)
2. [Inicio rápido (5 minutos)](#2-inicio-rápido-5-minutos)
3. [Nuevo cliente: de plantilla a repo publicado](#3-nuevo-cliente-de-plantilla-a-repo-publicado)
4. [Lado diseñador](#4-lado-diseñador)
5. [Lado desarrollador](#5-lado-desarrollador)
6. [Frameworks](#6-frameworks)
7. [Despliegue](#7-despliegue)
8. [GitHub y automatización](#8-github-y-automatización)
9. [Agentes](#9-agentes)
10. [Referencia de comandos](#10-referencia-de-comandos)
11. [Estructura](#11-estructura)
12. [Documentación](#12-documentación)

---

## 1. Requisitos

| Herramienta | Para qué | Quién |
|---|---|---|
| **Node.js 24 LTS** (mín. 22.12; Angular 22+ pide 22.22.3 o 24.15) | Scripts, build, apps | Todos |
| **git** | Versionar | Todos |
| **GitHub CLI (`gh`)** | Crear el repo, PRs, configurar Pages | Quien da de alta; agentes |
| **Claude Code** (CLI, app de escritorio o IDE) | Ejecutar las skills (agentes) | Diseño y desarrollo |
| **Figma Desktop** + plugin **Desktop Bridge** | Leer y escribir variables y componentes | Diseño |
| Token personal de Figma (`figd_…`) | MCP `figma-console` | Diseño |

Comprueba todo con:
```bash
npm run doctor
```

## 2. Inicio rápido (5 minutos)

**¿Primera vez?** Abre esta carpeta con tu agente y escribe "Empecemos". Te hará preguntas según tu rol (skill `ds-inicio`). Guía: [docs/00-empezar.md](docs/00-empezar.md).

```bash
npm install
npm run check      # tokens → validación (capas + contraste WCAG por tema) → código generado → lint
npm test           # axe, requisitos MUST, CSS, React Native, round trip de Figma simulado y ataques a los gates
npm run dev        # playground en http://localhost:4321 (se recarga al editar specs/)
```

El **playground** es la guía viva: tokens, cada componente con todas sus variantes, props editables en vivo y el snippet para HTML, React, Vue, Angular y React Native. Es lo que GitHub Pages publica por defecto.

Prueba el ciclo completo: cambia `"$value"` de `brand.500` en `specs/tokens/primitives/color.json`, guarda y mira el playground. Si el color no tiene contraste suficiente, `npm run check` lo rechaza y dice dónde.

## 3. Nuevo cliente: de plantilla a repo publicado

**Una vez:** sube este boilerplate a GitHub y márcalo como plantilla (*Settings → General → Template repository*).

**Por cada cliente** (o pide a Claude `/ds-onboard`, que hace todo esto preguntando lo que falte):

```bash
# 1. Repo nuevo desde la plantilla
gh repo create acme-inc/acme-ds --template <tu-org>/ds-boilerplate --private --clone
cd acme-ds && npm install

# 2. Personalizar: nombre, scope npm, prefijo CSS, color de marca (paleta OKLCH de 12 pasos), GitHub y Figma
npm run init -- --name "Acme Design" --owner acme-inc --repo acme-ds --prefix acme --brand "#0F766E" \
                --figma-url "https://www.figma.com/design/<id>/<nombre>" --yes

# 3. Primer commit y GitHub
git add -A && git commit -m "chore: alta de Acme Design" && git push
npm run github:setup        # etiquetas, GitHub Pages (Actions) y protección de main · pide confirmación en cada paso

# 4. Figma (ver sección 4)
```

Después, revisa el **contenido de ejemplo** que trae la plantilla (logo de muestra, producto `secundario` y pantallas Inicio y Login): qué cambiar o borrar en [docs/02-nuevo-cliente.md § 3](docs/02-nuevo-cliente.md#3-reemplazar-el-contenido-de-ejemplo).

`init` reescribe `ds.config.json`, genera la paleta `brand` con tu color exacto en el paso 500, cambia el scope `@ds/` → `@acme-inc/` en paquetes, adaptadores y apps, y vuelve a ejecutar tokens, validación de contraste, generación y playground. Si la marca no alcanza 4.5:1 con texto blanco, te lo dice y propone qué ajustar. Detalle: [docs/02-nuevo-cliente.md](docs/02-nuevo-cliente.md).

## 4. Lado diseñador

No necesitas usar la terminal: trabajas en Figma y le pides a Claude (app de escritorio, pestaña Code, con este repo abierto) lo que necesites.

**Conexión (una vez por equipo):**
1. Crea un token en Figma → *Settings → Security → Personal access tokens* con scopes File content (read), File versions (read), Variables (read) y Comments (read/write). No lo pegues en ningún chat.
2. Registra el MCP en Claude Code (en una terminal, una sola vez):
   ```bash
   claude mcp add figma-console -s user -e FIGMA_ACCESS_TOKEN=figd_TU_TOKEN -e ENABLE_MCP_APPS=true -- npx -y figma-console-mcp@1.40.9
   ```
3. En Figma Desktop: *Plugins → Development → Import plugin from manifest…* y elige `~/.figma-console-mcp/plugin/manifest.json` (se crea al arrancar el MCP la primera vez).
4. Abre el archivo del sistema y ejecuta el plugin **Figma Desktop Bridge**.

**Qué pedirle a Claude:**

| Quieres… | Escribe | Qué pasa |
|---|---|---|
| Pasar al sistema un archivo de producto (pantallas con valores sueltos) | `/ds-figma-intake` + enlace ([prompt listo](docs/08-prompt-disenador.md)) | Mide el archivo, te entrevista por fases (primitivos → semánticos → componentes → pantallas) y entrega un PR por fase; guarda tus decisiones en `specs/intake/` |
| Montar Figma desde cero | `/ds-figma-bootstrap` | Crea colecciones (Primitives, Semantic Light/Dark, Typography Desktop/Mobile), text styles, sombras y cada componente con todas sus variantes, ligado a variables; verifica que el round trip da diff vacío |
| Llevar al código un cambio que hiciste en Figma | `/ds-figma-to-specs` | Detecta qué cambió con extractores (no con capturas), lo valida (contraste incluido) y abre un PR con el semver calculado |
| Traer a Figma lo que se aprobó en el repo | `/ds-specs-to-figma` | Regenera variables y componentes afectados |
| Saber si diseño y código están alineados | `/ds-guardian` | Informe ✔/✖/○ de las tres superficies; si hay conflicto, lo escala a una persona |
| Proponer un componente | `/ds-new-component` | Contrato + requisitos + código en todos los frameworks + Figma + pruebas |

Convenciones de Figma (nombres, colecciones, code syntax, qué no puede expresar Figma): [docs/03-disenador.md](docs/03-disenador.md).

## 5. Lado desarrollador

```bash
git clone https://github.com/<dueño>/<repo>.git && cd <repo>
npm install
npm run check && npm test
npm run add:app -- --framework react --name web     # o next | astro | vue | angular | react-native | vanilla
npm run dev -w apps/web
```

**Reglas del juego** (las hace cumplir el CI):
- Los estilos de los componentes **no se escriben**: salen del contrato. Para cambiarlos, cambia `specs/` (o pide a Claude `/ds-code-to-specs` que proponga el cambio).
- En tu app solo usas tokens **semánticos**: `var(--color-bg-canvas)`, `var(--space-inset-md)`, `useToken('space.stack.md')` en React Native. Hex, px, rem o primitivos fallan en `npm run lint:consumption`.
- Todo cambio entra por PR; el CI corre los gates, calcula el semver y comenta el informe de coherencia.

**Conectar un repo que ya existe** (otro equipo, otro repo):
```bash
npm run add:app -- --framework vue --target ../app-existente   # copia el adaptador e imprime los pasos
# en ../app-existente: .npmrc → @<scope>:registry=https://npm.pkg.github.com
npm install @<scope>/core @<scope>/css @<scope>/tokens
```
Detalle: [docs/04-desarrollador.md](docs/04-desarrollador.md).

## 6. Frameworks

Mismo contrato, mismas clases o estilos, adaptador idiomático por framework. Verificados con Node 24: React 19 + Vite 8, Next.js 16 (servidor y exportación estática), Astro 7, Vue 3 + Vite 8, Angular 22, Expo (React Native) y HTML con Vite. Con un Node anterior `add:app` usa Angular 21 y Astro 6.

| Framework | Crear app conectada | Usar | Estilos | Guía |
|---|---|---|---|---|
| HTML puro | `npm run add:app -- --framework vanilla --name web` | `renderButton({ variant: 'primary' }, { label: 'Guardar' })` o el HTML del playground | `@ds/css/ds.css` | [vanilla](docs/frameworks/vanilla.md) |
| React | `npm run add:app -- --framework react --name web` | `<Button variant="primary">Guardar</Button>` | `@ds/css/ds.css` | [react](docs/frameworks/react.md) |
| Next.js (App Router) | `npm run add:app -- --framework next --name web` | `<Button href="/docs" linkAs={Link}>Docs</Button>` (Server Components) | `layout.tsx → import '@ds/css/ds.css'` | [next](docs/frameworks/next.md) |
| Astro | `npm run add:app -- --framework astro --name web` | `<Button variant="primary">Guardar</Button>` (cero JS en el cliente) | `import '@ds/css/ds.css'` en la página o layout | [astro](docs/frameworks/astro.md) |
| Vue | `npm run add:app -- --framework vue --name web` | `<DsButton variant="primary">Guardar</DsButton>` | `@ds/css/ds.css` | [vue](docs/frameworks/vue.md) |
| Angular | `npm run add:app -- --framework angular --name web` | `<ds-button variant="primary">Guardar</ds-button>` | `styles.css → @import '@ds/css/ds.css'` | [angular](docs/frameworks/angular.md) |
| React Native (Expo) | `npm run add:app -- --framework react-native --name mobile` | `<Button variant="primary">Guardar</Button>` | `@ds/native` (temas light/dark) | [react-native](docs/frameworks/react-native.md) |
| Otro (Svelte, Solid, Lit…) | skill `/ds-add-framework` | clases de `@ds/core` | `@ds/css/ds.css` | [arquitectura](docs/01-arquitectura.md) |

`@ds/` es el scope por defecto: después de `npm run init` es el tuyo (`@acme-inc/`).

## 7. Despliegue

| Qué | Cómo | Dónde |
|---|---|---|
| Playground o cualquier app web | Push a `main` → workflow `pages.yml` | GitHub Pages (`ds.config.json → github.pagesApp`) |
| App web en Vercel / Netlify | Importar el repo; raíz `apps/<app>`; build `npm run build` | [docs/05-despliegue.md](docs/05-despliegue.md) |
| App React Native | `eas build` / `eas submit` (Expo) | App Store / Google Play |
| Paquetes para otros repos | `git tag v1.0.0 && git push origin v1.0.0` → `release.yml` | GitHub Packages |

## 8. GitHub y automatización

| Workflow | Cuándo | Qué hace |
|---|---|---|
| `ci.yml` (check `verify`) | Cada PR y push a main | Tokens, contratos, contraste por tema, código generado al día, lint de consumo, pruebas, build de todas las apps, semver comentado en el PR |
| `coherence.yml` | Cada PR | Informe de coherencia (contrato + código; Figma "no medido" en CI) comentado en el PR |
| `pages.yml` | Push a main | Publica la app de `pagesApp` en GitHub Pages |
| `release.yml` | Tag `vX.Y.Z` | Gates + publica `tokens`, `core`, `css`, `native` en GitHub Packages + release con notas |
| `claude.yml` (opcional) | `@claude` en un PR/issue, o etiqueta `guardian` | Claude Code en GitHub: responde, corrige o corre `ds-guardian`. Requiere el secreto `ANTHROPIC_API_KEY` |

Flujo del diseñador: cambia en Figma → `/ds-figma-to-specs` → PR `figma/<tema>` → CI → revisión → merge → `/ds-specs-to-figma` si hace falta.
Flujo del desarrollador: rama → cambio en `specs/` o en su app → PR → CI → revisión → merge → Pages y, al taggear, paquetes.
Detalle (protección de ramas, secretos, CODEOWNERS): [docs/06-github-y-agentes.md](docs/06-github-y-agentes.md).

## 9. Agentes

| Skill | Para qué |
|---|---|
| `ds-inicio` | Asistente de inicio: guía a diseño o desarrollo con preguntas y termina en un plan para aprobar |
| `ds-onboard` | Alta de cliente completa |
| `ds-figma-bootstrap` | Figma desde cero (variables, estilos, componentes, verificación) |
| `ds-figma-intake` | Archivo de Figma de producto → tokens, componentes y pantallas, por entrevista y PR por fase (ADR-0007) |
| `ds-specs-to-figma` / `ds-figma-to-specs` | Sincronizar en cada dirección, siempre por PR |
| `ds-code-to-specs` | Llevar decisiones nacidas en código al contrato |
| `ds-new-component` | Componente nuevo en todas las superficies |
| `ds-add-framework` | App nueva o framework nuevo |
| `ds-guardian` | Coherencia de las tres superficies con precedencia por tipo de decisión (ADR-0004) |
| `ds-release` | Semver, changelog, tag y publicación |
| `ds-adr` | Decisiones de arquitectura con plantilla de 7 partes |

Modelo recomendado: **Claude Opus** para montar y extender la infraestructura; **Claude Sonnet** para la operación diaria (sincronizar, revisar PRs, `claude.yml`). Reglas para cualquier agente: [AGENTS.md](AGENTS.md).

## 10. Referencia de comandos

| Comando | Qué hace |
|---|---|
| `npm run doctor` | Diagnóstico de entorno (no imprime secretos) |
| `npm run init -- [flags]` | Alta de cliente; sin flags pregunta |
| `npm run check` | `tokens` + `validate` + `generate` + `lint:consumption` |
| `npm run tokens` | DTCG → CSS, Sass, Tailwind v4, JS, React Native, JSON, Figma |
| `npm run validate` | Esquema, capas, coherencia del contrato, contraste WCAG 2.2 AA en cada tema, `ds.config.json` |
| `npm run generate [-- --check]` | `core` (JS + tipos), `css`, `native`; `--check` falla si algo está desactualizado |
| `npm run lint:consumption [-- ruta]` | Solo tokens semánticos en apps y adaptadores |
| `npm test` | Comprueba que lo generado está al día y ejecuta las pruebas (`tests/*.test.mjs`) |
| `npm run verify:adapters [-- react vue…]` | Crea una app por framework en una copia temporal, la compila (tipos incluidos) y pasa axe al HTML estático. Necesita red; en CI corre en matriz |
| `npm run dev [-- --port 4321]` | Playground con recarga |
| `npm run build` | `check` + playground estático |
| `npm run diff [ref]` | Semver de los specs contra una rama o tag (escribe `spec-diff.md`) |
| `npm run coherence [-- --ci] [-- --base ref]` | Informe de coherencia (escribe `coherence-report.md`) |
| `npm run figma:payload [-- Componente…]` | Scripts listos para Figma en `scripts/figma/.payload/` |
| `npm run roundtrip` / `roundtrip:tokens [-- --apply]` | Figma vs contrato (componentes / variables) |
| `npm run add:app -- --framework <fw> --name <app> \| --target <ruta>` | Crear o conectar una app |
| `npm run github:setup [-- --yes --reviews 1 --code-owners]` | Etiquetas, Pages y protección de main |
| `node scripts/set-version.mjs <x.y.z>` | Versión de los paquetes (lo usa `release.yml`) |

## 11. Estructura

```
├── ds.config.json            # lo único que cambia entre clientes (npm run init)
├── specs/                    # CONTRATO: tokens DTCG, componentes, requisitos, ADR, esquemas, changelog
├── packages/
│   ├── tokens/               # build.mjs → dist/ (CSS, Sass, Tailwind, JS, React Native, Figma)
│   ├── core/                 # GENERADO · contratos JS + .d.ts + clases BEM (sin framework)
│   ├── css/                  # GENERADO · components.css + base.css (+ dist/ds.css)
│   └── native/               # GENERADO · estilos React Native por tema
├── adapters/                 # componentes por framework (copiados a las apps con add:app)
│   ├── react/ astro/ vue/ angular/ react-native/ vanilla/
│   ├── next/example/         # Next.js usa el adaptador de React + layout, página y next.config
│   └── _shared/app.css       # maquetación de la pantalla de ejemplo (solo tokens)
├── apps/playground/          # guía viva en HTML puro → GitHub Pages
├── scripts/                  # init, doctor, generate, validate, lint, diff, coherence, add-app, figma/*
├── tests/                    # node:test: axe, requisitos, core ↔ css, native, round trip Figma simulado (fixtures/: datos propios de las pruebas)
├── .claude/skills/           # 12 agentes (skills) · settings.json (permisos) · launch.json (vista previa del playground en Claude Code)
├── .mcp.json                 # MCP de Figma (figma-console + Dev Mode)
├── .github/                  # CI, coherencia, Pages, release, Claude; plantillas de PR e issues
├── AGENTS.md · CLAUDE.md     # reglas para agentes
└── docs/                     # guías por rol, por framework, despliegue, problemas frecuentes
```

## 12. Documentación
- [docs/01-arquitectura.md](docs/01-arquitectura.md) · cómo funciona por dentro (capas, generación, temas, precedencia)
- [docs/02-nuevo-cliente.md](docs/02-nuevo-cliente.md) · alta paso a paso y checklist de entrega
- [docs/03-disenador.md](docs/03-disenador.md) · Figma: conexión, convenciones, flujos
- [docs/04-desarrollador.md](docs/04-desarrollador.md) · contrato, componentes nuevos, apps, pruebas
- [docs/05-despliegue.md](docs/05-despliegue.md) · Pages, Vercel, Netlify, EAS, paquetes
- [docs/06-github-y-agentes.md](docs/06-github-y-agentes.md) · protección, secretos, workflows, Claude en GitHub
- [docs/07-problemas-frecuentes.md](docs/07-problemas-frecuentes.md)
- [docs/08-prompt-disenador.md](docs/08-prompt-disenador.md) · prompt listo para pasar un Figma de producto al sistema
- [docs/frameworks/](docs/frameworks/) · React, Next.js, Astro, Vue, Angular, React Native, HTML puro
- [specs/adr/](specs/adr/) · decisiones de arquitectura

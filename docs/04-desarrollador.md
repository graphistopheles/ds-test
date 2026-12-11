# Guía para desarrollo

## 1. Puesta en marcha
```bash
git clone https://github.com/<dueño>/<repo>.git && cd <repo>
nvm use            # Node 24 (.nvmrc)
# npm install ya construye los tokens y genera el código (script "prepare")
npm install
npm run doctor
npm run check && npm test
npm run dev        # playground: http://localhost:4321
```

## 2. Qué se edita y qué no
- **Sí**: `specs/**` (por PR), `adapters/<fw>/src/**` (estructura y a11y), `apps/**`, `scripts/**`, `tests/**`.
- **No**: `packages/*/src` y `packages/*/dist` (generados). Si los tocas, `generate --check` falla en CI.

## 3. Ciclo de un cambio en el contrato
```bash
git switch -c feat/button-loading
# 1. edita specs/components/button.spec.json (+ specs/requirements/button.a11y.md si cambia comportamiento)
npm run check          # tokens, validación, contraste, generación, lint
npm test
npm run diff           # ¿patch, minor o major? sube "version" del componente
git commit -am "feat(button): estado loading" && git push -u origin HEAD
gh pr create --fill --label component
```
El CI comenta el semver y el informe de coherencia. Tras el merge, diseño ejecuta `/ds-specs-to-figma` (o tú, si tienes el MCP).

### Añadir una prop con estilos
1. `props.<prop>` con `type`, `values`, `default`, `description`.
2. `variants.<prop>.<valor>.<parte>` con tokens **semánticos**; estados propios en `variants.<prop>.<valor>.states`.
3. Si la prop cambia la estructura (no solo el estilo), actualiza los 6 adaptadores (`react`, `astro`, `vue`, `angular`, `react-native`, `vanilla`; Next.js usa el de React).

### Añadir un token semántico
En `specs/tokens/semantic/*.json` como alias a un primitivo (`"{brand.600}"`), en **todos** los modos que correspondan (`color.light.json` y `color.dark.json`). Con ADR si cambia la arquitectura.

## 4. Componentes nuevos
Skill `/ds-new-component` o a mano siguiendo `.claude/skills/ds-new-component/SKILL.md`. `npm run generate` lista los adaptadores que faltan:
```
⚠ adapters/react: falta Tooltip (ver skill ds-new-component)
```

## 5. Apps
```bash
npm run add:app -- --framework react --name web
npm run dev -w apps/web
npm run build -w apps/web
```
Qué hace y qué queda en la app: [frameworks/](frameworks/).

En la app (capa "extensions") puedes maquetar libremente **con tokens semánticos**:
```css
.dashboard { display: grid; gap: var(--space-stack-lg); padding: var(--space-inset-xl); }
```
```tsx
<Button className="dashboard-cta">Crear</Button>   // permitido, pero si se repite, coherence lo propone como variante
```
`npm run lint:consumption` revisa toda la app (salvo salidas de build, `public/`, configuración y pruebas) y rechaza:
- colores: `#fff`, `rgb()`/`hsl()`/`oklch()`/`color-mix()`…, y nombres (`color: tomato`);
- medidas: `16px`, `1rem`, `1.2em`, `12pt`, `40ch`… (se permiten `%`, `vh`/`vw`, `fr` y `0`);
- `bg-[…]` (Tailwind arbitrario), `var(--brand-500)` (primitivo) y números en estilos de React Native (`padding: 12`, `top: 4`).

Es un lint por expresiones regulares, rápido y sin dependencias; para cobertura total en equipos grandes, añade stylelint (`color-named`, `unit-allowed-list`) y `eslint-plugin-react-native`. Excepción justificada: comentario `ds-lint-ignore <motivo>` en la línea.

### Cascada: tu CSS y el del sistema
Los estilos del sistema viven en subcapas de las capas estándar: `@layer base.ds` y `@layer components.ds` (con tu prefijo), y `ds.css` declara `@layer theme, base, components, utilities;`.
- Tu CSS **sin capa** gana siempre: es la capa "extensions". Evita selectores globales sin capa que alcancen a los componentes (`a { color: … }`, `button { … }`); ponlos en `@layer base { … }`.
- Con Tailwind v4, en cualquier orden de import: utilidades > componentes > preflight (verificado en navegador con `ds.css` antes y después de Tailwind). Lo que escribas directamente en `@layer components { … }` sin subcapa también gana a los componentes del sistema.
- Con Tailwind, su preflight (reglas directas en `base`) gana a `base.css` del sistema (`base.ds`) donde coinciden: por ejemplo, `a { color: inherit }` deja los enlaces sueltos sin `--color-text-link`. Si quieres los estilos base del sistema, re-decláralos en tu `@layer base { … }` o no uses `base.css`. A los componentes no les afecta.

### Tema oscuro
- Web: `document.documentElement.dataset.theme = 'dark' | 'light'`; sin atributo sigue al sistema (`prefers-color-scheme`).
- React Native: `<DsThemeProvider theme="dark">` o sin `theme` para seguir al sistema.

### Valores de tokens en JS (gráficos, canvas, correos)
```js
import { cssVars, values, copy } from '@ds/tokens';
ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--color-bg-fill-primary'); // respeta el tema
values['color.bg.fill-primary']; // valor del tema base (sin temas)
copy.action.save;                // "Guardar"
```

### Tailwind (opcional)
```css
@import 'tailwindcss';
@import '@ds/tokens/theme.css';   /* escalas por defecto anuladas: solo utilidades semánticas */
```
`bg-fill-primary`, `p-inset-md`, `gap-stack-lg`, `text-heading-h2`, `rounded-surface`. `bg-blue-500` o `p-4` no existen.

## 6. Pruebas
| Archivo | Qué verifica |
|---|---|
| `tests/a11y.test.mjs` | axe sobre el playground completo (todas las variantes) y requisitos MUST etiquetados `[archivo.a11y]` |
| `tests/core.test.mjs` | Cada clase que devuelve el resolutor existe en `components.css`; defaults; precedencia de `disabled` |
| `tests/native.test.mjs` | Estilos de React Native resueltos en cada tema e interacción |
| `tests/figma.test.mjs` | `push-variables` → `extract-variables` → `roundtrip:tokens` = diff vacío (API de Figma simulada) |
| `tests/gates.test.mjs` | Ataques a los gates: lint (formas de esquivarlo y falsos positivos), foco visible eliminado, colores no interpretables u `oklch` sin contraste, ejemplos fuera de la API, semver de cambios de layout/elemento, `init` con valores inválidos, código generado al día |
| `tests/a11y.test.mjs` (seguridad) | Clases, valores de props y `href` (`javascript:`) no inyectan HTML; card interactiva sin controles anidados; ids únicos |

Las plantillas de `add:app` no traen pruebas de componentes (añade Vitest + Testing Library o el runner de tu framework si las necesitas). Lo que sí se verifica siempre: `npm run verify:adapters` compila cada adaptador con su chequeo de tipos y pasa axe al HTML estático (job `adapters` de CI), y `npm run build --workspaces --if-present` compila las apps del monorepo.

### Seguridad de los adaptadores
- `@ds/core` solo emite clases con valores del contrato: un valor desconocido vuelve al default (no llega al HTML).
- `safeHref()` (en `@ds/core`) deja pasar rutas relativas, `#anclas`, `http(s)`, `mailto` y `tel`; cualquier otro esquema (`javascript:`, `data:`) se sustituye por un destino inerte. Lo usan todos los adaptadores.
- El adaptador HTML escapa textos y atributos; `icon`, `eyebrow`, `footer` y `body` son HTML **de confianza** (no les pases datos de usuarios).

## 7. Consumir el sistema desde otro repo
1. `npm run add:app -- --framework <fw> --target ../otro-repo` (copia el adaptador).
2. En el otro repo, `.npmrc`:
   ```
   @<scope>:registry=https://npm.pkg.github.com
   ```
   y `npm login --scope=@<scope> --auth-type=legacy --registry=https://npm.pkg.github.com` (usuario de GitHub + token clásico con `read:packages`). En CI usa `NODE_AUTH_TOKEN`.
3. `npm install @<scope>/core @<scope>/css @<scope>/tokens` (React Native: `core`, `native`, `tokens`).
4. Importa `@<scope>/css/ds.css` una vez.

## 8. Mantenimiento
- `npm run coherence` antes de un release y cuando el CI comente deriva.
- Actualizar dependencias: `npm outdated`, `npm update`; Style Dictionary es la única dependencia de build de los tokens.
- Los scripts no usan IA: si cambias `scripts/generate.mjs` o el motor de Figma, actualiza las pruebas y la proyección (`scripts/lib/figma-projection.mjs`).

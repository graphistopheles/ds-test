// Borde "specs → código". Determinístico (sin IA): la misma entrada produce siempre la misma salida.
//   node scripts/generate.mjs          → escribe las salidas agnósticas de framework:
//       packages/core/src     contratos JS + tipos .d.ts + resolutor de clases BEM   (cualquier framework web)
//       packages/css/src      components.css (estilos de cada contrato) + base.css     (cualquier web, incluso HTML puro)
//       packages/native/src   resolutores de estilo para React Native                 (React Native / Expo)
//       packages/css/dist/ds.css  bundle tokens + base + componentes (una sola hoja para HTML puro)
//   node scripts/generate.mjs --check  → falla si lo generado no coincide con los specs (CI)
// Los adaptadores por framework (adapters/<framework>) se escriben a mano sobre estas salidas: HTML, semántica y a11y.
import fs from 'node:fs';
import path from 'node:path';
import { loadIcons } from './lib/icons.mjs';
import { ROOT, CONFIG, PREFIX, SCOPE, TEXT_CASE, loadSpecs, normalizeCascade, modifierProps, partsOf, stylesToCss, STATE_ORDER, STATE_SELECTOR, camel, kebab } from './lib/specs.mjs';

const CHECK = process.argv.includes('--check');
const files = new Map(); // ruta relativa → contenido
const put = (rel, content) => files.set(rel, content);
const JS_HEADER = (src) => `// GENERADO desde ${src} por scripts/generate.mjs. No editar a mano:\n// cambia el spec y ejecuta \`npm run generate\`.\n`;
const CSS_HEADER = (src) => `/* GENERADO desde ${src} por scripts/generate.mjs. No editar a mano. */\n`;
const specs = loadSpecs();

const tsType = (p) => (p.type === 'enum' ? p.values.map((v) => `'${v}'`).join(' | ') : p.type === 'boolean' ? 'boolean' : 'string');
const doc = (p, indent = '  ') => (p.description ? `${indent}/** ${p.description} */\n` : '');

// =====================================================================
// 1. packages/core · contratos + clases (sin framework)
// =====================================================================
put(
  'packages/core/src/_runtime.js',
  `${JS_HEADER('ds.config.json')}/**
 * Clases BEM por parte de la anatomía. Los modificadores (--prop-valor) van solo en la raíz;
 * las partes heredan la variante por selector en components.css.
 */
export function classes(block, parts, modifiers, defaults, props = {}, allowed = {}) {
  const p = { ...defaults };
  for (const [k, v] of Object.entries(props)) if (v !== undefined && v !== null) p[k] = v;
  // Solo valores del contrato: un valor desconocido (error o entrada no confiable) vuelve al default y nunca llega al HTML.
  const ok = (m) => p[m] !== undefined && (!allowed[m] || allowed[m].includes(String(p[m])));
  for (const m of modifiers) if (p[m] !== undefined && !ok(m)) devWarn(\`\${block}: \${m}="\${String(p[m])}" no está en el contrato (\${allowed[m].join(', ')}); se usa el valor por defecto.\`);
  const value = (m) => (ok(m) ? String(p[m]) : defaults[m] !== undefined ? String(defaults[m]) : undefined);
  const root = [block, ...modifiers.filter((m) => value(m) !== undefined).map((m) => \`\${block}--\${m}-\${value(m)}\`)];
  return Object.fromEntries(parts.map((part) => [part, part === 'root' ? root.join(' ') : \`\${block}__\${part}\`]));
}

/** Une clases ignorando vacíos: cx('a', cond && 'b', undefined) → 'a b'. */
export const cx = (...list) => list.filter(Boolean).join(' ');

const warned = new Set();
/** Aviso en desarrollo (una vez por mensaje). En producción (NODE_ENV=production) no hace nada. */
export function devWarn(message) {
  // Sin typeof: Vite, Next.js, Metro y webpack reemplazan el texto process.env.NODE_ENV en el build. Sin bundler,
  // process no existe, la lectura lanza y se trata como desarrollo.
  let prod = false;
  try {
    prod = process.env.NODE_ENV === 'production';
  } catch {}
  if (prod || warned.has(message)) return;
  warned.add(message);
  console.warn(\`[design system] \${message}\`);
}

const SAFE_SCHEMES = ['http:', 'https:', 'mailto:', 'tel:'];
/**
 * href seguro para enlaces del sistema: relativo, #ancla, http(s), mailto o tel. Cualquier otro esquema
 * (javascript:, data:, vbscript:…) se sustituye por un destino inerte. Los navegadores ignoran espacios y
 * caracteres de control dentro del esquema ("java\\tscript:"), así que se quitan antes de comprobarlo.
 */
export function safeHref(href) {
  if (href === undefined || href === null || href === '') return undefined;
  const s = String(href);
  let probe = '';
  for (const ch of s) if (ch.charCodeAt(0) > 32 && ch.charCodeAt(0) !== 127) probe += ch;
  const scheme = /^[a-z][a-z0-9+.-]*:/i.exec(probe);
  return !scheme || SAFE_SCHEMES.includes(scheme[0].toLowerCase()) ? s : 'about:blank#bloqueado';
}

/** Parte que representa value sobre max, entre 0 y 100 (ADR-0016). Un dato no numérico o un máximo no positivo valen 0. */
export function dataPercent(value, max = 100) {
  const p = (Number(value) / Number(max)) * 100;
  return Number(max) > 0 && Number.isFinite(p) ? Math.round(Math.min(Math.max(p, 0), 100) * 100) / 100 : 0;
}
`,
);
put(
  'packages/core/src/_runtime.d.ts',
  `${JS_HEADER('ds.config.json')}export declare function classes<P extends string>(block: string, parts: readonly P[], modifiers: readonly string[], defaults: Record<string, unknown>, props?: Record<string, unknown>, allowed?: Record<string, readonly string[]>): Record<P, string>;
export declare const cx: (...list: unknown[]) => string;
/** Aviso en desarrollo (una vez por mensaje); no hace nada con NODE_ENV=production. */
export declare function devWarn(message: string): void;
/** href seguro: relativo, #ancla, http(s), mailto o tel; otros esquemas → destino inerte. */
export declare function safeHref(href: string | undefined | null): string | undefined;
/** Parte que representa value sobre max, entre 0 y 100 (ADR-0016). */
export declare function dataPercent(value: string | number | undefined, max?: string | number): number;
export interface Example { name: string; props: Record<string, unknown>; content?: Record<string, string> }
`,
);

for (const { file, spec: raw } of specs) {
  const spec = normalizeCascade(raw);
  const id = camel(spec.name);
  const block = `${PREFIX}-${kebab(spec.name)}`;
  const props = Object.entries(spec.props).filter(([, p]) => p.type !== 'slot');
  const slots = Object.entries(spec.props).filter(([, p]) => p.type === 'slot');
  const defaults = Object.fromEntries(props.filter(([, p]) => p.default !== undefined).map(([k, p]) => [k, p.default]));
  const parts = Object.keys(spec.anatomy);
  const mods = modifierProps(spec);
  const meta = { name: spec.name, version: spec.version, status: spec.status, level: spec.level, block, spec: file, requirements: (spec.requirements ?? []).map((r) => `specs/${r}`), figma: spec.figma?.component ?? spec.name };

  put(
    `packages/core/src/${id}.js`,
    `${JS_HEADER(file)}import { classes } from './_runtime.js';

/** ${spec.purpose} */
export const ${id}Meta = ${JSON.stringify(meta)};
export const ${id}Defaults = ${JSON.stringify(defaults)};
export const ${id}Parts = ${JSON.stringify(parts)};
export const ${id}Modifiers = ${JSON.stringify(mods)};
export const ${id}Values = ${JSON.stringify(Object.fromEntries(mods.map((m) => [m, spec.props[m]?.type === 'boolean' ? ['true', 'false'] : (spec.props[m]?.values ?? [])])))};
export const ${id}Slots = ${JSON.stringify(Object.fromEntries(slots.map(([k, p]) => [k, { required: !!p.required, description: p.description ?? '' }])))};
export const ${id}Examples = ${JSON.stringify(raw.examples ?? [], null, 2)};

/** Clases por parte de la anatomía para un conjunto de props. */
export function ${id}(props = {}) {
  return classes('${block}', ${id}Parts, ${id}Modifiers, ${id}Defaults, props, ${id}Values);
}
`,
  );
  put(
    `packages/core/src/${id}.d.ts`,
    `${JS_HEADER(file)}import type { Example } from './_runtime';

/** ${spec.purpose} */
export interface ${spec.name}Contract {
${props.map(([k, p]) => `${doc(p)}  ${k}${p.required ? '' : '?'}: ${tsType(p)};`).join('\n')}
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface ${spec.name}Content {
${slots.map(([k, p]) => `${doc(p)}  ${k}${p.required ? '' : '?'}: string;`).join('\n')}
}

export type ${spec.name}Part = ${parts.map((p) => `'${p}'`).join(' | ')};

export declare const ${id}Meta: ${JSON.stringify(meta)};
export declare const ${id}Defaults: ${JSON.stringify(defaults)};
export declare const ${id}Parts: readonly ${spec.name}Part[];
export declare const ${id}Modifiers: readonly string[];
export declare const ${id}Values: Record<string, readonly string[]>;
export declare const ${id}Slots: Record<keyof ${spec.name}Content, { required: boolean; description: string }>;
export declare const ${id}Examples: readonly Example[];
export declare function ${id}(props?: Partial<${spec.name}Contract>): Record<${spec.name}Part, string>;
`,
  );
}
// Iconos (ADR-0017): un trazo por nombre, desde specs/icons.
const { icons, licenseText, library, version: iconVersion } = loadIcons();
put(
  'packages/core/src/_icons.js',
  `${JS_HEADER('specs/icons')}/*! Dibujos de ${library} ${iconVersion}\n\n${licenseText}\n*/
import { devWarn } from './_runtime.js';

export const icons = ${JSON.stringify(icons, null, 2)};
export const iconNames = Object.keys(icons);

/** Trazo del icono (viewBox 0 0 24 24), o undefined si el nombre no existe. */
export function iconPath(name) {
  if (Object.prototype.hasOwnProperty.call(icons, name)) return icons[name];
  devWarn(\`Icon: "\${String(name)}" no está en specs/icons/icons.json; no se dibuja.\`);
  return undefined;
}
`,
);
put(
  'packages/core/src/_icons.d.ts',
  `${JS_HEADER('specs/icons')}export type IconName = ${Object.keys(icons).map((n) => `'${n}'`).join(' | ')};
export declare const icons: Readonly<Record<IconName, string>>;
export declare const iconNames: readonly IconName[];
/** Trazo del icono (viewBox 0 0 24 24), o undefined si el nombre no existe. */
export declare function iconPath(name: string): string | undefined;
`,
);
// Logo (ADR-0018): el SVG de specs/logo como imagen data:.
const logoSvg = fs.readFileSync(new URL('../specs/logo/logo.svg', import.meta.url), 'utf8').trim();
if (!/^<svg viewBox="[^"]+"/.test(logoSvg) || /<script|<foreignObject|\son\w+=|href=/i.test(logoSvg)) throw new Error('specs/logo/logo.svg: necesita viewBox y no admite scripts, eventos ni enlaces');
put('packages/core/src/_logo.js', `${JS_HEADER('specs/logo')}/** Logo de la marca como imagen data: (ADR-0018). */
export const logoSrc = ${JSON.stringify(`data:image/svg+xml,${encodeURIComponent(logoSvg)}`)};
`);
put('packages/core/src/_logo.d.ts', `${JS_HEADER('specs/logo')}/** Logo de la marca como imagen data: (ADR-0018). */
export declare const logoSrc: string;
`);
const ids = specs.map((s) => camel(s.spec.name));
put(
  'packages/core/src/index.js',
  `${JS_HEADER('specs/components')}export { cx, safeHref, dataPercent, devWarn } from './_runtime.js';
export { icons, iconNames, iconPath } from './_icons.js';
export { logoSrc } from './_logo.js';
${ids.map((id) => `export * from './${id}.js';`).join('\n')}
${ids.map((id) => `import { ${id}, ${id}Meta, ${id}Defaults, ${id}Parts, ${id}Modifiers, ${id}Slots, ${id}Examples } from './${id}.js';`).join('\n')}

/** Registro de componentes: lo usan el playground, las pruebas y los agentes. */
export const components = {
${specs.map(({ spec }) => { const id = camel(spec.name); return `  ${spec.name}: { meta: ${id}Meta, defaults: ${id}Defaults, parts: ${id}Parts, modifiers: ${id}Modifiers, slots: ${id}Slots, examples: ${id}Examples, classes: ${id} },`; }).join('\n')}
};
`,
);
put(
  'packages/core/src/index.d.ts',
  `${JS_HEADER('specs/components')}export { cx, safeHref, dataPercent, devWarn } from './_runtime';
export { icons, iconNames, iconPath, type IconName } from './_icons';
export { logoSrc } from './_logo';
export type { Example } from './_runtime';
${ids.map((id) => `export * from './${id}';`).join('\n')}
import type { Example } from './_runtime';
export interface ComponentEntry { meta: { name: string; version: string; status: string; level: string; block: string; spec: string; requirements: string[]; figma: string }; defaults: Record<string, unknown>; parts: readonly string[]; modifiers: readonly string[]; slots: Record<string, { required: boolean; description: string }>; examples: readonly Example[]; classes: (props?: any) => Record<string, string> }
export declare const components: Record<${specs.map((s) => `'${s.spec.name}'`).join(' | ')}, ComponentEntry>;
`,
);

// =====================================================================
// 2. packages/css · CSS puro con variables de los tokens
// =====================================================================
// Especificidad plana: los modificadores van dentro de :where(), así toda regla de una parte pesa (0,1,0) y los
// estados (0,2,0). La precedencia la decide el orden: base → variantes → compuestos → estados (disabled al final).
// Capas: el sistema vive en subcapas de las capas estándar de Tailwind v4 (base.<prefijo>, components.<prefijo>).
// Como esos nombres siempre son los mismos, el resultado no depende de si ds.css se importa antes o después de Tailwind:
// las utilidades (capa utilities) ganan a los componentes, y los componentes al preflight (capa base). Sin Tailwind,
// la declaración de orden de abajo fija lo mismo.
const LAYER_ORDER = '@layer theme, base, components, utilities;';
const BASE_LAYER = `base.${PREFIX}`;
const COMPONENTS_LAYER = `components.${PREFIX}`;
const decl = (list) => list.map(([k, v]) => `    ${k}: ${v};`).join('\n');
function componentCss({ file, spec: raw }) {
  const spec = normalizeCascade(raw);
  const block = `${PREFIX}-${kebab(spec.name)}`;
  const mod = (k, v) => `.${block}--${k}-${v}`;
  const sel = (part, ctx, state) => {
    const own = part === 'root' ? `.${block}${ctx ? `:where(${ctx})` : ''}` : `${ctx ? `:where(${ctx}) ` : ''}.${block}__${part}`;
    const sib = state === 'checked' && part !== 'root' ? [`${ctx ? `:where(${ctx}) ` : ''}:has(> :checked) > .${block}__${part}`] : [];
    return state ? [...STATE_SELECTOR[state].map((s) => own + s), ...sib].join(',\n  ') : own;
  };
  const rules = [];
  const emit = (entryParts, ctx, state, label) => {
    for (const [part, styles] of entryParts) {
      const d = stylesToCss(styles, state);
      if (d.length) rules.push(`  /* ${label} */\n  ${sel(part, ctx, state)} {\n${decl(d)}\n  }`);
    }
  };
  const contexts = [
    { entry: { ...spec.base, states: spec.states }, ctx: '', label: 'base' },
    ...Object.entries(spec.variants ?? {}).flatMap(([prop, values]) => Object.entries(values).map(([v, entry]) => ({ entry, ctx: mod(prop, v), label: `${prop}=${v}` }))),
    ...(spec.compounds ?? []).map((c) => ({ entry: c, ctx: Object.entries(c.when).map(([k, v]) => mod(k, v)).join(''), label: Object.entries(c.when).map(([k, v]) => `${k}=${v}`).join(' + ') })),
  ];
  // Reset de las partes con especificidad 0: neutraliza los estilos del navegador (botón gris, márgenes de h3/p).
  // Frente a resets de la app (preflight de Tailwind, normalize) protege el orden de capas (ver LAYER_ORDER).
  const all = Object.keys(spec.anatomy).map((p) => (p === 'root' ? `.${block}` : `.${block}__${p}`));
  rules.push(`  /* reset */\n  :where(${all.join(', ')}) {\n${decl([['box-sizing', 'border-box'], ['margin', '0'], ['padding', '0'], ['border', '0 solid'], ['background-color', 'transparent'], ['color', 'inherit'], ['font', 'inherit'], ['text-align', 'inherit'], ['text-decoration', 'none'], ['appearance', 'none'], ['border-collapse', 'collapse'], ['border-spacing', '0']])}\n  }`);
  for (const c of contexts) emit(partsOf(c.entry), c.ctx, null, c.label);
  for (const st of STATE_ORDER) for (const c of contexts) emit(Object.entries(c.entry.states?.[st] ?? {}), c.ctx, st, `${c.label} · ${st}`);
  return `/* ── ${spec.name} ${spec.version} · ${file} ── */\n${rules.join('\n')}`;
}
put(
  'packages/css/src/components.css',
  `${CSS_HEADER('specs/components')}/* Clases: .${PREFIX}-<componente> (raíz), .${PREFIX}-<componente>--<prop>-<valor> (variante), .${PREFIX}-<componente>__<parte>.
   Requiere las variables de ${SCOPE}/tokens/tokens.css. Todo vive en @layer ${COMPONENTS_LAYER} (subcapa de components).
   Cascada: el CSS de la app SIN capa gana siempre (es la capa "extensions"; cuidado con selectores globales como a { … }).
   Con o sin Tailwind v4, en cualquier orden de import: utilidades > componentes > preflight. */
${LAYER_ORDER}
@layer ${COMPONENTS_LAYER} {
${specs.map(componentCss).join('\n\n')}
}
`,
);
const themeModes = Object.entries(CONFIG.modes ?? {}).filter(([, m]) => m.kind === 'theme');
put(
  'packages/css/src/base.css',
  `${CSS_HEADER('ds.config.json')}/* Estilos base mínimos sobre tokens semánticos. Opcional: impórtalo si la app no tiene su propio reset. */
${LAYER_ORDER}
@layer ${BASE_LAYER} {
  :root {
    color-scheme: light${themeModes.some(([n]) => n === 'dark') ? ' dark' : ''};
  }
${themeModes.map(([n, m]) => `  ${m.selector} {\n    color-scheme: ${n === 'dark' ? 'dark' : 'light'};\n  }`).join('\n')}
  [data-theme='light'] {
    color-scheme: light;
  }
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
  body {
    margin: 0;
    background-color: var(--color-bg-canvas);
    color: var(--color-text-primary);
    font-family: var(--typography-family-ui);
    font-size: var(--typography-body-3-font-size);
    line-height: var(--typography-body-3-line-height);
    -webkit-font-smoothing: antialiased;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    color: inherit;
  }
  ::placeholder {
    color: var(--color-text-tertiary);
    opacity: 1;
  }
  a {
    color: var(--color-text-link);
  }
  a:hover {
    color: var(--color-text-link-hover);
  }
  :focus-visible {
    outline: var(--border-width-focus) solid var(--color-border-focus);
    outline-offset: var(--border-width-focus);
  }
  .${PREFIX}-visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
    border: 0;
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
    }
  }
}
`,
);

// =====================================================================
// 3. packages/native · React Native
// =====================================================================
put(
  'packages/native/src/_runtime.js',
  `${JS_HEADER('ds.config.json')}import { themes } from '${SCOPE}/tokens/native';

// Propiedades de texto: en React Native no se heredan de un View, así que se separan y se propagan a las partes.
const TEXT_KEYS = new Set(['color', 'fontSize', 'lineHeight', 'fontWeight', 'letterSpacing', 'fontFamily', 'textTransform', 'textAlign']);
const STATE_ORDER = ${JSON.stringify(STATE_ORDER)};
const TEXT_CASE = ${JSON.stringify(TEXT_CASE)};
const FLEX = { start: 'flex-start', end: 'flex-end', center: 'center', stretch: 'stretch', baseline: 'baseline', between: 'space-between' };

function toRN(prop, path, t) {
  const v = t[path];
  switch (prop) {
    case 'background': return { backgroundColor: v };
    case 'color': return { color: v };
    case 'border-color': return { borderColor: v };
    case 'border-width': return { borderWidth: v };
    case 'border-bottom-width': return { borderBottomWidth: v };
    case 'border-top-width': return { borderTopWidth: v };
    case 'border-right-width': return { borderRightWidth: v };
    case 'border-left-width': return { borderLeftWidth: v };
    case 'radius': return { borderRadius: v };
    case 'height': return { height: v };
    case 'min-height': return { minHeight: v };
    case 'size': return { width: v, height: v };
    case 'max-width': return { maxWidth: v, width: '100%' };
    case 'padding': return { padding: v };
    case 'padding-inline': return { paddingHorizontal: v };
    case 'padding-block': return { paddingVertical: v };
    case 'gap': return { gap: v };
    case 'typography': return { fontSize: t[path + '.font-size'], lineHeight: t[path + '.line-height'], fontWeight: t[path + '.font-weight'], letterSpacing: t[path + '.letter-spacing'], ...(TEXT_CASE[path.split('.')[1]] ? { textTransform: TEXT_CASE[path.split('.')[1]] } : {}) };
    case 'shadow': return typeof v === 'object' ? { ...v } : {};
    case 'opacity': return { opacity: v };
    case 'z-index': return { zIndex: v };
    default: return {}; // outline-*: React Native no tiene outline; el foco lo resuelve la plataforma
  }
}
function layoutRN(l) {
  const o = {};
  if (l.display === 'none') o.display = 'none';
  if (l.display === 'flex' || l.display === 'inline-flex') o.flexDirection = l.direction === 'column' ? 'column' : 'row';
  else if (l.direction) o.flexDirection = l.direction;
  if (l.display === 'inline-flex' || l.display === 'inline-block') o.alignSelf = 'flex-start';
  if (l.align) o.alignItems = FLEX[l.align];
  if (l.justify) o.justifyContent = FLEX[l.justify];
  if (l.wrap) o.flexWrap = 'wrap';
  if (l.width === 'full') o.alignSelf = 'stretch';
  if (l.width === 'fit' || l.width === 'auto') o.alignSelf = 'flex-start';
  if (l.center) o.alignSelf = 'center';
  if (l.overflow === 'hidden') o.overflow = 'hidden';
  if (l.textAlign) o.textAlign = l.textAlign === 'end' ? 'right' : l.textAlign === 'start' ? 'left' : 'center';
  if (l.overlay) Object.assign(o, { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 });
  if (l.visuallyHidden) o.display = 'none';
  return o; // position sticky, cursor, transition, whitespace…: sin equivalente en React Native
}
function apply(out, parts, t) {
  for (const [part, styles] of Object.entries(parts ?? {})) {
    const o = (out[part] ??= {});
    for (const [prop, v] of Object.entries(styles)) Object.assign(o, prop === 'layout' ? layoutRN(v) : toRN(prop, v, t));
  }
}

/**
 * Estilos de React Native por parte: { root: { view, text }, label: { view, text } }.
 * interaction: { pressed, hovered, focused, disabled, invalid } (los dos últimos se deducen de las props si existen).
 * theme: 'light' | 'dark' | un mapa propio con las mismas claves.
 */
export function resolveNative(spec, props = {}, interaction = {}, theme = 'light') {
  const t = typeof theme === 'string' ? themes[theme] ?? themes.light : theme;
  const p = { ...spec.defaults };
  for (const [k, v] of Object.entries(props)) if (v !== undefined && v !== null) p[k] = v;
  const matches = (when) => Object.entries(when).every(([k, v]) => String(p[k]) === String(v));
  const out = {};
  apply(out, spec.base.default, t);
  for (const [k, values] of Object.entries(spec.variants)) apply(out, values[String(p[k])]?.default, t);
  for (const c of spec.compounds) if (matches(c.when)) apply(out, c.default, t);
  const active = {
    hover: !!interaction.hovered,
    focus: !!interaction.focused,
    'focus-visible': !!interaction.focused,
    active: !!interaction.pressed,
    checked: interaction.checked ?? p.checked === true,
    invalid: interaction.invalid ?? p.invalid === true,
    disabled: interaction.disabled ?? p.disabled === true,
  };
  for (const s of STATE_ORDER) {
    if (!active[s]) continue;
    apply(out, spec.base.states?.[s], t);
    for (const [k, values] of Object.entries(spec.variants)) apply(out, values[String(p[k])]?.states?.[s], t);
    for (const c of spec.compounds) if (matches(c.when)) apply(out, c.states?.[s], t);
  }
  const split = (all, inherited) => {
    const view = {}, text = { ...inherited };
    for (const [k, v] of Object.entries(all ?? {})) if (v !== undefined) (TEXT_KEYS.has(k) ? text : view)[k] = v;
    return { view, text };
  };
  const root = split(out.root, {});
  return Object.fromEntries(spec.parts.map((part) => [part, part === 'root' ? root : split(out[part], root.text)]));
}
`,
);
put(
  'packages/native/src/_runtime.d.ts',
  `${JS_HEADER('ds.config.json')}export type StyleObject = Record<string, any>;
export interface PartStyle { view: StyleObject; text: StyleObject }
export interface Interaction { pressed?: boolean; hovered?: boolean; focused?: boolean; disabled?: boolean; invalid?: boolean; checked?: boolean }
export type ThemeName = 'light'${themeModes.map(([n]) => ` | '${n}'`).join('')};
export declare function resolveNative(spec: unknown, props?: Record<string, unknown>, interaction?: Interaction, theme?: ThemeName | Record<string, unknown>): Record<string, PartStyle>;
`,
);
for (const { file, spec: raw } of specs) {
  const spec = normalizeCascade(raw);
  const id = camel(spec.name);
  const entry = (e) => ({ default: Object.fromEntries(partsOf(e)), states: e.states ?? {} });
  const data = {
    parts: Object.keys(spec.anatomy),
    defaults: Object.fromEntries(Object.entries(spec.props).filter(([, p]) => p.type !== 'slot' && p.default !== undefined).map(([k, p]) => [k, p.default])),
    base: entry({ ...spec.base, states: spec.states }),
    variants: Object.fromEntries(Object.entries(spec.variants ?? {}).map(([k, values]) => [k, Object.fromEntries(Object.entries(values).map(([v, e]) => [v, entry(e)]))])),
    compounds: (spec.compounds ?? []).map((c) => ({ when: c.when, ...entry(c) })),
  };
  put(
    `packages/native/src/${id}.js`,
    `${JS_HEADER(file)}import { resolveNative } from './_runtime.js';

export const ${id}Native = ${JSON.stringify(data, null, 2)};

/** ${spec.purpose} */
export function ${id}Styles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(${id}Native, props, interaction, theme);
}
`,
  );
  put(
    `packages/native/src/${id}.d.ts`,
    `${JS_HEADER(file)}import type { ${spec.name}Contract, ${spec.name}Part } from '${SCOPE}/core';
import type { Interaction, PartStyle, ThemeName } from './_runtime';
export declare const ${id}Native: unknown;
export declare function ${id}Styles(props?: Partial<${spec.name}Contract>, interaction?: Interaction, theme?: ThemeName | Record<string, unknown>): Record<${spec.name}Part, PartStyle>;
`,
  );
}
put('packages/native/src/index.js', `${JS_HEADER('specs/components')}export { resolveNative } from './_runtime.js';\nexport { themes } from '${SCOPE}/tokens/native';\n${ids.map((id) => `export * from './${id}.js';`).join('\n')}\n`);
put('packages/native/src/index.d.ts', `${JS_HEADER('specs/components')}export * from './_runtime';\nexport { themes } from '${SCOPE}/tokens/native';\n${ids.map((id) => `export * from './${id}';`).join('\n')}\n`);

// =====================================================================
// Escritura / comprobación
// =====================================================================
const OWNED = ['packages/core/src', 'packages/css/src', 'packages/native/src'];
if (CHECK) {
  const stale = [...files].filter(([f, c]) => {
    const p = path.join(ROOT, f);
    return !fs.existsSync(p) || fs.readFileSync(p, 'utf8') !== c;
  }).map(([f]) => f);
  // Archivos sobrantes (p. ej. de un componente eliminado del contrato)
  for (const dir of OWNED) for (const f of fs.existsSync(path.join(ROOT, dir)) ? fs.readdirSync(path.join(ROOT, dir)) : []) if (!files.has(`${dir}/${f}`)) stale.push(`${dir}/${f} (sobra)`);
  if (stale.length) {
    console.error(`✖ Código generado desactualizado respecto de los specs:\n  ${stale.join('\n  ')}\n  Ejecuta: npm run generate`);
    process.exit(1);
  }
  console.log('✔ Código generado al día con los specs');
  process.exit(0);
}
for (const dir of OWNED) fs.rmSync(path.join(ROOT, dir), { recursive: true, force: true });
for (const [f, c] of files) {
  fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, f), c);
}
// Bundle para HTML puro (requiere tokens construidos)
const tokensCss = path.join(ROOT, 'packages/tokens/dist/tokens.css');
if (fs.existsSync(tokensCss)) {
  fs.mkdirSync(path.join(ROOT, 'packages/css/dist'), { recursive: true });
  fs.writeFileSync(
    path.join(ROOT, 'packages/css/dist/ds.css'),
    `${LAYER_ORDER}\n${fs.readFileSync(tokensCss, 'utf8')}\n${files.get('packages/css/src/base.css')}\n${files.get('packages/css/src/components.css')}`,
  );
}
console.log(`✔ ${specs.length} contratos → core (JS + tipos), css (components.css + base.css${fs.existsSync(tokensCss) ? ' + dist/ds.css' : ''}), native`);

// Adaptadores escritos a mano: avisa de los componentes que aún no existen en cada framework.
const ADAPTERS = {
  react: (n) => `adapters/react/src/${n}.tsx`,
  astro: (n) => `adapters/astro/src/${n}.astro`,
  vue: (n) => `adapters/vue/src/Ds${n}.vue`,
  angular: (n) => `adapters/angular/src/ds-${kebab(n)}.component.ts`,
  'react-native': (n) => `adapters/react-native/src/${n}.tsx`,
  vanilla: (n) => `adapters/vanilla/src/${kebab(n)}.js`,
};
for (const [fw, f] of Object.entries(ADAPTERS)) {
  if (!fs.existsSync(path.join(ROOT, 'adapters', fw))) continue;
  const missing = specs.filter((s) => !fs.existsSync(path.join(ROOT, f(s.spec.name)))).map((s) => s.spec.name);
  if (missing.length) console.log(`  ⚠ adapters/${fw}: falta ${missing.join(', ')} (ver skill ds-new-component)`);
}

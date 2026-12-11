// Utilidades compartidas por generador, validador, diff, lint y coherencia.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const SPECS = path.join(ROOT, 'specs');
export const TOKENS_JSON = path.join(ROOT, 'packages/tokens/dist/tokens.json');
export const CONFIG = JSON.parse(fs.readFileSync(path.join(ROOT, 'ds.config.json'), 'utf8'));
export const PREFIX = CONFIG.prefix ?? 'ds';
export const SCOPE = CONFIG.scope ?? '@ds';

/** Estilos tipográficos en mayúsculas ($extensions "ds.text-case" en specs/tokens/semantic/typography.json): { "overline-1": "uppercase" }. */
export const TEXT_CASE = Object.fromEntries(Object.entries(JSON.parse(fs.readFileSync(path.join(SPECS, 'tokens/semantic/typography.json'), 'utf8')).typography ?? {}).filter(([, v]) => v?.$extensions?.['ds.text-case']).map(([k, v]) => [k, v.$extensions['ds.text-case']]));

export function loadSpecs(dir = path.join(SPECS, 'components')) {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.spec.json'))
    .sort()
    .map((f) => ({ file: `specs/components/${f}`, spec: JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) }));
}

export function loadTokens() {
  if (!fs.existsSync(TOKENS_JSON)) throw new Error('No existe packages/tokens/dist/tokens.json. Ejecuta primero: npm run tokens');
  const { tokens, modes, products } = JSON.parse(fs.readFileSync(TOKENS_JSON, 'utf8'));
  return { list: tokens, byPath: new Map(tokens.map((t) => [t.path, t])), modes, products: products ?? {} };
}

export const camel = (s) => s[0].toLowerCase() + s.slice(1);
export const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
export const cssVar = (tokenPath) => `var(--${tokenPath.replace(/\./g, '-')})`;
const NON_PARTS = ['states', 'description', 'when'];

/** Props que generan modificadores de clase: las que tienen variantes o aparecen en compounds. */
export function modifierProps(spec) {
  const out = Object.keys(spec.variants ?? {});
  for (const c of spec.compounds ?? []) for (const k of Object.keys(c.when)) if (!out.includes(k)) out.push(k);
  return out;
}

// Orden de los estados = orden de precedencia (el último gana). focus-visible va después de active e invalid para que
// ningún otro estado pueda ocultar el foco; disabled tiene precedencia sobre todo (requirements/general.md).
export const STATE_ORDER = ['hover', 'focus', 'active', 'checked', 'invalid', 'focus-visible', 'disabled'];
// focus-visible y disabled también aplican a la parte que envuelve directamente al control (`:has(> …)`): así un campo
// con icono dibuja el borde y el foco en su envoltorio (ADR-0010). Solo afecta a las partes que declaran ese estado.
export const STATE_SELECTOR = {
  hover: [':hover'],
  focus: [':focus'],
  'focus-visible': [':focus-visible', ':has(> :focus-visible)'],
  active: [':active'],
  // checked: el control o la caja que lo envuelve directamente (Checkbox; ADR-0014)
  checked: [':checked', ':has(> :checked)'],
  invalid: ['[aria-invalid="true"]'],
  disabled: [':disabled', '[aria-disabled="true"]', ':has(> :disabled)'],
};

// ---------- Propiedad del contrato + token semántico → declaraciones CSS ----------
export function styleToCss(prop, value, state) {
  const v = cssVar(value);
  switch (prop) {
    case 'background': return [['background-color', v]];
    case 'color': return [['color', v]];
    case 'border-color': return [['border-color', v]];
    case 'outline-color': return [['outline-color', v]];
    case 'border-width': return [['border-width', v], ['border-style', 'solid']];
    case 'border-bottom-width': return [['border-bottom-width', v], ['border-bottom-style', 'solid']];
    case 'border-top-width': return [['border-top-width', v], ['border-top-style', 'solid']];
    case 'border-right-width': return [['border-right-width', v], ['border-right-style', 'solid']];
    case 'border-left-width': return [['border-left-width', v], ['border-left-style', 'solid']];
    case 'outline-width': return state === 'focus-visible' ? [['outline-width', v], ['outline-offset', v]] : [['outline-width', v]];
    case 'radius': return [['border-radius', v]];
    case 'height': return [['height', v]];
    case 'min-height': return [['min-height', v]];
    case 'size': return [['width', v], ['height', v]];
    case 'max-width': return [['max-width', v]];
    case 'padding': return [['padding', v]];
    case 'padding-inline': return [['padding-inline', v]];
    case 'padding-block': return [['padding-block', v]];
    case 'gap': return [['gap', v]];
    case 'typography': {
      const t = value.replace(/\./g, '-');
      const tc = TEXT_CASE[value.split('.')[1]];
      return [['font-family', `var(--${t}-font-family)`], ['font-size', `var(--${t}-font-size)`], ['font-weight', `var(--${t}-font-weight)`], ['line-height', `var(--${t}-line-height)`], ['letter-spacing', `var(--${t}-letter-spacing)`], ...(tc ? [['text-transform', tc]] : [])];
    }
    case 'shadow': return [['box-shadow', v]];
    case 'z-index': return [['z-index', v]];
    case 'opacity': return [['opacity', v]];
    default: throw new Error(`Propiedad de estilo desconocida: ${prop}`);
  }
}

const TRANSITION = {
  colors: 'color, background-color, border-color, outline-color, text-decoration-color, fill, stroke',
  shadow: 'box-shadow',
  all: 'all',
};
const LAYOUT = {
  display: (v) => [['display', v === 'none' ? 'none' : v]],
  direction: (v) => [['flex-direction', v]],
  align: (v) => [['align-items', { start: 'flex-start', end: 'flex-end' }[v] ?? v]],
  justify: (v) => [['justify-content', { start: 'flex-start', end: 'flex-end', between: 'space-between' }[v] ?? v]],
  wrap: (v) => (v ? [['flex-wrap', 'wrap']] : []),
  width: (v) => [['width', { full: '100%', auto: 'auto', fit: 'fit-content' }[v]]],
  position: (v) => [['position', v]],
  pin: (v) => (v === 'top' ? [['top', '0']] : []),
  center: (v) => (v ? [['margin-inline', 'auto']] : []),
  cursor: (v) => [['cursor', v]],
  transition: (v) => [['transition-property', TRANSITION[v]], ['transition-duration', 'var(--motion-duration-interactive)'], ['transition-timing-function', 'var(--motion-easing-default)']],
  whitespace: (v) => [['white-space', v]],
  select: (v) => [['user-select', v]],
  outline: (v) => [['outline-style', v]],
  overflow: (v) => [['overflow', v]],
  textAlign: (v) => [['text-align', v]],
  overlay: (v) => (v ? [['position', 'absolute'], ['inset', '0']] : []),
  // Patrón "solo para lectores de pantalla": sigue en el árbol de accesibilidad y recibe foco.
  visuallyHidden: (v) => (v ? [['position', 'absolute'], ['width', '1px'], ['height', '1px'], ['overflow', 'hidden'], ['clip-path', 'inset(50%)'], ['white-space', 'nowrap']] : []),
};
export const layoutToCss = (layout) => Object.entries(layout).flatMap(([k, v]) => LAYOUT[k]?.(v) ?? []);
export function stylesToCss(styles = {}, state) {
  const out = [];
  for (const [prop, value] of Object.entries(styles)) {
    if (prop === 'layout') out.push(...layoutToCss(value));
    else out.push(...styleToCss(prop, value, state));
  }
  return out;
}

/** Partes de una entrada del contrato ({ root: {...}, label: {...}, states }) sin las claves de control. */
export const partsOf = (entry = {}) => Object.entries(entry).filter(([k]) => !NON_PARTS.includes(k));

// Todas las referencias a tokens de un spec, con su ubicación (para validar y para el diff).
export function collectStyleRefs(spec) {
  const refs = [];
  const walkStyles = (where, styles) => {
    for (const [prop, value] of Object.entries(styles ?? {})) if (prop !== 'layout') refs.push({ where: `${where}.${prop}`, prop, value });
  };
  const walkEntry = (where, entry) => {
    for (const [part, styles] of partsOf(entry)) walkStyles(`${where}.${part}`, styles);
    for (const [state, byPart] of Object.entries(entry?.states ?? {})) for (const [part, styles] of Object.entries(byPart)) walkStyles(`${where}.states.${state}.${part}`, styles);
  };
  walkEntry('base', { ...spec.base, states: spec.states });
  for (const [prop, values] of Object.entries(spec.variants ?? {})) for (const [val, entry] of Object.entries(values)) walkEntry(`variants.${prop}.${val}`, entry);
  (spec.compounds ?? []).forEach((c, i) => walkEntry(`compounds[${i}]`, c));
  return refs;
}

// Semántica de cascada del contrato: una variante que define una propiedad REEMPLAZA a la de base.
// Antes de generar se mueve la propiedad de base a cada valor de la variante que no la redefine,
// de modo que ninguna superficie (CSS, React Native, Figma) dependa del orden de las reglas para resolverla.
export function normalizeCascade(spec) {
  const s = structuredClone(spec);
  const baseEntry = { ...s.base, states: s.states ?? {} };
  const get = (entry, state, part) => (state === 'default' ? entry[part] : entry.states?.[state]?.[part]);
  const ensure = (entry, state, part) => {
    if (state === 'default') return (entry[part] ??= {});
    entry.states ??= {};
    entry.states[state] ??= {};
    return (entry.states[state][part] ??= {});
  };
  const keysOf = (entry) => {
    const keys = [];
    for (const [part, st] of partsOf(entry)) for (const prop of Object.keys(st)) keys.push(['default', part, prop]);
    for (const [state, byPart] of Object.entries(entry.states ?? {})) for (const [part, st] of Object.entries(byPart)) for (const prop of Object.keys(st)) keys.push([state, part, prop]);
    return keys;
  };
  for (const values of Object.values(s.variants ?? {})) {
    const overridden = new Set();
    for (const entry of Object.values(values)) for (const [st, part, prop] of keysOf(entry)) if (prop !== 'layout') overridden.add(`${st}|${part}|${prop}`);
    for (const key of overridden) {
      const [st, part, prop] = key.split('|');
      const baseStyles = get(baseEntry, st, part);
      if (!baseStyles || !(prop in baseStyles)) continue;
      const baseValue = baseStyles[prop];
      delete baseStyles[prop];
      for (const entry of Object.values(values)) {
        const target = ensure(entry, st, part);
        if (!(prop in target)) target[prop] = baseValue;
      }
    }
  }
  const { states, ...base } = baseEntry;
  s.base = base;
  s.states = states;
  return s;
}

/** Recorre archivos de un directorio (sin node_modules ni salidas de build). */
export function walk(dir, ext) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    if (['node_modules', 'dist', 'out', 'build', 'coverage', 'public', 'android', 'ios'].includes(d.name) || d.name.startsWith('.')) return [];
    const p = path.join(dir, d.name);
    return d.isDirectory() ? walk(p, ext) : !ext || ext.test(d.name) ? [p] : [];
  });
}

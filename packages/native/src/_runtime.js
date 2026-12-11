// GENERADO desde ds.config.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { themes } from '@ds/tokens/native';

// Propiedades de texto: en React Native no se heredan de un View, así que se separan y se propagan a las partes.
const TEXT_KEYS = new Set(['color', 'fontSize', 'lineHeight', 'fontWeight', 'letterSpacing', 'fontFamily', 'textTransform', 'textAlign']);
const STATE_ORDER = ["hover","focus","active","checked","invalid","focus-visible","disabled"];
const TEXT_CASE = {"overline-1":"uppercase"};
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

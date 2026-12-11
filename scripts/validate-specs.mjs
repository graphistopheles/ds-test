// Valida los contratos de /specs/components:
//  1. Esquema JSON (specs/schema/component.schema.json)
//  2. Cada token referenciado existe y es SEMÁNTICO (un componente nunca consume un primitivo)
//  3. Coherencia: variantes ↔ props, partes ↔ anatomía, requisitos existentes
//  4. Contraste WCAG 2.2 AA para cada combinación de variantes y estados, en cada tema (light, dark…)
//  5. ds.config.json contra su esquema
import fs from 'node:fs';
import path from 'node:path';
import Ajv from 'ajv/dist/2020.js';
import { ROOT, SPECS, CONFIG, loadSpecs, loadTokens, collectStyleRefs, normalizeCascade } from './lib/specs.mjs';
import { loadScreens, validateScreens } from './lib/screens.mjs';
import { parseColor, composite, contrast } from './lib/color.mjs';

const schema = JSON.parse(fs.readFileSync(path.join(SPECS, 'schema/component.schema.json'), 'utf8'));
const ajv = new Ajv({ allErrors: true, strict: false });
const validate = ajv.compile(schema);
const tokens = loadTokens();

const errors = [];
const warnings = [];
const err = (file, msg) => errors.push(`${file}: ${msg}`);

// ---------- contraste (por tema) ----------
// Un tema sobrescribe alias semánticos; se resuelve su valor final siguiendo la cadena hasta el primitivo.
const THEMES = { light: new Map() };
for (const [name, m] of Object.entries(tokens.modes ?? {})) if (m.kind === 'theme') THEMES[name] = new Map(m.tokens.map((t) => [t.path, t.value]));
// Productos (ADR-0015): cada producto × tema trae todos sus colores ya resueltos (rampa reasignada + sobrescrituras).
for (const [pname, p] of Object.entries(tokens.products ?? {})) for (const [t, list] of Object.entries(p.themes)) THEMES[`${pname}·${t}`] = new Map(list.map((x) => [x.path, x.value]));
let theme = 'light';
const rawOf = (p) => THEMES[theme].get(p) ?? tokens.byPath.get(p)?.value;
const WHITE = [1, 1, 1];
/**
 * Contraste entre dos tokens de color en el tema activo, componiendo el alfa (fondo sobre canvas, texto sobre fondo).
 * Devuelve { r } o { error }: un token inexistente o un color que no se puede interpretar NUNCA se da por bueno.
 */
function pairRatio(fgPath, bgPath) {
  for (const p of [fgPath, bgPath]) {
    if (rawOf(p) === undefined) return { error: `el token "${p}" no existe` };
    if (!parseColor(rawOf(p))) return { error: `"${p}" = ${rawOf(p)} no es un color interpretable (usa hex, rgb() u oklch())` };
  }
  const canvas = parseColor(rawOf('color.bg.canvas'));
  const base = canvas ? composite(canvas, WHITE) : WHITE;
  const bg = composite(parseColor(rawOf(bgPath)), base);
  const fg = composite(parseColor(rawOf(fgPath)), bg);
  return { r: contrast(fg, bg) };
}
const isLarge = (typo) => {
  if (!typo) return false;
  const size = parseFloat(tokens.byPath.get(`${typo}.font-size`)?.value);
  const weight = Number(tokens.byPath.get(`${typo}.font-weight`)?.value);
  return size >= 24 || (size >= 18.66 && weight >= 700);
};
const tag = () => (theme === 'light' ? '' : ` · tema ${theme}`);

function combos(spec) {
  const dims = Object.entries(spec.variants ?? {}).map(([prop, values]) => Object.keys(values).map((v) => [prop, v]));
  return dims.reduce((acc, d) => acc.flatMap((a) => d.map((x) => [...a, x])), [[]]).map((c) => Object.fromEntries(c));
}
// state: 'default', un estado, o varios combinados en orden de precedencia (p. ej. invalid + focus-visible).
const merge = (target, entry, state) => {
  for (const [part, styles] of Object.entries(entry ?? {})) {
    if (['states', 'description', 'when'].includes(part)) continue;
    Object.assign((target[part] ??= {}), styles);
  }
  for (const st of [state].flat()) {
    if (st === 'default') continue;
    for (const [part, styles] of Object.entries(entry?.states?.[st] ?? {})) Object.assign((target[part] ??= {}), styles);
  }
};

const FIELD = /\b(input|select|textarea)\b/;
function checkContrast(file, raw) {
  const spec = normalizeCascade(raw);
  const seen = new Set();
  // disabled queda fuera a propósito: WCAG 1.4.3 exime a los componentes inactivos.
  for (const combo of combos(spec)) {
    for (const state of ['default', 'hover', 'active', 'checked', 'focus', 'invalid', 'focus-visible', ['invalid', 'focus-visible'], ['active', 'focus-visible'], ['checked', 'focus-visible']]) {
      const eff = {};
      merge(eff, { ...spec.base, states: spec.states }, state);
      for (const [prop, val] of Object.entries(combo)) merge(eff, spec.variants[prop][val], state);
      for (const c of spec.compounds ?? []) {
        if (Object.entries(c.when).every(([k, v]) => String(combo[k] ?? spec.props[k]?.default) === String(v))) merge(eff, c, state);
      }
      const rootBg = eff.root?.background ?? 'color.bg.canvas';
      // Fondo efectivo: el de la parte, o el del ancestro más cercano en figma.tree (la marca dentro de la caja del Checkbox).
      const parentOf = {};
      (function walk(node, parent) { for (const [k, v] of Object.entries(node ?? {})) { parentOf[k.split('#')[0]] = parent; if (v && typeof v === 'object') walk(v, k.split('#')[0]); } })(raw.figma?.tree, null);
      const bgOf = (p) => { for (let x = p; x; x = parentOf[x]) if (eff[x]?.background) return eff[x].background; return rootBg; };
      for (const [part, st] of Object.entries(eff)) {
        if (raw.anatomy[part]?.drawing) continue; // dibujo decorativo (ADR-0016): lo mide el texto que lo acompaña
        if (st.opacity === 'opacity.hidden' || st.layout?.visuallyHidden) continue; // invisible: no hay contraste que medir
        const bg = bgOf(part);
        const checks = [];
        if (st.color) checks.push({ fg: st.color, min: isLarge(st.typography) ? 3 : 4.5, kind: 'texto' });
        if (st['outline-color'] && st.layout?.outline === 'solid') checks.push({ fg: st['outline-color'], bgOverride: 'color.bg.canvas', min: 3, kind: 'foco' });
        // Contraste no textual (WCAG 1.4.11): el borde de un campo debe distinguirse de lo que lo rodea.
        if (FIELD.test(raw.anatomy[part]?.element ?? '') && st['border-color'] && st['border-width']) checks.push({ fg: st['border-color'], bgOverride: rootBg, min: 3, kind: 'borde de campo' });
        for (const c of checks) {
          const b = c.bgOverride ?? bg;
          const key = `${part}|${c.fg}|${b}`;
          if (seen.has(key)) continue;
          seen.add(key);
          const res = pairRatio(c.fg, b);
          if (res.error) { err(file, `contraste ${c.kind} en ${part}: ${res.error}${tag()}`); continue; }
          if (res.r < c.min) err(file, `contraste ${c.kind} ${res.r.toFixed(2)}:1 < ${c.min}:1 en ${part} (${c.fg} sobre ${b}) · ${JSON.stringify(combo)} · ${state}${tag()}`);
        }
      }
    }
  }
  for (const pair of raw.contrast ?? []) {
    const res = pairRatio(pair.fg, pair.bg);
    if (res.error) { err(file, `par de contraste: ${res.error}${tag()}`); continue; }
    const min = pair.min ?? 4.5;
    if (res.r < min) err(file, `contraste ${res.r.toFixed(2)}:1 < ${min}:1 (${pair.fg} sobre ${pair.bg})${tag()}`);
  }
}

// ---------- foco visible (requirements/general.md) ----------
// Toda parte interactiva (button, a, input, select, textarea) debe declarar en algún lugar del contrato un estado
// focus-visible con outline sólido de color.border.focus y border-width.focus (los campos admiten su color de error).
// Quitar el outline en focus/focus-visible sin declarar ese indicador es un error.
const INTERACTIVE = /\b(button|a|input|select|textarea)\b/;
function checkFocus(file, spec) {
  const entries = [{ states: spec.states, where: 'states' }];
  for (const [prop, values] of Object.entries(spec.variants ?? {})) for (const [v, e] of Object.entries(values)) entries.push({ states: e.states, where: `variants.${prop}.${v}.states` });
  (spec.compounds ?? []).forEach((c, i) => entries.push({ states: c.states, where: `compounds[${i}].states` }));
  const focusOk = (st) => st.layout?.outline === 'solid' && st['outline-width'] === 'border-width.focus' && /^color\.border\.(focus|error)$/.test(st['outline-color'] ?? '');
  // Padre de cada parte según figma.tree: un control puede delegar el foco en la parte que lo envuelve (ADR-0010).
  const parentOf = {};
  (function walk(node, parent) { for (const [k, v] of Object.entries(node ?? {})) { parentOf[k] = parent; if (v && typeof v === 'object') walk(v, k); } })(spec.figma?.tree, null);
  const declaresFocus = (p) => entries.some((e) => { const st = e.states?.['focus-visible']?.[p]; return st && focusOk(st); });
  for (const [part, a] of Object.entries(spec.anatomy)) {
    if (!INTERACTIVE.test(a.element ?? '')) continue;
    const wrapper = parentOf[part];
    const delegated = wrapper && wrapper !== 'root' && !INTERACTIVE.test(spec.anatomy[wrapper]?.element ?? '') && declaresFocus(wrapper);
    if (!declaresFocus(part) && !delegated) err(file, `${part} (${a.element}) es interactivo y no declara foco visible: states["focus-visible"].${part} (o de la parte que lo envuelve en figma.tree) con outline-color color.border.focus, outline-width border-width.focus y layout.outline "solid"`);
    // El outline de una parte interactiva solo lo decide el foco: ningún otro estado (active, invalid, hover…) lo toca,
    // y en focus-visible, si se redefine, debe seguir siendo el indicador del sistema.
    const baseFv = spec.states?.['focus-visible']?.[part] ?? {};
    for (const e of entries) for (const [st, byPart] of Object.entries(e.states ?? {})) {
      const s = byPart?.[part];
      if (!s || (s.layout?.outline === undefined && !s['outline-color'] && !s['outline-width'])) continue;
      if (st === 'focus' || st === 'focus-visible') {
        if (s.layout?.outline === 'none') err(file, `${e.where}.${st}.${part}: outline "none" en un estado de foco elimina el foco visible`);
        else if (st === 'focus-visible' && !focusOk({ ...baseFv, ...s, layout: { ...baseFv.layout, ...s.layout } })) err(file, `${e.where}.${st}.${part}: el foco visible usa outline sólido, color.border.focus (o error) y border-width.focus`);
      } else err(file, `${e.where}.${st}.${part}: el estado "${st}" no puede cambiar el outline de una parte interactiva (lo controla focus-visible)`);
    }
  }
}

// ---------- requisitos MUST codificables ----------
function checkMusts(file, spec) {
  const rootEl = spec.anatomy.root?.element ?? '';
  // button.a11y: type="button" por defecto para no enviar formularios por accidente.
  if (/\bbutton\b/.test(rootEl) && spec.props.type?.values?.includes('button') && spec.props.type.default !== 'button') err(file, `props.type.default debe ser "button" (requisito: no enviar formularios por accidente)`);
  // general.md: un componente con prop disabled declara su estado disabled (que además gana a hover/active/focus).
  if (spec.props.disabled && !spec.states?.disabled) err(file, `tiene la prop "disabled" pero no declara states.disabled`);
  // …y ese estado se tiene que ver: color o fondo con un token de la familia disabled (no basta el cursor).
  else if (spec.props.disabled) {
    // Debe verse en la parte que se deshabilita (la interactiva, o la raíz si no hay otra), no en un detalle como el icono.
    // Un control visualmente oculto (Checkbox) muestra su estado en la parte que lo envuelve en figma.tree.
    const parentOf = {};
    (function walk(node, parent) { for (const [k, v] of Object.entries(node ?? {})) { parentOf[k] = parent; if (v && typeof v === 'object') walk(v, k); } })(spec.figma?.tree, null);
    const target = Object.entries(spec.anatomy).filter(([, a]) => INTERACTIVE.test(a.element ?? '')).map(([p]) => (spec.base?.[p]?.layout?.visuallyHidden && parentOf[p] ? parentOf[p] : p));
    const parts = target.length ? target : ['root'];
    const visible = (st) => /\.disabled$/.test(st?.color ?? '') || /\.disabled$/.test(st?.background ?? '');
    if (!parts.some((p) => visible(spec.states.disabled[p]))) err(file, `states.disabled no cambia nada visible en ${parts.join('/')}: usa color.text.disabled o color.bg.disabled`);
  }
}

// ---------- partes que dibujan datos (ADR-0016) ----------
function checkDrawing(file, spec) {
  const drawing = new Set(Object.entries(spec.anatomy).filter(([, a]) => a.drawing).map(([p]) => p));
  for (const r of collectStyleRefs(spec)) {
    const part = r.where.split('.').at(-2);
    if (/^color\.data\./.test(r.value) && !drawing.has(part)) err(file, `${r.where}: color.data.* solo se usa en partes con "drawing": true (ADR-0016)`);
    if (drawing.has(part) && r.prop === 'typography') err(file, `${r.where}: una parte de dibujo no lleva texto; el dato va en otra parte`);
    if (drawing.has(part) && /^color\.(text|icon|bg)\./.test(r.value)) err(file, `${r.where}: una parte de dibujo usa color.data.*, no "${r.value}" (su contraste no se mide)`);
  }
  for (const pair of spec.contrast ?? []) for (const t of [pair.fg, pair.bg]) if (/^color\.data\./.test(t)) err(file, `contrast: color.data.* no forma pares de contraste ("${t}")`);
  if (!drawing.size) return;
  for (const p of drawing) if (INTERACTIVE.test(spec.anatomy[p].element ?? '')) err(file, `${p}: una parte de dibujo no puede ser interactiva`);
  const text = Object.entries(spec.base).some(([p, st]) => !drawing.has(p) && !spec.anatomy[p]?.optional && spec.props[p]?.type === 'slot' && spec.props[p].required && st.typography && !st.layout?.visuallyHidden && st.layout?.display !== 'none' && st.opacity !== 'opacity.hidden');
  if (!text) err(file, 'dibuja un dato y no tiene una parte de texto visible y obligatoria que lo diga (ADR-0016)');
}

// ---------- ejemplos contra la API ----------
function checkExamples(file, spec) {
  (spec.examples ?? []).forEach((ex, i) => {
    for (const [k, v] of Object.entries(ex.props ?? {})) {
      const p = spec.props[k];
      if (!p) err(file, `examples[${i}] "${ex.name}": la prop "${k}" no existe`);
      else if (p.type === 'enum' && !p.values.includes(String(v))) err(file, `examples[${i}] "${ex.name}": ${k}="${v}" no está en ${JSON.stringify(p.values)}`);
      else if (p.type === 'boolean' && typeof v !== 'boolean') err(file, `examples[${i}] "${ex.name}": ${k} debe ser booleano`);
      else if (p.type === 'slot') err(file, `examples[${i}] "${ex.name}": "${k}" es un slot: va en content, no en props`);
    }
    for (const k of Object.keys(ex.content ?? {})) if (spec.props[k]?.type !== 'slot') err(file, `examples[${i}] "${ex.name}": content.${k} no es un slot del contrato`);
    for (const [k, p] of Object.entries(spec.props)) if (p.required && ex.props?.[k] === undefined && ex.content?.[k] === undefined) err(file, `examples[${i}] "${ex.name}": falta "${k}" (requerido)`);
  });
}

// ---------- validación ----------
const specs = loadSpecs();
const names = new Set();
for (const { file, spec } of specs) {
  if (!validate(spec)) {
    for (const e of validate.errors) err(file, `esquema ${e.instancePath || '/'} ${e.message}`);
    continue;
  }
  if (names.has(spec.name)) err(file, `nombre duplicado ${spec.name}`);
  names.add(spec.name);

  // Tokens
  for (const r of collectStyleRefs(spec)) {
    const probe = r.prop === 'typography' ? `${r.value}.font-size` : r.value;
    const t = tokens.byPath.get(probe);
    if (!t) err(file, `${r.where}: el token "${r.value}" no existe. Si el caso no lo resuelve ningún semántico, créalo primero en /specs/tokens/semantic.`);
    else if (t.tier === 'primitive') err(file, `${r.where}: "${r.value}" es un PRIMITIVO. Un componente nunca consume primitivos.`);
  }

  // Partes
  const parts = new Set(Object.keys(spec.anatomy));
  const checkParts = (where, entry) => {
    for (const k of Object.keys(entry ?? {})) {
      if (['states', 'description', 'when'].includes(k)) continue;
      if (!parts.has(k)) err(file, `${where}: la parte "${k}" no está en anatomy`);
    }
    for (const [st, byPart] of Object.entries(entry?.states ?? {})) checkParts(`${where}.states.${st}`, byPart);
  };
  checkParts('base', spec.base);
  for (const [st, byPart] of Object.entries(spec.states ?? {})) checkParts(`states.${st}`, byPart);

  // Variantes ↔ props
  for (const [prop, values] of Object.entries(spec.variants ?? {})) {
    const p = spec.props[prop];
    if (!p) { err(file, `variants.${prop}: no existe la prop "${prop}"`); continue; }
    const expected = p.type === 'enum' ? p.values : p.type === 'boolean' ? ['true', 'false'] : null;
    if (!expected) { err(file, `variants.${prop}: solo props enum o boolean pueden tener variantes`); continue; }
    const got = Object.keys(values);
    for (const v of expected) if (!got.includes(v)) err(file, `variants.${prop}: falta el valor "${v}"`);
    for (const v of got) if (!expected.includes(v)) err(file, `variants.${prop}: "${v}" no es un valor de la prop`);
    for (const [v, entry] of Object.entries(values)) checkParts(`variants.${prop}.${v}`, entry);
  }
  (spec.compounds ?? []).forEach((c, i) => {
    for (const [k, v] of Object.entries(c.when)) {
      const p = spec.props[k];
      if (!p) err(file, `compounds[${i}].when: prop "${k}" inexistente`);
      else if (p.type === 'enum' && !p.values.includes(String(v))) err(file, `compounds[${i}].when.${k}: valor "${v}" inválido`);
    }
    checkParts(`compounds[${i}]`, c);
  });
  for (const [k, p] of Object.entries(spec.props)) {
    if (p.type === 'enum' && !p.values.includes(p.default)) err(file, `props.${k}.default "${p.default}" no está en values`);
  }

  // Requisitos
  for (const req of spec.requirements ?? []) {
    if (!fs.existsSync(path.join(SPECS, req))) err(file, `requisito inexistente: specs/${req}`);
  }
  if (!(spec.requirements ?? []).some((r) => r.includes('.a11y.'))) warnings.push(`${file}: sin requisitos de accesibilidad (*.a11y.md)`);

  checkFocus(file, spec);
  checkExamples(file, spec);
  checkDrawing(file, spec);
  checkMusts(file, spec);
  for (theme of Object.keys(THEMES)) checkContrast(file, spec);
  theme = 'light';
}

// Pares globales del sistema (texto sobre superficies)
const GLOBAL_PAIRS = [
  ['color.text.primary', 'color.bg.canvas'], ['color.text.secondary', 'color.bg.canvas'], ['color.text.tertiary', 'color.bg.canvas'],
  ['color.text.primary', 'color.bg.surface-subtle'], ['color.text.secondary', 'color.bg.surface-secondary'],
  ['color.text.link', 'color.bg.canvas'], ['color.text.brand', 'color.bg.canvas'], ['color.text.brand', 'color.bg.brand-subtle'],
  ['color.text.on-dark', 'color.bg.surface-dark'], ['color.text.on-dark-secondary', 'color.bg.surface-dark'],
  ['color.text.on-brand', 'color.bg.brand'], ['color.text.success', 'color.bg.success'], ['color.text.error', 'color.bg.error'],
  ['color.text.warning', 'color.bg.warning'], ['color.text.warning', 'color.bg.surface-subtle'],
  ['color.text.info', 'color.bg.info'], ['color.text.info', 'color.bg.surface-subtle'],
];
for (theme of Object.keys(THEMES)) for (const [fg, bg] of GLOBAL_PAIRS) {
  const res = pairRatio(fg, bg);
  if (res.error) { err('tokens', `par global ${fg} / ${bg}: ${res.error}${tag()}`); continue; }
  if (res.r < 4.5) err('tokens', `contraste ${res.r.toFixed(2)}:1 < 4.5:1 (${fg} sobre ${bg})${tag()}`);
}
theme = 'light';

// Pantallas (ADR-0007)
const ICONS = JSON.parse(fs.readFileSync(path.join(SPECS, 'icons/icons.json'), 'utf8')).icons;
for (const [file, msg] of validateScreens({ ajv, specs, tokens, products: CONFIG.products ?? {}, icons: ICONS })) err(file, msg);

// ds.config.json
const validateConfig = ajv.compile(JSON.parse(fs.readFileSync(path.join(SPECS, 'schema/ds-config.schema.json'), 'utf8')));
if (!validateConfig(CONFIG)) for (const e of validateConfig.errors) err('ds.config.json', `${e.instancePath || '/'} ${e.message}`);

for (const w of warnings) console.warn(`⚠ ${w}`);
if (errors.length) {
  console.error(errors.map((e) => `✖ ${e}`).join('\n'));
  console.error(`\n${errors.length} error(es) en los contratos.`);
  process.exit(1);
}
console.log(`✔ ${specs.length} contratos válidos · ${loadScreens().length} pantalla(s) · tokens semánticos · contraste WCAG 2.2 AA en ${Object.keys(THEMES).length} tema(s): ${Object.keys(THEMES).join(', ')}`);

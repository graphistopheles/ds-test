// Transformación determinística: /specs/tokens (W3C DTCG) → todas las plataformas.
//   dist/tokens.css          variables CSS (primitivos + semánticos + modos)      → cualquier web: HTML, React, Vue, Angular…
//   dist/tokens.scss         variables Sass que apuntan a las CSS                  → Angular / proyectos Sass
//   dist/theme.css           tema Tailwind v4 (solo semánticos, escalas anuladas)  → opcional, si la app usa Tailwind
//   dist/tokens.js + .d.ts   rutas, variables CSS, valores y textos (copy)        → JS/TS (gráficos, canvas, tests)
//   dist/tokens.native.js    valores resueltos por tema para React Native          → @ds/native
//   dist/tokens.json         lista plana para validadores, lint y agentes
//   dist/figma-variables.json colecciones, modos, scopes y code syntax            → borde specs → Figma
// Style Dictionary parsea y resuelve alias; los formatos se escriben aquí para que la regla de capas quede auditable.
// No usa IA: la misma entrada produce siempre la misma salida.
import StyleDictionary from 'style-dictionary';
import { usesReferences, getReferences } from 'style-dictionary/utils';
import fs from 'node:fs/promises';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(here, '../..');
const SPECS = path.join(ROOT, 'specs/tokens');
const DIST = path.join(here, 'dist');
const CONFIG = JSON.parse(readFileSync(path.join(ROOT, 'ds.config.json'), 'utf8'));
// Style Dictionary puede devolver rutas largas de Windows (//?/C:/…): se normalizan antes de comparar.
const clean = (p) => path.resolve(String(p).replace(/^[\\/]{2}\?[\\/]/, ''));
const rel = (p) => path.relative(SPECS, clean(p)).split(path.sep).join('/');
const posix = (p) => clean(p).split(path.sep).join('/');

// Modos declarados en ds.config.json cuyo archivo existe. Los archivos de modo no forman parte de la base.
const MODES = Object.fromEntries(
  Object.entries(CONFIG.modes ?? {})
    .filter(([, m]) => existsSync(path.join(SPECS, m.file)))
    .map(([name, m]) => [name, { ...m, abs: posix(path.join(SPECS, m.file)) }]),
);
const modeFiles = new Set(Object.values(MODES).map((m) => m.abs));
const jsonIn = (dir) => (existsSync(path.join(SPECS, dir)) ? readdirSync(path.join(SPECS, dir)).filter((f) => f.endsWith('.json')).sort().map((f) => posix(path.join(SPECS, dir, f))) : []);
const BASE = [...jsonIn('primitives'), ...jsonIn('semantic').filter((f) => !modeFiles.has(f)), ...jsonIn('component')];

const TRANSFORMS = ['name/kebab', 'fontFamily/css', 'cubicBezier/css', 'shadow/css/shorthand'];
const HEADER = '/* GENERADO por packages/tokens/build.mjs desde /specs/tokens. No editar a mano. */\n';

async function load(sources) {
  const sd = new StyleDictionary({
    source: sources,
    usesDtcg: true,
    log: { verbosity: 'silent', warnings: 'disabled' },
    platforms: { web: { transforms: TRANSFORMS } },
  });
  return sd.getPlatformTokens('web');
}

function tierOf(token) {
  const f = rel(token.filePath);
  if (f.startsWith('primitives/')) return 'primitive';
  if (f.startsWith('semantic/')) return 'semantic';
  if (f.startsWith('component/')) return 'component';
  throw new Error(`Token fuera de capa conocida: ${token.name} (${f})`);
}

function cssValue(token, dict) {
  const original = token.original.$value;
  if (usesReferences(original) && typeof original === 'string' && /^\{[^}]+\}$/.test(original)) {
    const [ref] = getReferences(original, dict.tokens, { usesDtcg: true });
    return `var(--${ref.name})`;
  }
  return String(token.$value);
}

function cssBlock(tokens, dict, selector = ':root', indent = '  ') {
  const lines = tokens.filter((t) => t.$type !== 'string').map((t) => `${indent}--${t.name}: ${cssValue(t, dict)};`);
  return `${selector} {\n${lines.join('\n')}\n}`;
}
const indentBlock = (s) => s.split('\n').map((l) => `  ${l}`).join('\n');

// ---------- Tailwind v4 (opcional) ----------
// Las escalas por defecto se anulan: solo existen utilidades generadas desde semánticos
// (bg-fill-primary, text-secondary, p-inset-md, gap-stack-lg, rounded-surface, text-heading-h2…).
function tailwindTheme(tokens) {
  const out = [];
  const ref = [];
  // Si la utilidad coincide con el nombre del token (radius-*, shadow-*), va en @theme reference (evita autorreferencia).
  const add = (k, v) => (v === `var(--${k})` ? ref : out).push(`  --${k}: ${v};`);
  const sem = tokens.filter((t) => t.tier === 'semantic');
  for (const t of sem) {
    const [root, group, ...rest] = t.path;
    const name = rest.join('-');
    const v = `var(--${t.name})`;
    if (root === 'color') {
      if (group === 'bg') add(`background-color-${name}`, v);
      if (group === 'text') add(`text-color-${name}`, v);
      if (group === 'icon') add(`text-color-icon-${name}`, v);
      if (group === 'data') {
        add(`background-color-data-${name}`, v);
        add(`text-color-data-${name}`, v);
      }
      if (group === 'border') {
        add(`border-color-${name}`, v);
        add(`outline-color-${name}`, v);
      }
    } else if (root === 'space') add(`spacing-${group}-${name}`, v);
    else if (root === 'size') {
      if (group === 'container') add(`container-${name}`, v);
      else add(`spacing-${group}-${name}`, v);
    } else if (root === 'radius') add(`radius-${group}`, v);
    else if (root === 'shadow') add(`shadow-${group}`, v);
  }
  const styles = [...new Set(sem.filter((t) => t.path[0] === 'typography' && t.path[1] !== 'family').map((t) => t.path[1]))];
  for (const s of styles) {
    add(`text-${s}`, `var(--typography-${s}-font-size)`);
    add(`text-${s}--line-height`, `var(--typography-${s}-line-height)`);
    add(`text-${s}--letter-spacing`, `var(--typography-${s}-letter-spacing)`);
    add(`text-${s}--font-weight`, `var(--typography-${s}-font-weight)`);
  }
  add('font-ui', 'var(--typography-family-ui)');
  add('font-code', 'var(--typography-family-code)');
  add('default-transition-duration', 'var(--motion-duration-interactive)');
  add('default-transition-timing-function', 'var(--motion-easing-default)');
  add('default-font-family', 'var(--typography-family-ui)');
  add('default-mono-font-family', 'var(--typography-family-code)');
  const resets = ['--color-*', '--spacing-*', '--spacing', '--text-*', '--font-*', '--font-weight-*', '--tracking-*', '--leading-*', '--radius-*', '--shadow-*', '--inset-shadow-*', '--drop-shadow-*', '--container-*', '--ease-*', '--blur-*'].map((r) => `  ${r}: initial;`);
  return `${HEADER}/* Tema Tailwind v4 desde los tokens SEMÁNTICOS. Uso: @import "tailwindcss"; @import "<scope>/tokens/theme.css";
   Las escalas por defecto están anuladas: bg-indigo-600, p-4 o text-sm no existen. */
@theme {
${resets.join('\n')}

  --spacing-0: 0px;

${out.join('\n')}
}

@theme reference {
${ref.join('\n')}
}
`;
}

// ---------- React Native: valores numéricos resueltos ----------
const px = (v) => {
  const s = String(v).trim();
  if (s.endsWith('rem')) return parseFloat(s) * 16;
  return parseFloat(s);
};
function parseShadow(css) {
  const first = String(css).split(/,(?![^(]*\))/)[0].trim();
  const color = first.match(/rgba?\([^)]*\)|#[0-9a-f]{3,8}/i)?.[0] ?? 'rgba(0,0,0,1)';
  const nums = first.replace(color, '').trim().split(/\s+/).map(px);
  const [x = 0, y = 0, blur = 0] = nums;
  const alpha = color.startsWith('rgba') ? Number(color.match(/,\s*([\d.]+)\)$/)?.[1] ?? 1) : 1;
  const solid = color.startsWith('rgba') ? color.replace(/,\s*[\d.]+\)$/, ',1)') : color;
  return { shadowColor: solid, shadowOffset: { width: x, height: y }, shadowOpacity: alpha, shadowRadius: blur / 2, elevation: Math.max(1, Math.round(y)) };
}
function nativeMap(list) {
  const out = {};
  for (const t of list) {
    const p = t.path.join('.');
    const v = t.$value;
    if (t.$type === 'dimension') out[p] = String(v).endsWith('em') && !String(v).endsWith('rem') ? { em: parseFloat(v) } : px(v);
    else if (t.$type === 'fontWeight') out[p] = String(v);
    else if (t.$type === 'shadow') out[p] = parseShadow(v);
    else if (t.$type === 'duration') out[p] = parseFloat(v);
    else if (t.$type === 'fontFamily') out[p] = String(v).split(',')[0].replace(/['"]/g, '').trim();
    else out[p] = v;
  }
  // line-height (multiplicador) y letter-spacing (em) → px absolutos: React Native no admite relativos.
  for (const p of Object.keys(out)) {
    const m = p.match(/^typography\.(.+)\.(line-height|letter-spacing)$/);
    if (!m) continue;
    const size = out[`typography.${m[1]}.font-size`];
    if (typeof size !== 'number') continue;
    if (m[2] === 'line-height' && typeof out[p] === 'number') out[p] = Math.round(size * out[p]);
    if (m[2] === 'letter-spacing') out[p] = typeof out[p] === 'object' ? Math.round(out[p].em * size * 100) / 100 : out[p];
  }
  for (const p of Object.keys(out)) if (out[p] && typeof out[p] === 'object' && 'em' in out[p]) out[p] = out[p].em * 16;
  return out;
}

// ---------- Figma ----------
const FIGMA_SCOPES = {
  'color.bg': ['FRAME_FILL', 'SHAPE_FILL'],
  'color.text': ['TEXT_FILL'],
  'color.border': ['STROKE_COLOR'],
  'color.icon': ['SHAPE_FILL', 'STROKE_COLOR'],
  'color.data': ['FRAME_FILL', 'SHAPE_FILL', 'STROKE_COLOR'],
  'space.inset': ['GAP'],
  'space.stack': ['GAP'],
  'space.inline': ['GAP'],
  size: ['WIDTH_HEIGHT'],
  radius: ['CORNER_RADIUS'],
  'border-width': ['STROKE_FLOAT'],
  opacity: ['OPACITY'],
  copy: ['TEXT_CONTENT'],
  'typography.*.font-size': ['FONT_SIZE'],
  'typography.*.font-weight': ['FONT_WEIGHT'],
  'typography.*.line-height': ['LINE_HEIGHT'],
  'typography.*.letter-spacing': ['LETTER_SPACING'],
  'typography.*.font-family': ['FONT_FAMILY'],
  'typography.family': ['FONT_FAMILY'],
};
function figmaScopes(p) {
  const key2 = p.slice(0, 2).join('.');
  if (FIGMA_SCOPES[key2]) return FIGMA_SCOPES[key2];
  if (p[0] === 'typography') return FIGMA_SCOPES[`typography.*.${p[2]}`] ?? [];
  return FIGMA_SCOPES[p[0]] ?? [];
}
function figmaType(t) {
  if (t.$type === 'color') return 'COLOR';
  if (t.$type === 'string' || t.$type === 'fontFamily') return 'STRING';
  if (['dimension', 'number', 'fontWeight'].includes(t.$type)) return 'FLOAT';
  return null; // shadow, duration, cubicBezier → no son variables en Figma
}
function figmaLiteral(t) {
  if (t.$type === 'dimension') {
    const v = String(t.$value);
    if (v.endsWith('em') && !v.endsWith('rem')) return { value: parseFloat(v) * 100, unit: 'PERCENT' };
    return { value: px(v) };
  }
  if (t.$type === 'number' && t.path.includes('line-height')) return { value: Math.round(Number(t.$value) * 100), unit: 'PERCENT' };
  if (t.$type === 'fontFamily') return { value: String(t.$value).split(',')[0].replace(/['"]/g, '').trim() };
  if (t.$type === 'color') return { value: String(t.$value).toUpperCase() };
  return { value: t.$value };
}
function figmaValue(t) {
  const o = t.original.$value;
  if (typeof o === 'string' && /^\{[^}]+\}$/.test(o)) return { alias: o.slice(1, -1).split('.').join('/') };
  return figmaLiteral(t);
}

async function main() {
  await fs.mkdir(DIST, { recursive: true });
  const base = await load(BASE);
  const tokens = base.allTokens.map((t) => ({ ...t, tier: tierOf(t) }));

  // Regla fundamental verificada en build: semántico → primitivo; componente → semántico.
  const checkLayers = (list, dict) => {
    for (const t of list) {
      const o = t.original.$value;
      if (!usesReferences(o)) {
        // Excepción documentada: los textos (copy) son STRING literales en la capa semántica.
        if (t.tier !== 'primitive' && t.$type !== 'string') throw new Error(`El token ${t.path.join('/')} (${t.tier}) tiene un valor crudo. Solo los primitivos pueden tenerlos.`);
        continue;
      }
      for (const r of getReferences(o, dict.tokens, { usesDtcg: true })) {
        const rt = tierOf(r);
        if (t.tier === 'semantic' && rt !== 'primitive') throw new Error(`${t.path.join('/')} debe apuntar a un primitivo, apunta a ${r.path.join('/')}`);
        if (t.tier === 'component' && rt !== 'semantic') throw new Error(`${t.path.join('/')} (componente) debe apuntar a un semántico, apunta a ${r.path.join('/')}`);
      }
    }
  };
  checkLayers(tokens, base);

  // ---------- modos ----------
  const modeTokens = {};
  const modeDicts = {};
  for (const [name, m] of Object.entries(MODES)) {
    const d = await load([...BASE, m.abs]);
    const only = d.allTokens.filter((t) => posix(t.filePath) === m.abs).map((t) => ({ ...t, tier: 'semantic' }));
    checkLayers(only, d);
    for (const t of only) if (!tokens.some((b) => b.name === t.name)) throw new Error(`El modo "${name}" define ${t.path.join('.')}, que no existe en el modo base. Un modo solo sobrescribe valores.`);
    modeTokens[name] = only;
    modeDicts[name] = d;
  }

  const prim = tokens.filter((t) => t.tier === 'primitive');
  const sem = tokens.filter((t) => t.tier !== 'primitive');
  const modeCss = Object.entries(MODES).map(([name, m]) => {
    const list = modeTokens[name];
    if (m.kind === 'breakpoint') return `/* Modo ${name} */\n@media ${m.media} {\n${indentBlock(cssBlock(list, modeDicts[name]))}\n}`;
    const blocks = [`/* Tema ${name} */\n${cssBlock(list, modeDicts[name], `:root${m.selector}, ${m.selector}`)}`];
    // prefers-color-scheme solo admite light/dark: un tema con otro nombre (p. ej. "contraste") no sigue al sistema.
    if (m.followSystem && !['light', 'dark'].includes(name)) console.warn(`⚠ modo "${name}": followSystem solo aplica a temas llamados light o dark; se ignora.`);
    else if (m.followSystem) blocks.push(`/* Tema ${name} por preferencia del sistema (salvo que la página fuerce data-theme="light") */\n@media (prefers-color-scheme: ${name}) {\n${indentBlock(cssBlock(list, modeDicts[name], ':root:not([data-theme="light"])'))}\n}`);
    return blocks.join('\n\n');
  });
  // Tema claro explícito: restaura los valores base de todo lo que algún tema sobrescribe. Permite anidar
  // <div data-theme="light"> dentro de una zona oscura (o del sistema en oscuro).
  const themed = new Set(Object.entries(MODES).filter(([, m]) => m.kind === 'theme').flatMap(([n]) => modeTokens[n].map((t) => t.name)));
  if (themed.size) modeCss.push(`/* Tema light explícito (anidable) */\n${cssBlock(sem.filter((t) => themed.has(t.name)), base, ':root[data-theme="light"], [data-theme="light"]')}`);
  // ---------- productos (ADR-0015) ----------
  // Un producto reasigna rampas de primitivos (brand.* → brand-secundario.*) y sobrescribe pocos semánticos por tema.
  // Se declara en <html data-product="…">. Especificidad: producto (0,2,0) va después de los temas; producto × tema (0,3,0)
  // devuelve a cada token sobrescrito su valor del tema, así las sobrescrituras del claro no se filtran al oscuro.
  const productCss = [];
  const productsJson = {};
  const themeModes = Object.entries(MODES).filter(([, m]) => m.kind === 'theme');
  const lines = (list, dict) => list.filter((t) => t.$type !== 'string').map((t) => `  --${t.name}: ${cssValue(t, dict)};`);
  const overridesOf = async (label, file, extra = []) => {
    const d = await load([...BASE, ...extra, file]);
    const only = d.allTokens.filter((t) => posix(t.filePath) === file).map((t) => ({ ...t, tier: 'semantic' }));
    checkLayers(only, d);
    for (const t of only) if (!sem.some((b) => b.name === t.name)) throw new Error(`${label} define ${t.path.join('.')}, que no existe en el modo base. Un producto solo sobrescribe valores.`);
    return { only, d };
  };
  for (const [pname, p] of Object.entries(CONFIG.products ?? {})) {
    const label = `El producto "${pname}"`;
    const pfile = posix(path.join(SPECS, p.file));
    if (!existsSync(pfile)) throw new Error(`${label}: no existe specs/tokens/${p.file}`);
    const themeFiles = {};
    for (const [t, f] of Object.entries(p.themes ?? {})) {
      if (MODES[t]?.kind !== 'theme') throw new Error(`${label}: "${t}" no es un modo de tipo theme en ds.config.json`);
      themeFiles[t] = posix(path.join(SPECS, f));
      if (!existsSync(themeFiles[t])) throw new Error(`${label}: no existe specs/tokens/${f}`);
    }
    // Reasignación de rampas: cada paso de la rampa origen debe existir en la destino.
    const ramp = [];
    const rampTree = {};
    for (const [from, to] of Object.entries(p.palette ?? {})) {
      const steps = prim.filter((t) => t.path[0] === from);
      if (!steps.length) throw new Error(`${label}: la rampa "${from}" no existe en los primitivos`);
      for (const t of steps) {
        const target = prim.find((x) => x.path[0] === to && x.path.slice(1).join('.') === t.path.slice(1).join('.'));
        if (!target) throw new Error(`${label}: falta ${to}.${t.path.slice(1).join('.')} para reasignar ${t.path.join('.')}`);
        ramp.push(`  --${t.name}: var(--${target.name});`);
        let o = rampTree;
        t.path.slice(0, -1).forEach((k) => (o = o[k] ??= {}));
        o[t.path.at(-1)] = { $type: t.$type, $value: `{${target.path.join('.')}}` };
      }
    }
    const light = await overridesOf(label, pfile);
    const sel = `:root${p.selector}`;
    productCss.push(`/* Producto ${pname} */\n${sel} {\n${[...ramp, ...lines(light.only, light.d)].join('\n')}\n}`);

    // Valores resueltos por producto × tema para el validador de contraste (la rampa se aplica con un archivo temporal).
    const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), `ds-product-${pname}-`));
    const tmpRamp = posix(path.join(tmpDir, 'ramp.json'));
    await fs.writeFile(tmpRamp, JSON.stringify(rampTree));
    const resolved = async (files) => (await load([...BASE, tmpRamp, ...files])).allTokens
      .filter((t) => t.path[0] === 'color' && t.$type === 'color')
      .map((t) => ({ path: t.path.join('.'), value: t.$value }));
    const themes = { light: await resolved([pfile]) };
    for (const [t, m] of themeModes) {
      const tf = themeFiles[t];
      const own = tf ? await overridesOf(`${label} (tema ${t})`, tf, [m.abs]) : { only: [] };
      const names = new Set([...light.only, ...own.only].map((x) => x.name));
      const dT = await load([...BASE, m.abs, ...(tf ? [tf] : [])]);
      const block = lines(dT.allTokens.filter((x) => names.has(x.name) && x.path[0] !== 'brand'), dT);
      if (block.length) {
        productCss.push(`/* Producto ${pname} · tema ${t} */\n${sel}${m.selector} {\n${block.join('\n')}\n}`);
        if (m.followSystem && ['light', 'dark'].includes(t)) productCss.push(`@media (prefers-color-scheme: ${t}) {\n${indentBlock(`${sel}:not([data-theme="light"]) {\n${block.join('\n')}\n}`)}\n}`);
      }
      themes[t] = await resolved([m.abs, ...(tf ? [tf] : [])]);
    }
    await fs.rm(tmpDir, { recursive: true, force: true });
    productsJson[pname] = { selector: p.selector, palette: p.palette ?? {}, themes };
  }

  const css = `${HEADER}
/* ── Capa 1 · Primitivos (valores crudos; ningún componente los consume) ── */
${cssBlock(prim, base)}

/* ── Capa 2-3 · Semánticos y de componente (modo base) ── */
${cssBlock(sem, base)}

${modeCss.join('\n\n')}
${productCss.length ? `\n/* ── Productos (ADR-0015): <html data-product="…"> ── */\n${productCss.join('\n\n')}\n` : ''}`;
  await fs.writeFile(path.join(DIST, 'tokens.css'), css);
  await fs.writeFile(path.join(DIST, 'theme.css'), tailwindTheme(tokens));

  // Sass: alias legibles a las variables CSS (los modos siguen funcionando porque apuntan a var()).
  const scss = `${HEADER.replace('/*', '//').replace(' */', '')}// Uso: @use '<scope>/tokens/tokens.scss' as ds;  →  padding: ds.$space-inset-md;
${sem.filter((t) => t.$type !== 'string').map((t) => `$${t.name}: var(--${t.name});`).join('\n')}
`;
  await fs.writeFile(path.join(DIST, 'tokens.scss'), scss);

  // JSON plano: lo consumen los validadores, el lint y los agentes.
  const flat = tokens.map((t) => ({
    name: t.name,
    path: t.path.join('.'),
    figma: t.path.join('/'),
    css: `--${t.name}`,
    tier: t.tier,
    type: t.$type,
    value: t.$value,
    ref: typeof t.original.$value === 'string' && usesReferences(t.original.$value) ? t.original.$value.slice(1, -1) : null,
    description: t.$description ?? null,
    file: rel(t.filePath),
  }));
  const modes = Object.fromEntries(
    Object.entries(modeTokens).map(([m, list]) => [m, { kind: MODES[m].kind, tokens: list.map((t) => ({ path: t.path.join('.'), value: t.$value, ref: String(t.original.$value).slice(1, -1) })) }]),
  );
  await fs.writeFile(path.join(DIST, 'tokens.json'), JSON.stringify({ tokens: flat, modes, products: productsJson }, null, 2));

  // JS + tipos
  const copy = {};
  for (const t of tokens.filter((t) => t.path[0] === 'copy')) {
    let o = copy;
    t.path.slice(1, -1).forEach((k) => (o = o[k] ??= {}));
    o[t.path.at(-1)] = t.$value;
  }
  const semVisual = sem.filter((t) => t.$type !== 'string');
  const values = Object.fromEntries(semVisual.map((t) => [t.path.join('.'), t.$value]));
  const vars = Object.fromEntries(semVisual.map((t) => [t.path.join('.'), `var(--${t.name})`]));
  await fs.writeFile(
    path.join(DIST, 'tokens.js'),
    `${HEADER}/** Textos recurrentes (copy.*). */
export const copy = ${JSON.stringify(copy, null, 2)};
/** Ruta del token → var(--…). Úsalo en estilos para que los temas sigan funcionando. */
export const cssVars = ${JSON.stringify(vars, null, 2)};
/** Ruta del token → valor del modo base. Solo para lo que no admite CSS (canvas, gráficos, correos). */
export const values = ${JSON.stringify(values, null, 2)};
export const cssVar = (path) => cssVars[path];
`,
  );
  const union = (pred) => semVisual.filter(pred).map((t) => `'${t.path.join('.')}'`).join(' | ') || 'never';
  await fs.writeFile(
    path.join(DIST, 'tokens.d.ts'),
    `${HEADER}export type SemanticToken = ${union(() => true)};
export type ColorToken = ${union((t) => t.path[0] === 'color')};
export type SpaceToken = ${union((t) => t.path[0] === 'space')};
export type SizeToken = ${union((t) => t.path[0] === 'size')};
export type RadiusToken = ${union((t) => t.path[0] === 'radius')};
export type TextStyle = ${[...new Set(sem.filter((t) => t.path[0] === 'typography' && t.path[1] !== 'family').map((t) => `'${t.path[1]}'`))].join(' | ')};
export declare const copy: ${JSON.stringify(copy).replace(/"([^"]+)":"[^"]*"/g, '"$1": string')};
export declare const cssVars: Record<SemanticToken, string>;
export declare const values: Record<SemanticToken, string | number>;
export declare function cssVar(path: SemanticToken): string;
`,
  );

  // React Native: un mapa plano por tema. Los modos "breakpoint" llamados mobile se aplican siempre (es móvil).
  const nativeBase = nativeMap([...sem, ...Object.entries(modeTokens).filter(([m]) => MODES[m].kind === 'breakpoint' && m === 'mobile').flatMap(([, l]) => l)]);
  const themes = { light: nativeBase };
  for (const [m, list] of Object.entries(modeTokens)) if (MODES[m].kind === 'theme') {
    // un tema sobrescribe valores; las tipografías dependen de los dos, por eso se recalcula todo
    const byName = new Map([...sem, ...list].map((t) => [t.name, t]));
    themes[m] = nativeMap([...byName.values()]);
  }
  await fs.writeFile(
    path.join(DIST, 'tokens.native.js'),
    `${HEADER}/** Valores resueltos por tema (px → número; line-height y letter-spacing absolutos). */
export const themes = ${JSON.stringify(themes, null, 2)};
export const theme = themes.light;
export default themes;
`,
  );
  await fs.writeFile(
    path.join(DIST, 'tokens.native.d.ts'),
    `${HEADER}export type NativeValue = string | number | { shadowColor: string; shadowOffset: { width: number; height: number }; shadowOpacity: number; shadowRadius: number; elevation: number };
export type NativeTheme = Record<string, NativeValue>;
export declare const themes: Record<${['light', ...Object.keys(themes).filter((k) => k !== 'light')].map((k) => `'${k}'`).join(' | ')}, NativeTheme>;
export declare const theme: NativeTheme;
export default themes;
`,
  );

  // ---------- Figma ----------
  const modeFor = (collection) => Object.entries(MODES).filter(([, m]) => m.figma?.collection === collection);
  const collection = (name, list, baseMode, hidden) => {
    const extra = modeFor(name);
    const modeNames = [baseMode, ...extra.map(([, m]) => m.figma.mode)];
    return {
      name,
      modes: modeNames,
      hiddenFromPublishing: hidden,
      variables: list
        .filter((t) => figmaType(t))
        .map((t) => {
          const valuesByMode = { [baseMode]: figmaValue(t) };
          for (const [mName, m] of extra) {
            const o = modeTokens[mName].find((x) => x.name === t.name);
            valuesByMode[m.figma.mode] = o ? figmaValue(o) : valuesByMode[baseMode];
          }
          return {
            name: t.path.join('/'),
            type: figmaType(t),
            description: t.$description ?? '',
            scopes: hidden ? [] : figmaScopes(t.path),
            codeSyntax: { WEB: `var(--${t.name})` },
            valuesByMode,
          };
        }),
    };
  };
  const baseOf = (col, fallback) => Object.values(MODES).find((m) => m.figma?.collection === col)?.figma.base ?? fallback;
  const typo = sem.filter((t) => t.path[0] === 'typography');
  // Mayúsculas por estilo ($extensions "ds.text-case"): van en el text style para que las capas no se desvinculen.
  const typoGroups = JSON.parse(readFileSync(path.join(SPECS, 'semantic/typography.json'), 'utf8')).typography ?? {};
  const FIGMA_CASE = { uppercase: 'UPPER', lowercase: 'LOWER', capitalize: 'TITLE' };
  const textStyles = [...new Set(typo.filter((t) => t.path[1] !== 'family').map((t) => t.path[1]))].map((s) => {
    const [fam, n] = s.split('-');
    const label = fam === 'heading' ? n.toUpperCase() : `${fam[0].toUpperCase()}${fam.slice(1)} ${n}`;
    return {
      name: `${fam[0].toUpperCase()}${fam.slice(1)}/${label}`,
      token: `typography.${s}`,
      ...(FIGMA_CASE[typoGroups[s]?.$extensions?.['ds.text-case']] ? { textCase: FIGMA_CASE[typoGroups[s].$extensions['ds.text-case']] } : {}),
      boundVariables: Object.fromEntries(['font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing'].map((p) => [p, `typography/${s}/${p}`])),
    };
  });
  const effectStyles = tokens
    .filter((t) => t.$type === 'shadow' && t.tier === 'semantic')
    .map((t) => ({ name: `Elevation/${t.path[1]}`, css: t.$value, from: t.original.$value.slice(1, -1).replace('.', '/') }));
  // Familia tal como existe en Figma: el primer nombre de la pila sin el sufijo " Variable" (las fuentes variables web).
  // figma.font fija la de la interfaz (sans) y figma.fontMap corrige cualquier otra ({ "Nombre en la pila": "Nombre en Figma" }).
  const firstFamily = (t) => String(t.$value).split(',')[0].replace(/['"]/g, '').trim();
  const fontMap = Object.fromEntries(prim.filter((t) => t.$type === 'fontFamily').map((t) => [firstFamily(t), firstFamily(t).replace(/ Variable$/, '')]));
  const sans = prim.find((t) => t.path.join('.') === 'font-family.sans');
  if (sans) fontMap[firstFamily(sans)] = CONFIG.figma?.font ?? 'Inter';
  Object.assign(fontMap, CONFIG.figma?.fontMap ?? {});
  const figma = {
    $comment: 'GENERADO. Entrada de scripts/figma/push-variables.figma.js (borde specs → Figma). Primitives sin scopes ni publicación; Semantic y Typography con scopes y code syntax.',
    system: CONFIG.name,
    font: CONFIG.figma?.font ?? 'Inter',
    fontMap,
    collections: [
      collection('Primitives', prim, 'Value', true),
      collection('Semantic', sem.filter((t) => t.path[0] !== 'typography'), baseOf('Semantic', 'Light'), false),
      collection('Typography', typo, baseOf('Typography', 'Desktop'), false),
    ],
    textStyles,
    effectStyles,
  };
  await fs.writeFile(path.join(DIST, 'figma-variables.json'), JSON.stringify(figma, null, 2));

  const count = (tier) => tokens.filter((t) => t.tier === tier).length;
  const modeList = Object.keys(MODES).join(', ') || 'ninguno';
  console.log(`✔ tokens: ${count('primitive')} primitivos · ${count('semantic')} semánticos · ${count('component')} de componente · modos: ${modeList}`);
}

main().catch((e) => {
  console.error(`✖ ${e.message}`);
  process.exit(1);
});

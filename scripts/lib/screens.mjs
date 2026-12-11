// Contratos de pantalla (ADR-0007): lectura, validación y recorrido. Una pantalla solo instancia componentes.
import fs from 'node:fs';
import path from 'node:path';
import { SPECS } from './specs.mjs';

const DIR = path.join(SPECS, 'screens');
/** Props que los adaptadores aceptan sin estar en el contrato del componente: solo accesibilidad. */
const A11Y_PROPS = ['ariaLabel', 'headingLevel'];

export function loadScreens() {
  if (!fs.existsSync(DIR)) return [];
  return fs.readdirSync(DIR).filter((f) => f.endsWith('.screen.json')).sort()
    .map((f) => ({ file: `specs/screens/${f}`, screen: JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')) }));
}

/** Recorre todos los nodos de una región, también los que van dentro de content. */
export function walkNodes(nodes, visit, at = '') {
  nodes.forEach((n, i) => {
    const where = `${at}[${i}]`;
    visit(n, where);
    if (n.children) walkNodes(n.children, visit, `${where}.children`);
    for (const [slot, v] of Object.entries(n.content ?? {})) if (isNodes(v)) walkNodes(v, visit, `${where}.content.${slot}`);
  });
}
export const isNodes = (v) => Array.isArray(v) && v.length > 0 && v.every((x) => x && typeof x === 'object' && (x.component || x.layout || x.app));

/** Devuelve [archivo, mensaje] por cada error. */
export function validateScreens({ ajv, specs, tokens, products, icons, list = loadScreens() }) {
  const out = [];
  const validate = ajv.compile(JSON.parse(fs.readFileSync(path.join(SPECS, 'schema/screen.schema.json'), 'utf8')));
  const byName = new Map(specs.map(({ spec }) => [spec.name, spec]));
  for (const { file, screen } of list) {
    const err = (msg) => out.push([file, msg]);
    if (!validate(screen)) { for (const e of validate.errors) err(`${e.instancePath || '/'} ${e.message}`); continue; }
    const token = (t, where) => { if (tokens.byPath.get(t)?.tier !== 'semantic') err(`${where}: "${t}" no es un token semántico`); };
    for (const [k, t] of Object.entries(screen.layout)) token(t, `layout.${k}`);
    if (screen.product && !products[screen.product]) err(`producto inexistente: ${screen.product}`);
    for (const r of screen.requirements) if (!fs.existsSync(path.join(SPECS, r))) err(`requisito inexistente: specs/${r}`);
    for (const [state, regions] of Object.entries(screen.states)) for (const [region, nodes] of Object.entries(regions)) walkNodes(nodes, (n, where) => {
      if (n.gap) { token(n.gap, where); if (!n.gap.startsWith(n.layout === 'row' ? 'space.inline.' : 'space.stack.')) err(`${where}: ${n.layout} usa ${n.layout === 'row' ? 'space.inline' : 'space.stack'}`); }
      if (!n.component) return;
      const spec = byName.get(n.component);
      if (!spec) { err(`${where}: no existe el componente "${n.component}"`); return; }
      for (const [k, v] of Object.entries(n.props ?? {})) {
        const p = spec.props[k];
        if (!p) { if (!A11Y_PROPS.includes(k)) err(`${where}: ${n.component} no tiene la prop "${k}"`); }
        else if (p.type === 'enum' && !p.values.includes(v)) err(`${where}: ${n.component}.${k} no admite "${v}"`);
        else if (p.type === 'boolean' && typeof v !== 'boolean') err(`${where}: ${n.component}.${k} es verdadero o falso`);
        else if (p.type === 'slot') err(`${where}: ${n.component}.${k} va en content`);
      }
      for (const k of Object.keys(n.content ?? {})) if (spec.props[k]?.type !== 'slot' && !spec.anatomy[k]) err(`${where}: ${n.component} no tiene el contenido "${k}"`);
      for (const [k, p] of Object.entries(spec.props)) if (p.required && n.content?.[k] === undefined && n.props?.[k] === undefined) err(`${where}: ${n.component} necesita "${k}"`);
      if (n.component === 'ScreenHeader') err(`${where}: ScreenHeader trae su propio H1; la pantalla ya define "title"`);
      for (const v of Object.values(n.content ?? {})) {
        if (typeof v === 'string' && /^\{copy\..+\}$/.test(v)) token(v.slice(1, -1), where);
        if (Array.isArray(v) && !isNodes(v)) for (const i of v) if (i?.icon && !icons[i.icon]) err(`${where}: no existe el icono "${i.icon}"`);
      }
    }, `${state}.${region}`);
  }
  return out;
}

/** Semver de pantallas (ADR-0007). Devuelve { level, changes }. */
export function diffScreen(prev, next) {
  const changes = [];
  let level = 'none';
  const rank = ['none', 'patch', 'minor', 'major'];
  const note = (l, msg) => { if (rank.indexOf(l) > rank.indexOf(level)) level = l; changes.push(`**${l}** · ${msg}`); };
  const count = (nodes) => { const m = {}; walkNodes(nodes, (n) => { const k = n.component ?? n.app; if (k) m[k] = (m[k] ?? 0) + 1; }); return m; };
  for (const [s, regions] of Object.entries(prev.states)) {
    if (!next.states[s]) { note('major', `estado \`${s}\` eliminado`); continue; }
    for (const r of Object.keys(regions)) if (!next.states[s][r]) note('major', `región \`${s}.${r}\` eliminada`);
  }
  for (const [s, regions] of Object.entries(next.states)) for (const [r, nodes] of Object.entries(regions)) {
    if (!prev.states[s]?.[r]) { note('minor', `región \`${s}.${r}\` agregada`); continue; }
    const [a, b] = [count(prev.states[s][r]), count(nodes)];
    for (const k of Object.keys(b)) if (b[k] > (a[k] ?? 0)) note('minor', `\`${s}.${r}\`: se agrega ${k}`);
    if (JSON.stringify(prev.states[s][r]) !== JSON.stringify(nodes)) note('patch', `\`${s}.${r}\`: cambia el contenido`);
  }
  if (JSON.stringify(prev.layout) !== JSON.stringify(next.layout)) note('patch', 'layout');
  return { level, changes };
}

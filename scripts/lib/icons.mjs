// Lee specs/icons (ADR-0017) y convierte cada SVG de Lucide en un solo trazo. Determinístico y sin dependencias.
import fs from 'node:fs';
import path from 'node:path';
import { SPECS } from './specs.mjs';

const ROOT_ATTRS = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
const NUM = '[-+]?(?:\\d*\\.\\d+|\\d+\\.?)';
const attrsOf = (s) => Object.fromEntries([...s.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const round = (n) => Math.round(n * 1000) / 1000;

// Dentro de un trazo unido, una "m" inicial sería relativa a la forma anterior: se hace absoluta.
function absoluteStart(d) {
  const m = new RegExp(`^\\s*m\\s*(${NUM})[\\s,]*(${NUM})[\\s,]*`).exec(d);
  if (!m) return d.trim();
  const rest = d.slice(m[0].length).trim();
  return `M${m[1]} ${m[2]}${/^[-+.\d]/.test(rest) ? 'l' : ''}${rest}`;
}
const SHAPES = {
  path: { allowed: ['d'], to: (a) => absoluteStart(a.d) },
  circle: { allowed: ['cx', 'cy', 'r'], to: ({ cx, cy, r }) => `M${round(+cx - +r)} ${cy}a${r} ${r} 0 1 0 ${round(2 * r)} 0a${r} ${r} 0 1 0 ${round(-2 * r)} 0z` },
  line: { allowed: ['x1', 'y1', 'x2', 'y2'], to: (a) => `M${a.x1} ${a.y1}L${a.x2} ${a.y2}` },
  rect: {
    allowed: ['x', 'y', 'width', 'height', 'rx', 'ry'],
    to: ({ x = 0, y = 0, width: w, height: h, rx, ry }) => {
      const r = +(rx ?? ry ?? 0);
      if (+(ry ?? r) !== r) throw new Error('rect con rx y ry distintos');
      if (!r) return `M${x} ${y}h${w}v${h}h${-w}z`;
      const a = (dx, dy) => `a${r} ${r} 0 0 1 ${dx} ${dy}`;
      return `M${round(+x + r)} ${y}h${round(w - 2 * r)}${a(r, r)}v${round(h - 2 * r)}${a(-r, r)}h${round(2 * r - w)}${a(-r, -r)}v${round(2 * r - h)}${a(r, -r)}z`;
    },
  },
};

export function svgToPath(svg, label = 'svg') {
  const m = /^\s*(?:<!--[\s\S]*?-->\s*)*<svg\b([^>]*)>([\s\S]*)<\/svg>\s*$/.exec(svg);
  if (!m) throw new Error(`${label}: no es un SVG de Lucide`);
  const root = attrsOf(m[1]);
  for (const [k, v] of Object.entries(ROOT_ATTRS)) if (root[k] !== v) throw new Error(`${label}: ${k}="${root[k]}" y se esperaba "${v}"`);
  const out = [];
  const left = m[2].replace(/<([a-z]+)((?:\s+[\w:-]+="[^"]*")*)\s*\/>/g, (_, tag, raw) => {
    const shape = SHAPES[tag];
    const a = attrsOf(raw);
    const extra = Object.keys(a).filter((k) => !shape?.allowed.includes(k));
    if (!shape || extra.length) throw new Error(`${label}: forma no admitida <${tag}> ${extra.join(' ')}`);
    out.push(shape.to(a));
    return '';
  });
  if (left.trim()) throw new Error(`${label}: contenido no admitido "${left.trim().slice(0, 40)}"`);
  const d = out.join('');
  if (!d || !/^[MmLlHhVvCcSsQqTtAaZz\d\s.,+-]+$/.test(d)) throw new Error(`${label}: trazo vacío o con caracteres no admitidos`);
  return d;
}

export function loadIcons(dir = path.join(SPECS, 'icons')) {
  const cfg = JSON.parse(fs.readFileSync(path.join(dir, 'icons.json'), 'utf8'));
  const lib = path.join(dir, cfg.library);
  const icons = {};
  for (const [name, source] of Object.entries(cfg.icons)) {
    if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name) || !/^[a-z0-9-]+$/.test(source)) throw new Error(`specs/icons/icons.json: nombre no válido "${name}": "${source}"`);
    const file = path.join(lib, `${source}.svg`);
    if (!fs.existsSync(file)) throw new Error(`specs/icons/icons.json: "${name}" pide ${source}.svg y no existe`);
    icons[name] = svgToPath(fs.readFileSync(file, 'utf8'), `${source}.svg`);
  }
  const used = new Set(Object.values(cfg.icons));
  const spare = fs.readdirSync(lib).filter((f) => f.endsWith('.svg') && !used.has(f.slice(0, -4)));
  if (spare.length) throw new Error(`specs/icons: SVG sin usar en icons.json: ${spare.join(', ')}`);
  return { ...cfg, icons, licenseText: fs.readFileSync(path.join(lib, 'LICENSE'), 'utf8').replace(/\r\n/g, '\n').trim() };
}

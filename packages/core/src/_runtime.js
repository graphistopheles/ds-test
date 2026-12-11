// GENERADO desde ds.config.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
/**
 * Clases BEM por parte de la anatomía. Los modificadores (--prop-valor) van solo en la raíz;
 * las partes heredan la variante por selector en components.css.
 */
export function classes(block, parts, modifiers, defaults, props = {}, allowed = {}) {
  const p = { ...defaults };
  for (const [k, v] of Object.entries(props)) if (v !== undefined && v !== null) p[k] = v;
  // Solo valores del contrato: un valor desconocido (error o entrada no confiable) vuelve al default y nunca llega al HTML.
  const ok = (m) => p[m] !== undefined && (!allowed[m] || allowed[m].includes(String(p[m])));
  for (const m of modifiers) if (p[m] !== undefined && !ok(m)) devWarn(`${block}: ${m}="${String(p[m])}" no está en el contrato (${allowed[m].join(', ')}); se usa el valor por defecto.`);
  const value = (m) => (ok(m) ? String(p[m]) : defaults[m] !== undefined ? String(defaults[m]) : undefined);
  const root = [block, ...modifiers.filter((m) => value(m) !== undefined).map((m) => `${block}--${m}-${value(m)}`)];
  return Object.fromEntries(parts.map((part) => [part, part === 'root' ? root.join(' ') : `${block}__${part}`]));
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
  console.warn(`[design system] ${message}`);
}

const SAFE_SCHEMES = ['http:', 'https:', 'mailto:', 'tel:'];
/**
 * href seguro para enlaces del sistema: relativo, #ancla, http(s), mailto o tel. Cualquier otro esquema
 * (javascript:, data:, vbscript:…) se sustituye por un destino inerte. Los navegadores ignoran espacios y
 * caracteres de control dentro del esquema ("java\tscript:"), así que se quitan antes de comprobarlo.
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

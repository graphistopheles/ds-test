// Utilidades de color sin dependencias: contraste WCAG y generación de paletas en OKLCH.
// Las usan init.mjs (paleta de marca a partir de un hex) y validate-specs.mjs (contraste).

export function hexToRgb(hex) {
  const m = String(hex).trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return null;
  const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join('') : m[1];
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
}
export const rgbToHex = (rgb) => '#' + rgb.map((c) => Math.round(Math.min(1, Math.max(0, c)) * 255).toString(16).padStart(2, '0')).join('').toUpperCase();

const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const fromLinear = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

/**
 * Cualquier color de token → { rgb: [r, g, b] (0-1), a } o null si no se puede interpretar.
 * Admite #rgb, #rgba, #rrggbb, #rrggbbaa, rgb()/rgba() (comas o espacios, % opcional) y oklch(L C H [/ a]).
 * Un color que no se entiende NO se da por bueno: el validador lo trata como error.
 */
export function parseColor(value) {
  const s = String(value ?? '').trim().toLowerCase();
  let m = s.match(/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/);
  if (m) {
    const h = m[1].length <= 4 ? [...m[1]].map((c) => c + c).join('') : m[1];
    const n = (i) => parseInt(h.slice(i, i + 2), 16) / 255;
    return { rgb: [n(0), n(2), n(4)], a: h.length === 8 ? n(6) : 1 };
  }
  const num = (x, scale) => (x.endsWith('%') ? (parseFloat(x) / 100) * scale : parseFloat(x));
  m = s.match(/^rgba?\(([^)]+)\)$/);
  if (m) {
    const parts = m[1].split(/[\s,/]+/).filter(Boolean);
    if (parts.length < 3) return null;
    const rgb = parts.slice(0, 3).map((x) => num(x, 255) / 255);
    const a = parts[3] !== undefined ? num(parts[3], 1) : 1;
    return rgb.concat(a).some(Number.isNaN) ? null : { rgb, a };
  }
  m = s.match(/^oklch\(([^)]+)\)$/);
  if (m) {
    const parts = m[1].split(/[\s/]+/).filter(Boolean);
    if (parts.length < 3) return null;
    const L = num(parts[0], 1), C = num(parts[1], 0.4), H = parseFloat(parts[2]);
    const a = parts[3] !== undefined ? num(parts[3], 1) : 1;
    if ([L, C, H, a].some(Number.isNaN)) return null;
    return { rgb: hexToRgb(oklchToHex([L, C, H])), a };
  }
  return null;
}

/** Color con alfa compuesto sobre un fondo opaco (lo que el ojo ve). */
export const composite = (fg, bg) => (fg.a >= 1 ? fg.rgb : fg.rgb.map((c, i) => c * fg.a + bg[i] * (1 - fg.a)));

// ---------- WCAG 2.x ----------
export const luminance = (rgb) => {
  const [r, g, b] = rgb.map(toLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export function contrast(a, b) {
  const [x, y] = [a, b].map((v) => (typeof v === 'string' ? hexToRgb(v) : v));
  if (!x || !y) return null;
  const [l1, l2] = [luminance(x), luminance(y)].sort((p, q) => q - p);
  return (l1 + 0.05) / (l2 + 0.05);
}

// ---------- OKLab / OKLCH ----------
function rgbToOklab(rgb) {
  const [r, g, b] = rgb.map(toLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
function oklabToLinear([L, a, b]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
}
export function hexToOklch(hex) {
  const [L, a, b] = rgbToOklab(hexToRgb(hex));
  return [L, Math.hypot(a, b), (Math.atan2(b, a) * 180) / Math.PI];
}
/** OKLCH → hex, reduciendo croma hasta entrar en la gama sRGB (mantiene luminosidad y tono). */
export function oklchToHex([L, C, H]) {
  const rad = (H * Math.PI) / 180;
  let c = C;
  for (let i = 0; i < 40; i++) {
    const lin = oklabToLinear([L, c * Math.cos(rad), c * Math.sin(rad)]);
    if (lin.every((v) => v >= -1e-4 && v <= 1 + 1e-4)) return rgbToHex(lin.map(fromLinear));
    c *= 0.9;
  }
  return rgbToHex(oklabToLinear([L, 0, 0]).map(fromLinear));
}

export const STEPS = ['50', '100', '150', '200', '300', '400', '500', '600', '700', '800', '900', '950'];
// Fracción del recorrido desde el color base (500) hacia el extremo claro (50) u oscuro (950).
const LIGHT = { 400: 0.3, 300: 0.5, 200: 0.68, 150: 0.78, 100: 0.87, 50: 0.95 };
const DARK = { 600: 0.18, 700: 0.36, 800: 0.55, 900: 0.75, 950: 0.88 };

/**
 * Paleta de 12 pasos con el color de entrada exactamente en 500.
 * Los claros pierden croma (fondos sutiles); los oscuros lo conservan casi todo (texto de marca legible).
 */
export function palette(hex) {
  const [L0, C0, H] = hexToOklch(hex);
  const out = {};
  for (const s of STEPS) {
    if (s === '500') { out[s] = rgbToHex(hexToRgb(hex)); continue; }
    if (LIGHT[s] !== undefined) {
      const t = LIGHT[s];
      out[s] = oklchToHex([L0 + (0.985 - L0) * t, C0 * (1 - t * 0.88), H]);
    } else {
      const t = DARK[s];
      out[s] = oklchToHex([L0 + (0.18 - L0) * t, C0 * (1 - t * 0.45), H]);
    }
  }
  return out;
}

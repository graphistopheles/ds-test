// Lint de consumo: el código escrito a mano (apps y adaptadores) solo usa tokens semánticos.
// Rechaza: colores literales (hex, funciones, nombres), medidas absolutas o tipográficas (px, rem, em, pt, ch…),
// valores arbitrarios de Tailwind, variables de primitivos, números sueltos en estilos de React Native y el cruce
// de grupos de espaciado (padding = inset; gap = stack/inline). Se permiten %, vh/vw, fr, deg, s/ms y 0.
//   node scripts/lint-consumption.mjs [ruta…]   (por defecto: apps/* completas, adapters/*/src|example, adapters/_shared)
// Excepción justificada en una línea: comentario  ds-lint-ignore <motivo>.
// Es un lint por expresiones regulares (rápido, sin dependencias): para cobertura total en un equipo grande,
// complementarlo con stylelint (color-named, unit-allowed-list) y eslint-plugin-react-native (no-color-literals).
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadTokens, walk } from './lib/specs.mjs';

const args = process.argv.slice(2);
const sub = (base, subs) => (fs.existsSync(path.join(ROOT, base)) ? fs.readdirSync(path.join(ROOT, base), { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith('_')).flatMap((d) => subs.map((s) => path.join(ROOT, base, d.name, s))) : []);
const SURFACES = (args.length ? args.map((a) => path.resolve(a)) : [...sub('apps', ['']), ...sub('adapters', ['src', 'example']), path.join(ROOT, 'adapters/_shared')]).filter((p) => fs.existsSync(p));
const EXT = /\.(astro|ts|tsx|js|jsx|mjs|cjs|vue|svelte|html|css|scss|sass|less)$/;
// Salidas de build y archivos que no son superficie (tipos, configuración, pruebas). walk() ya omite node_modules, dist, out…
const IGNORE = [/\.d\.ts$/, /[\\/]generated[\\/]/, /\.(spec|test)\.[cm]?[jt]sx?$/, /(^|[\\/])[\w.-]*\.config\.[cm]?[jt]s$/, /[\\/](public|coverage|\.next|\.astro|out)[\\/]/];

const primitives = new Set(loadTokens().list.filter((t) => t.tier === 'primitive').map((t) => t.name));

// Los 148 colores con nombre de CSS (transparent, currentColor e inherit no son colores de marca y se permiten).
const NAMED = 'aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen'.split(' ');
const COLOR_PROP = '(?:color|background(?:-color)?|border(?:-(?:top|right|bottom|left|block|inline))?(?:-color)?|outline(?:-color)?|fill|stroke|caret-color|accent-color|text-decoration(?:-color)?|box-shadow|text-shadow|backgroundColor|borderColor|borderTopColor|borderBottomColor|shadowColor|tintColor|textShadowColor|placeholderTextColor)';
const RN_KEYS = '(?:padding|margin)(?:Horizontal|Vertical|Top|Bottom|Left|Right|Start|End)?|gap|rowGap|columnGap|fontSize|lineHeight|letterSpacing|border(?:Top|Bottom|Left|Right|Start|End)?(?:Left|Right)?(?:Radius|Width)|borderRadius|width|height|min(?:Width|Height)|max(?:Width|Height)|top|bottom|left|right|start|end|inset|shadowRadius|elevation';
// En React DOM solo las propiedades con unidad reciben "px": lineHeight, fontWeight, zIndex, opacity o flex aceptan números.
const DOM_PX_KEYS = '(?:padding|margin)(?:Top|Bottom|Left|Right|Inline|Block|InlineStart|InlineEnd|BlockStart|BlockEnd)?|gap|rowGap|columnGap|fontSize|letterSpacing|border(?:Top|Bottom|Left|Right)?(?:Left|Right)?(?:Radius|Width)|borderRadius|width|height|min(?:Width|Height)|max(?:Width|Height)|top|bottom|left|right|inset';

const RULES = [
  { id: 'color-literal', re: /(?<![\w&/])(?<!(?:href|to|id|for|action|src)=["'{`][^"'\s]*)#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/g, msg: 'color literal: usa un token semántico' },
  { id: 'color-fn', re: /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(/g, msg: 'función de color: usa un token semántico' },
  { id: 'color-named', re: new RegExp(`\\b${COLOR_PROP}\\s*[:=]\\s*\\{?\\s*['"\`]?[^;\\n'"\`]*?\\b(${NAMED.join('|')})\\b`, 'gi'), msg: 'color con nombre: usa un token semántico' },
  { id: 'unit-literal', re: /(?<![\w$.#-])-?(?:\d+\.?\d*|\.\d+)(?:px|rem|em|pt|pc|cm|mm|in|q|ch|ex)\b/gi, msg: 'medida literal: usa space/*, size/*, radius/* o typography/*', skip: (m) => /^-?0+(\.0+)?[a-z]+$/i.test(m) },
  { id: 'tw-arbitrary', re: /(?<![\w-])[a-z][\w-]*-\[[^\]]+\]/g, msg: 'valor arbitrario de Tailwind: si falta un valor, crea el token semántico' },
  { id: 'padding-group', re: /\b(?:p|px|py|pt|pb|pl|pr|ps|pe)-(?:stack|inline)-/g, msg: 'el padding interno usa space/inset/*' },
  { id: 'gap-group', re: /\bgap(?:-[xy])?-inset-/g, msg: 'el gap usa space/stack/* (vertical) o space/inline/* (horizontal)' },
  // React DOM convierte números en px: style={{ padding: 16 }} es una medida literal.
  { id: 'jsx-style-number', re: new RegExp(`style=\\{\\{[^}]*?\\b(?:${DOM_PX_KEYS})\\s*:\\s*-?\\d+(?:\\.\\d+)?(?![\\d%.\\w'"])`, 'g'), msg: 'número en style={{…}} (React lo convierte en px): usa var(--token) o una clase', only: (src, file) => /\.(tsx|jsx)$/.test(file) && !/from\s+['"]react-native['"]/.test(src), skip: (m) => /:\s*-?0(\.0+)?$/.test(m) },
  { id: 'rn-number', re: new RegExp(`\\b(?:${RN_KEYS})\\s*:\\s*-?\\d+(?:\\.\\d+)?(?![\\d%.\\w'"])`, 'g'), msg: 'número suelto en un estilo de React Native: usa useToken(…) o los estilos del componente', only: (src) => /from\s+['"]react-native['"]/.test(src), skip: (m) => /:\s*-?0(\.0+)?$/.test(m) },
];

/** Quita comentarios (CSS/JS/HTML) y el contenido de <code>, conservando los saltos de línea para reportar bien. */
function stripComments(src, file) {
  const blank = (s) => s.replace(/[^\n]/g, ' ');
  let out = src.replace(/\/\*[\s\S]*?\*\//g, blank).replace(/<!--[\s\S]*?-->/g, blank).replace(/<code[^>]*>[\s\S]*?<\/code>/g, blank);
  if (!/\.(css|scss|sass|less)$/.test(file)) out = out.replace(/(^|[\s;{}(),])\/\/[^\n]*/g, (m, pre) => pre + blank(m.slice(pre.length)));
  return out;
}

const problems = [];
const files = SURFACES.flatMap((s) => (fs.statSync(s).isDirectory() ? walk(s, EXT) : [s])).filter((f) => !IGNORE.some((r) => r.test(f)));
for (const file of files) {
  const src = fs.readFileSync(file, 'utf8');
  const raw = src.split('\n');
  stripComments(src, file).split('\n').forEach((code, i) => {
    if (raw[i].includes('ds-lint-ignore')) return;
    for (const r of RULES) {
      if (r.only && !r.only(src, file)) continue;
      for (const m of code.matchAll(r.re)) if (!r.skip?.(m[0])) problems.push({ file, line: i + 1, found: m[0].trim().slice(0, 60), msg: r.msg, id: r.id });
    }
    for (const m of code.matchAll(/(?:var\(\s*|-\(\s*|\$)--?([a-z0-9-]+)/g)) {
      if (primitives.has(m[1])) problems.push({ file, line: i + 1, found: m[0], msg: `"${m[1]}" es un PRIMITIVO: usa su semántico`, id: 'primitive-var' });
    }
  });
}

if (problems.length) {
  for (const p of problems) console.error(`✖ ${path.relative(ROOT, p.file)}:${p.line}  ${p.found}  → ${p.msg} [${p.id}]`);
  console.error(`\n${problems.length} problema(s) de consumo de tokens en ${files.length} archivo(s).`);
  process.exit(1);
}
const rel = (s) => path.relative(ROOT, s).split(path.sep).join('/') || '.';
console.log(`✔ Consumo de tokens: solo semánticos en ${files.length} archivo(s) de ${SURFACES.length ? SURFACES.map(rel).join(', ') : '(sin superficies todavía)'}`);

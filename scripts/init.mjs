// Alta de un cliente: personaliza el boilerplate en un paso y deja todo verificado.
//   npm run init                          → pregunta lo que falte (modo interactivo)
//   npm run init -- --name "Acme DS" --scope @acme --prefix acme --brand "#0F766E" \
//                   --owner acme-inc --repo design-system --figma-url "https://www.figma.com/design/…" --yes
// Qué cambia:
//   ds.config.json (nombre, scope, prefijo, marca, GitHub, Figma) · paleta brand en specs/tokens/primitives/color.json
//   (12 pasos OKLCH con tu color exacto en 500) · scope npm en paquetes, adaptadores y apps · nombre del paquete raíz.
// Después reconstruye tokens, valida contraste en todos los temas, regenera el código y el playground.
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { spawnSync } from 'node:child_process';
import { run } from './lib/run.mjs';
import { fileURLToPath } from 'node:url';
import { palette, contrast, STEPS } from './lib/color.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONFIG_FILE = path.join(ROOT, 'ds.config.json');
const config = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
const argv = process.argv.slice(2);
const opt = (k) => (argv.includes(`--${k}`) ? argv[argv.indexOf(`--${k}`) + 1] : undefined);
const YES = argv.includes('--yes') || !process.stdin.isTTY;
const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const rl = YES ? null : readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = async (k, question, def, valid = () => true) => {
  let v = opt(k);
  while (v === undefined || !valid(v)) {
    if (v !== undefined) console.log(`  ✖ --${k}: valor no válido: ${v}`);
    // En modo no interactivo un valor inválido aborta (nunca se sustituye en silencio por el default).
    if (YES) {
      if (v !== undefined || !valid(def)) {
        console.error(`✖ --${k} inválido${v === undefined ? ` (el valor por defecto "${def}" tampoco es válido)` : ''}. No se modificó nada.`);
        process.exit(1);
      }
      v = def;
      break;
    }
    const a = (await rl.question(`${question}${def ? ` (${def})` : ''}: `)).trim();
    v = a || def;
  }
  return v;
};

console.log(`\nAlta de un design system nuevo (los valores entre paréntesis son el valor por defecto)\n`);
const name = await ask('name', 'Nombre del sistema', config.name, (v) => v.length >= 2);
const owner = await ask('owner', 'Dueño en GitHub (usuario u organización)', config.github?.owner ?? '', (v) => v === '' || /^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/.test(v));
const repo = await ask('repo', 'Nombre del repositorio', config.github?.repo || slug(name), (v) => /^[A-Za-z0-9._-]+$/.test(v));
const scope = await ask('scope', 'Scope npm de los paquetes (en GitHub Packages = @dueño)', owner ? `@${owner.toLowerCase()}` : config.scope, (v) => /^@[a-z0-9][a-z0-9-]*$/.test(v));
const prefix = await ask('prefix', 'Prefijo de clases CSS (acme → .acme-button)', config.prefix, (v) => /^[a-z][a-z0-9]{0,9}$/.test(v));
const brand = await ask('brand', 'Color de marca (hex)', config.brand?.primary ?? '#2952CC', (v) => /^#[0-9a-fA-F]{6}$/.test(v));
const figmaUrl = await ask('figma-url', 'URL del archivo de Figma (puede quedar vacía)', config.figma?.fileUrl ?? '', (v) => v === '' || /^https:\/\/(www\.)?figma\.com\/(design|file)\//.test(v));
const font = await ask('font', 'Fuente instalada en Figma para textos', config.figma?.font ?? 'Inter', (v) => v.length > 0);
rl?.close();

// ---------- ds.config.json ----------
const oldScope = config.scope;
const originals = new Map([CONFIG_FILE, path.join(ROOT, 'specs/tokens/primitives/color.json')].map((f) => [f, fs.readFileSync(f, 'utf8')]));
Object.assign(config, { name, scope, prefix, brand: { ...config.brand, primary: brand.toUpperCase() } });
config.figma = { ...config.figma, fileUrl: figmaUrl, font };
config.github = { ...config.github, owner, repo };
fs.writeFileSync(CONFIG_FILE, `${JSON.stringify(config, null, 2)}\n`);
console.log(`\n✔ ds.config.json`);

// ---------- paleta de marca ----------
const colorFile = path.join(ROOT, 'specs/tokens/primitives/color.json');
const colors = JSON.parse(fs.readFileSync(colorFile, 'utf8'));
const pal = palette(brand);
for (const s of STEPS) if (colors.brand[s]) colors.brand[s].$value = pal[s];
fs.writeFileSync(colorFile, `${JSON.stringify(colors, null, 2)}\n`);
const onBrand = contrast('#FFFFFF', pal['500']);
console.log(`✔ paleta brand desde ${brand}: ${STEPS.map((s) => `${s} ${pal[s]}`).join(' · ')}`);
if (onBrand < 4.5) console.log(`  ⚠ texto blanco sobre brand.500 = ${onBrand.toFixed(2)}:1 (< 4.5). El gate de contraste lo marcará: usa un tono más oscuro o cambia color.text.on-brand / color.bg.fill-primary en specs/tokens/semantic.`);

// ---------- gate antes de seguir: si la marca nueva no es accesible, se deja todo como estaba ----------
if (fs.existsSync(path.join(ROOT, 'node_modules/style-dictionary'))) {
  const bad = ['packages/tokens/build.mjs', 'scripts/validate-specs.mjs'].map((s) => spawnSync(process.execPath, [s], { cwd: ROOT, encoding: 'utf8' })).find((r) => r.status !== 0);
  if (bad) {
    for (const [f, content] of originals) fs.writeFileSync(f, content);
    spawnSync(process.execPath, ['packages/tokens/build.mjs'], { cwd: ROOT });
    console.log(`${bad.stdout}${bad.stderr}`.trim().split('\n').slice(-12).map((l) => `   ${l}`).join('\n'));
    console.error('\n✖ La configuración nueva no pasa los gates (normalmente contraste de la marca). Se restauró todo: no se modificó nada.');
    process.exit(1);
  }
  console.log('✔ tokens y contraste WCAG con la marca nueva');
}

// ---------- scope npm ----------
if (oldScope !== scope) {
  // Solo código y manifiestos: la documentación (.md) habla del scope por defecto @ds y no se reescribe.
  const TEXT = /\.(json|mjs|js|ts|tsx|vue|astro|css)$/;
  const SKIP = new Set(['node_modules', 'dist', '.git', '.angular', '.expo', 'specs']);
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (SKIP.has(e.name) ? [] : e.isDirectory() ? walk(path.join(d, e.name)) : TEXT.test(e.name) ? [path.join(d, e.name)] : []));
  let n = 0;
  for (const f of walk(ROOT)) {
    if (f === CONFIG_FILE || f.endsWith('package-lock.json')) continue;
    const s = fs.readFileSync(f, 'utf8');
    const out = s.split(`${oldScope}/`).join(`${scope}/`);
    if (out !== s) { fs.writeFileSync(f, out); n++; }
  }
  console.log(`✔ scope ${oldScope}/ → ${scope}/ en ${n} archivos`);
  fs.rmSync(path.join(ROOT, 'package-lock.json'), { force: true });
}
const rootPkgFile = path.join(ROOT, 'package.json');
const rootPkg = JSON.parse(fs.readFileSync(rootPkgFile, 'utf8'));
rootPkg.name = slug(repo);
rootPkg.description = `${name}: design system spec-driven (contratos en /specs, Figma y código como superficies).`;
if (owner) rootPkg.repository = { type: 'git', url: `git+https://github.com/${owner}/${repo}.git` };
fs.writeFileSync(rootPkgFile, `${JSON.stringify(rootPkg, null, 2)}\n`);
for (const p of ['tokens', 'core', 'css', 'native']) {
  const f = path.join(ROOT, 'packages', p, 'package.json');
  const pkg = JSON.parse(fs.readFileSync(f, 'utf8'));
  if (owner) pkg.repository = { type: 'git', url: `git+https://github.com/${owner}/${repo}.git`, directory: `packages/${p}` };
  if (owner) pkg.publishConfig = { registry: 'https://npm.pkg.github.com' };
  fs.writeFileSync(f, `${JSON.stringify(pkg, null, 2)}\n`);
}
console.log('✔ package.json (raíz y paquetes)');

// ---------- reconstrucción y verificación ----------
const step = (label, args) => {
  const r = spawnSync(process.execPath, args, { cwd: ROOT, encoding: 'utf8' });
  const ok = r.status === 0;
  console.log(`${ok ? '✔' : '✖'} ${label}`);
  if (!ok) console.log(`${r.stdout}${r.stderr}`.trim().split('\n').slice(-12).map((l) => `   ${l}`).join('\n'));
  return ok;
};
if (!fs.existsSync(path.join(ROOT, 'node_modules/style-dictionary'))) {
  console.log('\nℹ Falta npm install. Ejecútalo y luego: npm run check && npm run build');
  process.exit(0);
}
if (oldScope !== scope) {
  const r = run('npm', ['install', '--no-audit', '--no-fund'], { cwd: ROOT });
  console.log(`${r.ok ? '✔' : '✖'} npm install (enlaza los paquetes con el scope nuevo)`);
  if (!r.ok) {
    console.log(r.out.split('\n').slice(-12).join('\n'));
    process.exit(1);
  }
}
const ok = [
  step('tokens (regla de capas)', ['packages/tokens/build.mjs']),
  step('contratos y contraste WCAG en todos los temas', ['scripts/validate-specs.mjs']),
  step('código generado (core, css, native)', ['scripts/generate.mjs']),
  step('playground', ['apps/playground/build.mjs']),
  // Las pruebas corren con el nombre, prefijo y scope nuevos: lo que vería el primer CI del cliente.
  step('pruebas (npm test)', ['--test', ...fs.readdirSync(path.join(ROOT, 'tests')).filter((f) => f.endsWith('.test.mjs')).map((f) => `tests/${f}`)]),
].every(Boolean);

console.log(`
${ok ? '✔ Listo.' : '✖ Revisa los errores de arriba (normalmente contraste de la marca nueva).'} Siguientes pasos:
  1. npm run dev                      → playground en http://localhost:4321
  2. git init && git add -A && git commit -m "chore: alta del design system"
  3. gh repo create ${owner || '<dueño>'}/${repo} --private --source . --push
  4. npm run github:setup             → etiquetas, protección de main y Pages (pide confirmación)
  5. Figma: abre el archivo${figmaUrl ? ` (${figmaUrl})` : ''}, ejecuta el plugin Desktop Bridge y pide a Claude: /ds-figma-bootstrap
  Guía completa: README.md y docs/`);
process.exit(ok ? 0 : 1);

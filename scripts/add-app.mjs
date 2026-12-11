// Crea una app conectada al design system con el generador oficial de cada framework, o conecta un proyecto existente.
//   npm run add:app -- --framework react|next|astro|vue|angular|react-native|vanilla --name web
//   npm run add:app -- --framework react --target ../otro-repo      (copia el adaptador a un proyecto existente)
// Opciones: --no-install (no ejecuta npm install), --dry-run (solo muestra los pasos), --latest (generadores sin fijar)
// Qué hace en modo monorepo (apps/<name>):
//   1. Ejecuta el generador oficial (create-vite, Angular CLI, create-expo-app) sin instalar dependencias.
//   2. Copia el adaptador (adapters/<framework>/src) dentro de la app y una pantalla de ejemplo.
//   3. Quita los estilos de la plantilla (traen hex y px: no pasarían el lint de consumo) y conecta los CSS del sistema.
//   4. Declara las dependencias de los paquetes del sistema (workspaces) y el bloque "ds" (framework y carpeta a publicar).
//   5. npm install en la raíz para enlazar los workspaces.
import fs from 'node:fs';
import path from 'node:path';
import { run as exec } from './lib/run.mjs';
import { ROOT, SCOPE } from './lib/specs.mjs';

const argv = process.argv.slice(2);
const opt = (k) => (argv.includes(`--${k}`) ? argv[argv.indexOf(`--${k}`) + 1] : undefined);
const flag = (k) => argv.includes(`--${k}`);
const framework = opt('framework');
const name = opt('name') ?? (framework === 'react-native' ? 'mobile' : 'web');
const target = opt('target');
// El nombre se usa como carpeta y como nombre de paquete: solo minúsculas, números y guiones (sin rutas ni comandos).
if (!target && !/^[a-z0-9][a-z0-9-]{0,40}$/.test(name)) {
  console.error(`✖ --name "${name}" no es válido: usa minúsculas, números y guiones (p. ej. web, mobile, admin-panel).`);
  process.exit(1);
}
const DRY = flag('dry-run');
// Versiones fijadas de los generadores: CI reproducible (una major nueva no rompe PRs ajenos). Se actualizan a propósito
// (Dependabot no las ve: revísalas al actualizar dependencias). --latest usa la última de cada uno.
const LATEST = flag('latest');
const GEN = LATEST ? { vite: 'latest', next: 'latest', astro: 'latest', expo: 'latest' } : { vite: '9.3.1', next: '16.5.1', astro: '5.3.1', expo: '5.0.0' };
const VERSION = JSON.parse(fs.readFileSync(path.join(ROOT, 'packages/core/package.json'), 'utf8')).version;
const dep = (pkg) => [`${SCOPE}/${pkg}`, `^${VERSION}`];
// Angular 22+ exige Node ^22.22.3 || ^24.15 || >=26. Con un Node anterior se usa Angular 21 (avisa). --cli-version fuerza otra.
const [maj, min, pat] = process.versions.node.split('.').map(Number);
const nodeOkForLatestAngular = maj >= 26 || (maj === 24 && min >= 15) || maj === 25 || (maj === 22 && (min > 22 || (min === 22 && pat >= 3)));
const ANGULAR = opt('cli-version') ?? (LATEST ? 'latest' : nodeOkForLatestAngular ? '22.2.3' : '21');
// Astro 7+ exige Node >=22.23.4; con un Node anterior se fija Astro 6 (>=22.12) en el package.json de la app.
const nodeOkForAstro7 = maj >= 23 || (maj === 22 && (min > 23 || (min === 23 && pat >= 4)));
if (framework === 'astro' && !nodeOkForAstro7) console.log(`⚠ Node ${process.versions.node}: se fija Astro 6. Para Astro 7 actualiza a Node 24 (ver .nvmrc).`);
if (framework === 'angular' && ANGULAR === '21' && !opt('cli-version')) console.log(`⚠ Node ${process.versions.node}: se usa Angular CLI 21. Para la última versión actualiza a Node 24.15+ (ver .nvmrc).`);

const FW = {
  react: {
    create: ['npm', ['create', `vite@${GEN.vite}`, name, '--', '--template', 'react-ts', '--no-interactive']],
    ds: 'src/ds', web: true, vite: true, entry: 'src/main.tsx',
    copy: [['react/example/App.tsx', 'src/App.tsx'], ['_shared/app.css', 'src/app.css']],
    remove: ['src/App.css', 'src/index.css', 'src/assets'],
    dropImports: /^import '\.\/index\.css';?\r?\n/m,
    deployDir: 'dist', dev: 'npm run dev', build: 'npm run build',
  },
  vue: {
    create: ['npm', ['create', `vite@${GEN.vite}`, name, '--', '--template', 'vue-ts', '--no-interactive']],
    ds: 'src/ds', web: true, vite: true, entry: 'src/main.ts',
    copy: [['vue/example/App.vue', 'src/App.vue'], ['_shared/app.css', 'src/app.css']],
    remove: ['src/style.css', 'src/components', 'src/assets'],
    dropImports: /^import '\.\/style\.css';?\r?\n/m,
    deployDir: 'dist', dev: 'npm run dev', build: 'npm run build',
  },
  next: {
    // Next.js usa el adaptador de React (Input lleva 'use client'); App Router con src/ y alias @/*.
    create: ['npx', ['-y', `create-next-app@${GEN.next}`, name, '--ts', '--app', '--src-dir', '--empty', '--no-tailwind', '--no-eslint', '--no-react-compiler', '--import-alias', '@/*', '--use-npm', '--skip-install', '--disable-git', '--yes']],
    adapter: 'react', ds: 'src/ds', web: true,
    copy: [['next/example/layout.tsx', 'src/app/layout.tsx'], ['next/example/page.tsx', 'src/app/page.tsx'], ['next/example/contact-form.tsx', 'src/app/contact-form.tsx'], ['next/example/next.config.ts', 'next.config.ts'], ['_shared/app.css', 'src/app/app.css']],
    remove: ['src/app/globals.css', 'src/app/page.module.css', 'next.config.ts', 'next.config.mjs', 'next.config.js'],
    deployDir: 'out', dev: 'npm run dev', build: 'npm run build',
  },
  astro: {
    // Componentes .astro de servidor (cero JS en el cliente); plantilla minimal sin instalar ni git.
    create: ['npm', ['create', `astro@${GEN.astro}`, name, '--', '--template', 'minimal', '--no', '--skip-houston', '--no-git']],
    ds: 'src/ds', web: true,
    copy: [['astro/example/index.astro', 'src/pages/index.astro'], ['astro/example/astro.config.mjs', 'astro.config.mjs'], ['_shared/app.css', 'src/app.css']],
    remove: ['astro.config.mjs', 'astro.config.ts'],
    deployDir: 'dist', dev: 'npm run dev', build: 'npm run build',
  },
  vanilla: {
    create: ['npm', ['create', `vite@${GEN.vite}`, name, '--', '--template', 'vanilla', '--no-interactive']],
    ds: 'src/ds', web: true, vite: true,
    copy: [['vanilla/example/main.js', 'src/main.js'], ['_shared/app.css', 'src/app.css']],
    remove: ['src/counter.js', 'src/style.css', 'src/javascript.svg', 'src/assets'],
    deployDir: 'dist', dev: 'npm run dev', build: 'npm run build',
  },
  angular: {
    create: ['npx', ['-y', `@angular/cli@${ANGULAR}`, 'new', name, '--defaults', '--skip-git', '--skip-install', '--style=css', '--ssr=false', '--routing=false']],
    ds: 'src/app/ds', web: true,
    copy: [['angular/example/ds-demo.ts', 'src/app/ds-demo.ts'], ['_shared/app.css', 'src/app.css']],
    remove: ['src/app/app.spec.ts', 'src/app/app.component.spec.ts'], // prueban la plantilla que se reemplaza
    deployDir: `dist/${name}/browser`, dev: 'npm start', build: 'npm run build',
  },
  'react-native': {
    create: ['npx', ['-y', `create-expo-app@${GEN.expo}`, name, '--template', 'blank-typescript', '--no-install']],
    ds: 'src/ds', web: false,
    copy: [['react-native/example/App.tsx', 'App.tsx']],
    remove: [],
    deployDir: null, dev: 'npx expo start', build: 'npx expo export',
  },
};

if (!FW[framework]) {
  console.error(`Uso: npm run add:app -- --framework <${Object.keys(FW).join('|')}> [--name web] [--target ruta] [--no-install] [--dry-run]`);
  process.exit(1);
}
const fw = FW[framework];
const step = (msg) => console.log(`→ ${msg}`);
const run = (cmd, args, cwd) => {
  step(`${cmd} ${args.join(' ')}  (en ${path.relative(ROOT, cwd) || '.'})`);
  if (DRY) return;
  const r = exec(cmd, args, { cwd, stdio: 'inherit' });
  if (!r.ok) throw new Error(`Falló: ${cmd} ${args.join(' ')}`);
};
const copyDir = (from, to) => {
  step(`copiar ${path.relative(ROOT, from)} → ${to}`);
  if (!DRY) fs.cpSync(from, to, { recursive: true });
};
const edit = (file, fn, label) => {
  if (!fs.existsSync(file)) return console.log(`  ⚠ no existe ${path.basename(file)}: ${label} (hazlo a mano, ver docs/frameworks/${framework}.md)`);
  step(label);
  if (!DRY) fs.writeFileSync(file, fn(fs.readFileSync(file, 'utf8')));
};

// ---------- proyecto existente ----------
if (target) {
  const dest = path.resolve(target);
  if (!fs.existsSync(dest)) throw new Error(`No existe ${dest}`);
  copyDir(path.join(ROOT, 'adapters', fw.adapter ?? framework, 'src'), path.join(dest, fw.ds));
  const pkgs = framework === 'react-native' ? ['core', 'native', 'tokens'] : ['core', 'css', 'tokens'];
  console.log(`\n✔ Adaptador ${framework} copiado en ${path.join(dest, fw.ds)}
Siguientes pasos en ${dest}:
  1. Registro de los paquetes (GitHub Packages): crea .npmrc con
       ${SCOPE}:registry=https://npm.pkg.github.com
     y autentícate con "npm login --scope=${SCOPE} --auth-type=legacy --registry=https://npm.pkg.github.com" (token con read:packages).
  2. npm install ${pkgs.map((p) => `${SCOPE}/${p}`).join(' ')}
  3. ${fw.web ? `Importa una vez los estilos: import '${SCOPE}/css/ds.css'  (o en Angular: styles.css → @import '${SCOPE}/css/ds.css';)` : `Envuelve la app en <DsThemeProvider> (ver docs/frameworks/react-native.md)`}
  4. Los imports del adaptador usan ${SCOPE}: si tus paquetes se publicaron con otro scope, ajústalos en ${fw.ds}.
Guía completa: docs/frameworks/${framework}.md`);
  process.exit(0);
}

// ---------- app nueva en el monorepo ----------
const APPS = path.join(ROOT, 'apps');
const APP = path.join(APPS, name);
if (fs.existsSync(APP)) throw new Error(`Ya existe apps/${name}. Elige otro --name.`);
fs.mkdirSync(APPS, { recursive: true });
run(...fw.create, APPS);
if (!DRY && !fs.existsSync(path.join(APP, 'package.json'))) throw new Error(`El generador no creó apps/${name}/package.json`);

// Primero se quita lo de la plantilla: en Windows src/App.css y src/app.css son el mismo archivo.
for (const r of fw.remove) {
  if (fs.existsSync(path.join(APP, r))) {
    step(`quitar ${r} de la plantilla`);
    if (!DRY) fs.rmSync(path.join(APP, r), { recursive: true, force: true });
  }
}

copyDir(path.join(ROOT, 'adapters', fw.adapter ?? framework, 'src'), path.join(APP, fw.ds));
for (const [from, to] of fw.copy) {
  step(`copiar adapters/${from} → apps/${name}/${to}`);
  if (!DRY) fs.copyFileSync(path.join(ROOT, 'adapters', from), path.join(APP, to));
}
// Estilos del sistema
if (fw.entry) edit(path.join(APP, fw.entry), (s) => `import '${SCOPE}/css/ds.css';\n${fw.dropImports ? s.replace(fw.dropImports, '') : s}`, `conectar ${SCOPE}/css/ds.css en ${fw.entry}`);
if (fw.vite) {
  const cfg = ['vite.config.ts', 'vite.config.js', 'vite.config.mts'].map((f) => path.join(APP, f)).find((f) => fs.existsSync(f));
  if (cfg) edit(cfg, (s) => (s.includes('base:') ? s : s.replace('defineConfig({', "defineConfig({\n  base: process.env.BASE_PATH ?? '/',")), 'base configurable para GitHub Pages (BASE_PATH)');
  else {
    step('crear vite.config.js con base configurable (BASE_PATH)');
    if (!DRY) fs.writeFileSync(path.join(APP, 'vite.config.js'), "import { defineConfig } from 'vite';\n\n// BASE_PATH lo fija el workflow de GitHub Pages (/<repo>/).\nexport default defineConfig({\n  base: process.env.BASE_PATH ?? '/',\n});\n");
  }
  edit(path.join(APP, 'index.html'), (s) => s.replace(/<html lang="[^"]*">/, '<html lang="es">'), 'index.html en español');
}
if (framework === 'angular') {
  edit(path.join(APP, 'src/styles.css'), () => `/* Estilos globales: design system + maquetación de la app (solo tokens semánticos). */\n@import '${SCOPE}/css/ds.css';\n@import './app.css';\n`, 'conectar ds.css en src/styles.css');
  const ts = ['src/app/app.ts', 'src/app/app.component.ts'].map((f) => path.join(APP, f)).find((f) => fs.existsSync(f));
  const html = ['src/app/app.html', 'src/app/app.component.html'].map((f) => path.join(APP, f)).find((f) => fs.existsSync(f));
  if (html) edit(html, () => '<app-ds-demo />\n', 'plantilla raíz → <app-ds-demo />');
  if (ts)
    edit(
      ts,
      (s) => {
        let out = `import { DsDemo } from './ds-demo';\n${s}`;
        out = /imports:\s*\[/.test(out) ? out.replace(/imports:\s*\[/, 'imports: [DsDemo, ') : out.replace(/selector:\s*'[^']+',/, (m) => `${m}\n  imports: [DsDemo],`);
        return out;
      },
      'importar DsDemo en el componente raíz',
    );
  for (const f of ['src/app/app.css', 'src/app/app.component.css']) if (fs.existsSync(path.join(APP, f)) && !DRY) fs.writeFileSync(path.join(APP, f), '');
}

// package.json de la app
edit(
  path.join(APP, 'package.json'),
  (s) => {
    const pkg = JSON.parse(s);
    pkg.name = name;
    pkg.private = true;
    const pkgs = framework === 'react-native' ? ['core', 'native', 'tokens'] : ['core', 'css', 'tokens'];
    pkg.dependencies = { ...Object.fromEntries(pkgs.map(dep)), ...pkg.dependencies };
    if (framework === 'astro' && !nodeOkForAstro7) pkg.dependencies = { ...pkg.dependencies, astro: '^6.4.8' };
    if (framework === 'angular') pkg.scripts = { ...pkg.scripts, 'build:pages': 'ng build --base-href ${BASE_PATH:-/}' };
    pkg.ds = { framework, deployDir: fw.deployDir };
    return `${JSON.stringify(pkg, null, 2)}\n`;
  },
  'declarar dependencias del sistema y bloque "ds" en package.json',
);

if (!flag('no-install')) run('npm', ['install', '--no-audit', '--no-fund'], ROOT);

console.log(`
✔ apps/${name} (${framework}) conectada al design system.
  Desarrollo:  cd apps/${name} && ${fw.dev}
  Build:       npm run build -w apps/${name}
  Lint tokens: npm run lint:consumption
${fw.deployDir ? `  Publicar en GitHub Pages: pon "pagesApp": "${name}" en ds.config.json → github (workflow pages.yml).` : '  Publicar: EAS Build / Expo (ver docs/frameworks/react-native.md).'}
  Guía: docs/frameworks/${framework}.md`);

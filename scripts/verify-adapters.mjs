// Verifica los adaptadores de verdad: en una copia temporal del repo crea una app por framework con `add:app`
// (generador oficial + adaptador + pantalla de ejemplo), la compila con su propio chequeo de tipos y, en las salidas
// estáticas (Astro, Next.js), pasa axe al HTML. Lo usa el job "adapters" de ci.yml; necesita red (npm).
//   npm run verify:adapters                 → todos
//   npm run verify:adapters -- react vue    → solo esos
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { run as exec } from './lib/run.mjs';
import { ROOT } from './lib/specs.mjs';

const ALL = ['vanilla', 'react', 'next', 'astro', 'vue', 'angular', 'react-native'];
const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const targets = only.length ? only : ALL;
for (const t of targets) if (!ALL.includes(t)) throw new Error(`Framework desconocido: ${t} (${ALL.join(', ')})`);

const run = (cmd, args, cwd, env) => exec(cmd, args, { cwd, env });

const work = fs.mkdtempSync(path.join(os.tmpdir(), 'ds-adapters-'));
const SKIP = new Set(['node_modules', 'dist', 'out', '.git', '.angular', '.astro', '.next', '.expo']);
fs.cpSync(ROOT, work, { recursive: true, filter: (src) => !SKIP.has(path.basename(src)) && !(path.dirname(src) === path.join(ROOT, 'apps') && path.basename(src) !== 'playground') });
console.log(`→ copia de trabajo: ${work}`);

const results = [];
const step = (fw, label, r) => {
  results.push({ fw, label, ok: r.ok });
  console.log(`  ${r.ok ? '✔' : '✖'} ${fw} · ${label}`);
  if (!r.ok) console.log(r.out.split('\n').slice(-25).map((l) => `      ${l}`).join('\n'));
  return r.ok;
};

if (!step('repo', 'npm install', run('npm', ['install', '--no-audit', '--no-fund'], work))) process.exit(1);
for (const fw of targets) if (!step(fw, 'add:app', run('node', ['scripts/add-app.mjs', '--framework', fw, '--name', `ci-${fw}`, '--no-install'], work))) results.at(-1).fatal = true;
step('repo', 'npm install (apps)', run('npm', ['install', '--no-audit', '--no-fund'], work));

const require = createRequire(path.join(work, 'package.json'));
async function axeFile(fw, file) {
  if (!fs.existsSync(file)) return step(fw, `axe (${path.basename(file)} no existe)`, { ok: false, out: file });
  const { JSDOM } = require('jsdom');
  const dom = new JSDOM(fs.readFileSync(file, 'utf8'), { runScripts: 'outside-only' });
  dom.window.eval(fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8'));
  const r = await dom.window.axe.run(dom.window.document, { rules: { 'color-contrast': { enabled: false } } });
  const v = Array.from(r.violations, (x) => `${x.id}: ${x.help}`);
  return step(fw, 'axe sobre el HTML generado', { ok: v.length === 0, out: v.join('\n') });
}

for (const fw of targets) {
  const app = path.join(work, 'apps', `ci-${fw}`);
  if (!fs.existsSync(path.join(app, 'package.json'))) continue;
  if (fw === 'react-native') {
    step(fw, 'tsc --noEmit', run('npx', ['tsc', '--noEmit', '-p', '.'], app));
    step(fw, 'bundle de Metro (expo export)', run('npx', ['expo', 'export', '--platform', 'android', '--output-dir', 'dist'], app));
    continue;
  }
  if (fw === 'astro') {
    run('npm', ['install', '-D', '-w', `apps/ci-${fw}`, '@astrojs/check', 'typescript', '--no-audit', '--no-fund'], work);
    step(fw, 'astro check', run('npx', ['astro', 'check'], app));
  }
  // Next.js exporta HTML estático cuando hay BASE_PATH (vacío = raíz); el resto usa su build normal (con tipos).
  step(fw, 'build', run('npm', ['run', 'build', '-w', `apps/ci-${fw}`], work, fw === 'next' ? { BASE_PATH: '' } : {}));
  if (fw === 'astro') await axeFile(fw, path.join(app, 'dist/index.html'));
  if (fw === 'next') await axeFile(fw, path.join(app, 'out/index.html'));
}
step('repo', 'lint de consumo sobre las apps generadas', run('node', ['scripts/lint-consumption.mjs'], work));

const failed = results.filter((r) => !r.ok);
console.log(`\n${failed.length ? `✖ ${failed.length} paso(s) fallaron` : `✔ ${targets.length} adaptador(es) verificados`} · copia en ${work}`);
if (!failed.length && !process.argv.includes('--keep')) fs.rmSync(work, { recursive: true, force: true });
process.exit(failed.length ? 1 : 0);

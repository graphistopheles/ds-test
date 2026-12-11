// Configura el repositorio de GitHub para el flujo del design system (requiere gh autenticado y permisos de admin):
//   1. Etiquetas que usan los agentes y las plantillas (needs-decision, figma, tokens, component, a11y, breaking…)
//   2. GitHub Pages con origen "GitHub Actions" (workflow pages.yml)
//   3. Protección de main: PR obligatorio + checks "verify", "adapters-ok" (CI) y "coherence"
//   npm run github:setup [-- --yes] [--repo dueño/repo] [--reviews 1] [--code-owners]
// Cada paso pide confirmación (salvo --yes). Es una acción sobre GitHub: revisa antes de aceptar.
import readline from 'node:readline/promises';
import { run } from './lib/run.mjs';
import { ROOT, CONFIG } from './lib/specs.mjs';

const argv = process.argv.slice(2);
const YES = argv.includes('--yes');
const CODE_OWNERS = argv.includes('--code-owners');
const REVIEWS = Number(argv.includes('--reviews') ? argv[argv.indexOf('--reviews') + 1] : 0);
const gh = (args, input) => {
  const r = run('gh', args, { cwd: ROOT, input });
  return { ok: r.ok, out: r.out };
};
if (!gh(['auth', 'status']).ok) {
  console.error('✖ gh no está autenticado. Ejecuta: gh auth login');
  process.exit(1);
}
const repo = argv.includes('--repo') ? argv[argv.indexOf('--repo') + 1] : CONFIG.github?.owner && CONFIG.github?.repo ? `${CONFIG.github.owner}/${CONFIG.github.repo}` : gh(['repo', 'view', '--json', 'nameWithOwner', '-q', '.nameWithOwner']).out;
if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) {
  console.error('✖ No sé qué repositorio configurar. Usa --repo dueño/repo o completa ds.config.json → github.');
  process.exit(1);
}
const rl = YES ? null : readline.createInterface({ input: process.stdin, output: process.stdout });
const confirm = async (q) => YES || /^s|^y/i.test((await rl.question(`${q} [s/N] `)).trim());
console.log(`Repositorio: ${repo}\n`);

const LABELS = [
  ['needs-decision', 'B60205', 'Conflicto entre superficies: decide una persona (ADR-0004)'],
  ['figma', 'A259FF', 'Cambio originado en Figma'],
  ['tokens', '0E8A16', 'Cambia specs/tokens'],
  ['component', '1D76DB', 'Cambia un contrato de componente'],
  ['a11y', '5319E7', 'Accesibilidad'],
  ['breaking', 'D93F0B', 'Cambio MAJOR según npm run diff'],
  ['guardian', 'FBCA04', 'Abierto por el agente ds-guardian'],
  ['adapter', 'C5DEF5', 'Adaptador o app de un framework'],
];
if (await confirm(`1. ¿Crear/actualizar ${LABELS.length} etiquetas?`)) {
  for (const [name, color, description] of LABELS) {
    const r = gh(['label', 'create', name, '--color', color, '--description', description, '--force', '--repo', repo]);
    console.log(`  ${r.ok ? '✔' : '✖'} ${name}${r.ok ? '' : ` · ${r.out}`}`);
  }
}

if (await confirm('2. ¿Activar GitHub Pages con origen "GitHub Actions"?')) {
  let r = gh(['api', '-X', 'POST', `repos/${repo}/pages`, '-f', 'build_type=workflow']);
  if (!r.ok && /already|409/.test(r.out)) r = gh(['api', '-X', 'PUT', `repos/${repo}/pages`, '-f', 'build_type=workflow']);
  console.log(`  ${r.ok ? '✔ Pages listo: se publica en cada push a main (workflow pages.yml)' : `✖ ${r.out}\n    Hazlo a mano: Settings → Pages → Source: GitHub Actions`}`);
}

if (await confirm('3. ¿Proteger main (PR obligatorio + checks verify, adapters-ok y coherence)?')) {
  const body = JSON.stringify({
    required_status_checks: { strict: true, contexts: ['verify', 'coherence', 'adapters-ok'] },
    enforce_admins: false,
    // 0 aprobaciones por defecto: un equipo de una persona no puede aprobar su propio PR. Sube con --reviews 1 y --code-owners.
    required_pull_request_reviews: { required_approving_review_count: REVIEWS, require_code_owner_reviews: CODE_OWNERS },
    restrictions: null,
    allow_force_pushes: false,
    allow_deletions: false,
  });
  const r = gh(['api', '-X', 'PUT', `repos/${repo}/branches/main/protection`, '--input', '-'], body);
  console.log(`  ${r.ok ? '✔ main protegida' : `✖ ${r.out.split('\n')[0]}\n    (En repos privados de cuentas gratuitas la protección no está disponible; hazlo público o usa un plan Team.)`}`);
}
rl?.close();
console.log(`\nSiguiente: edita .github/CODEOWNERS con los responsables reales de diseño y desarrollo.`);

// Diagnóstico del entorno: ¿está todo listo para trabajar del lado diseño y del lado desarrollo?
//   npm run doctor
// No modifica nada ni imprime secretos: solo comprueba que existen.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { run } from './lib/run.mjs';
import { ROOT, CONFIG } from './lib/specs.mjs';

const rows = [];
const add = (area, check, status, detail, fix = '') => rows.push({ area, check, status, detail, fix });
const sh = (cmd, args) => {
  const r = run(cmd, args, { cwd: ROOT });
  return { ok: r.ok, out: r.out };
};

// ---------- base ----------
const [maj, min] = process.versions.node.split('.').map(Number);
add('Base', 'Node.js', maj >= 22 ? (maj >= 24 ? 'ok' : 'warn') : 'fail', `v${process.versions.node}`, maj >= 24 ? '' : 'Usa Node 24 LTS (.nvmrc). Angular 22+ exige 22.22.3+ o 24.15+');
add('Base', 'Dependencias instaladas', fs.existsSync(path.join(ROOT, 'node_modules/style-dictionary')) ? 'ok' : 'fail', fs.existsSync(path.join(ROOT, 'node_modules')) ? 'node_modules' : 'falta', 'npm install');
const git = sh('git', ['--version']);
add('Base', 'git', git.ok ? 'ok' : 'fail', git.ok ? git.out : 'no instalado', 'https://git-scm.com');
const inRepo = sh('git', ['rev-parse', '--is-inside-work-tree']).ok;
add('GitHub', 'Repositorio git', inRepo ? 'ok' : 'warn', inRepo ? sh('git', ['branch', '--show-current']).out || '(sin rama)' : 'no inicializado', 'git init && git add -A && git commit -m "chore: alta"');
const remote = inRepo ? sh('git', ['remote', 'get-url', 'origin']) : { ok: false };
add('GitHub', 'Remoto origin', remote.ok ? 'ok' : 'warn', remote.ok ? remote.out.replace(/\/\/[^@/]+@/, '//') : 'sin remoto', `gh repo create ${CONFIG.github?.owner || '<dueño>'}/${CONFIG.github?.repo || '<repo>'} --private --source . --push`);
const gh = sh('gh', ['--version']);
add('GitHub', 'GitHub CLI (gh)', gh.ok ? 'ok' : 'warn', gh.ok ? gh.out.split('\n')[0] : 'no instalado', 'https://cli.github.com · lo usan los agentes para abrir PRs');
if (gh.ok) {
  const auth = sh('gh', ['auth', 'status']);
  add('GitHub', 'gh autenticado', auth.ok ? 'ok' : 'warn', auth.ok ? 'sí' : 'no', 'gh auth login');
}
add('GitHub', 'ds.config.json → github', CONFIG.github?.owner && CONFIG.github?.repo ? 'ok' : 'warn', `${CONFIG.github?.owner || '—'}/${CONFIG.github?.repo || '—'}`, 'npm run init');

// ---------- diseño (Figma) ----------
add('Figma', 'URL del archivo en ds.config.json', CONFIG.figma?.fileUrl ? 'ok' : 'warn', CONFIG.figma?.fileUrl ? 'definida' : 'vacía', 'npm run init -- --figma-url "https://www.figma.com/design/…"');
const claude = sh('claude', ['--version']);
add('Figma', 'Claude Code', claude.ok ? 'ok' : 'warn', claude.ok ? claude.out.split('\n')[0] : 'no instalado (o se usa la app de escritorio)', 'https://claude.com/claude-code');
const userCfg = path.join(os.homedir(), '.claude.json');
const mcpUser = fs.existsSync(userCfg) && fs.readFileSync(userCfg, 'utf8').includes('figma-console');
const mcpProject = fs.existsSync(path.join(ROOT, '.mcp.json')) && fs.readFileSync(path.join(ROOT, '.mcp.json'), 'utf8').includes('figma-console');
add('Figma', 'MCP figma-console configurado', mcpUser || mcpProject ? 'ok' : 'warn', mcpUser ? 'usuario (~/.claude.json)' : mcpProject ? 'proyecto (.mcp.json)' : 'no', 'claude mcp add figma-console -s user -e FIGMA_ACCESS_TOKEN=figd_… -e ENABLE_MCP_APPS=true -- npx -y figma-console-mcp@1.40.9');
add('Figma', 'FIGMA_ACCESS_TOKEN', process.env.FIGMA_ACCESS_TOKEN || mcpUser ? 'ok' : 'warn', process.env.FIGMA_ACCESS_TOKEN ? 'en el entorno (no se muestra)' : mcpUser ? 'registrado en el MCP de usuario (no se muestra)' : 'no encontrado', 'Figma → Settings → Security → Personal access tokens. Nunca lo pegues en un chat ni lo subas al repo');
const plugin = path.join(os.homedir(), '.figma-console-mcp/plugin/manifest.json');
add('Figma', 'Plugin Desktop Bridge (manifest)', fs.existsSync(plugin) ? 'ok' : 'warn', fs.existsSync(plugin) ? plugin : 'aún no creado', 'Arranca el MCP una vez; luego en Figma Desktop: Plugins → Development → Import plugin from manifest…');

// ---------- contrato y código ----------
for (const [label, script, fix] of [
  ['Tokens y regla de capas', 'packages/tokens/build.mjs', 'Corrige specs/tokens'],
  ['Contratos y contraste', 'scripts/validate-specs.mjs', 'Corrige specs/components o la paleta'],
  ['Código generado al día', 'scripts/generate.mjs', 'npm run generate'],
]) {
  if (!fs.existsSync(path.join(ROOT, 'node_modules/style-dictionary'))) break;
  const r = spawnSync(process.execPath, [path.join(ROOT, script), ...(script.includes('generate') ? ['--check'] : [])], { cwd: ROOT, encoding: 'utf8' });
  add('Contrato', label, r.status === 0 ? 'ok' : 'fail', `${r.stdout}${r.stderr}`.trim().split('\n').at(-1).slice(0, 90), fix);
}
const apps = fs.existsSync(path.join(ROOT, 'apps')) ? fs.readdirSync(path.join(ROOT, 'apps')).filter((a) => fs.existsSync(path.join(ROOT, 'apps', a, 'package.json'))) : [];
add('Código', 'Apps conectadas', apps.length ? 'ok' : 'warn', apps.map((a) => `${a} (${JSON.parse(fs.readFileSync(path.join(ROOT, 'apps', a, 'package.json'), 'utf8')).ds?.framework ?? '?'})`).join(', ') || 'ninguna', 'npm run add:app -- --framework react --name web');

// ---------- salida ----------
const icon = { ok: '✔', warn: '⚠', fail: '✖' };
let area = '';
for (const r of rows) {
  if (r.area !== area) console.log(`\n${(area = r.area)}`);
  console.log(`  ${icon[r.status]} ${r.check.padEnd(36)} ${r.detail}${r.status !== 'ok' && r.fix ? `\n      → ${r.fix}` : ''}`);
}
const fails = rows.filter((r) => r.status === 'fail').length;
const warns = rows.filter((r) => r.status === 'warn').length;
console.log(`\n${fails ? `✖ ${fails} bloqueante(s)` : '✔ Sin bloqueantes'}${warns ? ` · ⚠ ${warns} aviso(s)` : ''}`);
process.exit(fails ? 1 : 0);

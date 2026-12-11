// Ejecuta comandos externos (npm, npx, gh, git, claude) de forma segura en Windows y POSIX.
// En Windows npm/npx son .cmd y necesitan shell: en lugar de pasar un array con shell:true (Node concatena sin comillas
// y avisa con DEP0190), se construye la línea con cada argumento entrecomillado. En POSIX no se usa shell.
import { spawnSync } from 'node:child_process';

const WIN = process.platform === 'win32';
const quote = (a) => (/^[\w@./:=+,-]+$/.test(a) ? a : `"${String(a).replace(/"/g, '""')}"`);

/** run('npm', ['install'], { cwd, stdio, input, env }) → { ok, status, out } */
export function run(cmd, args = [], opts = {}) {
  const { cwd, stdio, input, env } = opts;
  const o = { cwd, input, encoding: 'utf8', env: env ? { ...process.env, ...env } : process.env, stdio: stdio ?? (input !== undefined ? ['pipe', 'pipe', 'pipe'] : undefined) };
  // cmd.exe expande %VAR% incluso entre comillas y no hay escape fiable: un argumento con % se rechaza.
  if (WIN && args.some((a) => String(a).includes('%'))) throw new Error(`Argumento con "%" no admitido en Windows: ${cmd} ${args.join(' ')}`);
  const r = WIN ? spawnSync([cmd, ...args].map(quote).join(' '), { ...o, shell: true }) : spawnSync(cmd, args, o);
  return { ok: r.status === 0, status: r.status, out: `${r.stdout ?? ''}${r.stderr ?? ''}`.trim() };
}

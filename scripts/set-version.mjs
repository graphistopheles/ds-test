// Fija la versión de los paquetes publicables y sus dependencias internas (la usa release.yml con el tag).
//   node scripts/set-version.mjs 1.2.0
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, SCOPE } from './lib/specs.mjs';

const version = process.argv[2];
if (!/^\d+\.\d+\.\d+(-[\w.]+)?$/.test(version ?? '')) {
  console.error('Uso: node scripts/set-version.mjs <x.y.z>');
  process.exit(1);
}
for (const p of ['tokens', 'core', 'css', 'native']) {
  const f = path.join(ROOT, 'packages', p, 'package.json');
  const pkg = JSON.parse(fs.readFileSync(f, 'utf8'));
  pkg.version = version;
  for (const d of Object.keys(pkg.dependencies ?? {})) if (d.startsWith(`${SCOPE}/`)) pkg.dependencies[d] = `^${version}`;
  fs.writeFileSync(f, `${JSON.stringify(pkg, null, 2)}\n`);
  console.log(`✔ ${pkg.name}@${version}`);
}

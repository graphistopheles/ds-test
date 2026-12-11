// Arma los scripts listos para ejecutar en Figma (figma_execute del MCP figma-console, plugin Desktop Bridge).
// Cada archivo de scripts/figma/.payload es un cuerpo de función completo: datos del repo + motor determinístico.
//   npm run figma:payload                 → todos (variables, motor, componentes, extractores)
//   npm run figma:payload -- Button Card  → solo esos componentes
// Orden de ejecución = orden de los nombres de archivo. Sin MCP, también se pueden pegar en un plugin de consola (p. ej. Scripter).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, CONFIG, loadSpecs } from './lib/specs.mjs';

const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const OUT = path.join(ROOT, 'scripts/figma/.payload');
const src = (f) => fs.readFileSync(path.join(ROOT, 'scripts/figma', f), 'utf8');
execFileSync(process.execPath, [path.join(ROOT, 'packages/tokens/build.mjs')], { stdio: 'inherit' });
const variables = JSON.parse(fs.readFileSync(path.join(ROOT, 'packages/tokens/dist/figma-variables.json'), 'utf8'));

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const files = [];
const write = (name, body, what) => {
  fs.writeFileSync(path.join(OUT, name), body);
  files.push([name, what]);
};
const page = CONFIG.figma?.componentsPage ?? 'Componentes';
const font = CONFIG.figma?.font ?? 'Inter';

write('00-variables.js', `// ${CONFIG.name}: colecciones, modos, text styles y effect styles desde specs/tokens.\nconst data = ${JSON.stringify(variables)};\n${src('push-variables.figma.js')}`, 'Variables, modos y estilos (idempotente)');
write(
  '01-install-engine.js',
  `// Guarda el motor y los extractores en el archivo (pluginData) para que un agente los reutilice sin reenviarlos.\nfigma.root.setPluginData('dsRender', ${JSON.stringify(src('render-component.figma.js'))});\nfigma.root.setPluginData('dsExtract', ${JSON.stringify(src('extract-facts.figma.js'))});\nfigma.root.setPluginData('dsExtractVars', ${JSON.stringify(src('extract-variables.figma.js'))});\nreturn { installed: ['dsRender', 'dsExtract', 'dsExtractVars'] };\n`,
  'Motor y extractores en pluginData (opcional)',
);

// Componentes: primero los que no instancian a otros (Card instancia Badge y Button).
const specs = loadSpecs().map((s) => s.spec).filter((s) => !only.length || only.includes(s.name));
const deriveTree = (spec) => {
  const kids = {};
  for (const [part, a] of Object.entries(spec.anatomy)) {
    if (part === 'root') continue;
    const el = String(a.element ?? '');
    kids[part] = part === 'icon' ? 'icon' : /input|div/.test(el) ? { value: `text:${part}` } : `text:${spec.props[part]?.description?.split('.')[0] ?? part}`;
  }
  return { root: kids };
};
const deps = (spec) => [...JSON.stringify(spec.figma?.tree ?? {}).matchAll(/instance:([A-Z]\w+)/g)].map((m) => m[1]);
const ordered = [];
const visit = (s, seen = new Set()) => {
  if (ordered.includes(s) || seen.has(s.name)) return;
  seen.add(s.name);
  for (const d of deps(s)) { const t = specs.find((x) => x.name === d); if (t) visit(t, seen); }
  ordered.push(s);
};
specs.forEach((s) => visit(s));
ordered.forEach((spec, i) => {
  const { examples, requirements, ...lean } = spec;
  const opts = { rootWidth: CONFIG.figma?.rootWidth, ...(spec.figma?.render ?? {}), font, page };
  write(
    `${String(10 + i).padStart(2, '0')}-render-${spec.name}.js`,
    `// ${spec.name} ${spec.version}: component set desde specs/components (motor scripts/figma/render-component.figma.js)\nconst spec = ${JSON.stringify(lean)};\nconst tree = ${JSON.stringify(spec.figma?.tree ?? deriveTree(spec))};\nconst opts = ${JSON.stringify(opts)};\n${src('render-component.figma.js')}`,
    `Component set ${spec.name}${spec.figma?.tree ? '' : ' (árbol derivado de anatomy: revísalo)'}`,
  );
});

const extractor = (mode, args = {}) => `let mode = ${JSON.stringify(mode)};\nlet args = ${JSON.stringify(args)};\n`;
write('95-compose-screen.js', `let args = ${JSON.stringify({ frame: '', page: 'Pantallas · sistema', pending: [] })};\n${src('compose-screen.figma.js')}`, 'Composición: copia documentada de una pantalla (edita args.frame; ds-figma-intake F6)');
write('90-extract-variables-digest.js', `${extractor('digest')}${src('extract-variables.figma.js')}`, 'Lectura: digest de variables → guardar como { "digest": <salida> } en scripts/figma/.roundtrip-tokens.json');
write('91-extract-facts-hashes.js', `${extractor('hashes', { page })}${src('extract-facts.figma.js')}`, 'Lectura: hechos de componentes → guardar en scripts/figma/.roundtrip-input.json');
write('92-extract-facts-digest.js', `${extractor('digest', { page })}${src('extract-facts.figma.js')}`, 'Lectura: digest de componentes → guardar en scripts/figma/.roundtrip-digest.json');

const readme = `# Payload para Figma (${new Date().toISOString().slice(0, 10)})

Generado por \`npm run figma:payload\`. No se versiona. Ejecuta cada archivo con \`figma_execute\` (MCP figma-console)
en el archivo de Figma del sistema, con el plugin **Desktop Bridge** abierto, en este orden:

${files.map(([f, w]) => `1. \`${f}\` · ${w}`).join('\n')}

Después: \`npm run roundtrip:tokens\` y \`npm run roundtrip\` deben decir "Diff vacío".
`;
fs.writeFileSync(path.join(OUT, 'README.md'), readme);
for (const [f] of files) {
  // Comprobación de sintaxis: cada archivo debe compilar como cuerpo de función async.
  new (Object.getPrototypeOf(async function () {}).constructor)(fs.readFileSync(path.join(OUT, f), 'utf8'));
}
console.log(`✔ ${files.length} scripts en scripts/figma/.payload (sintaxis verificada)\n${files.map(([f, w]) => `  ${f}  ${w}`).join('\n')}`);

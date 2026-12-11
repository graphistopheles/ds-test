// Los gates fallan cuando deben (pruebas adversariales). Cada caso reproduce un intento real de saltárselos:
// lint de consumo, validador (foco, color no interpretable, ejemplos), semver estructural y código generado.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync, execFileSync } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..');
const node = (cwd, ...args) => spawnSync(process.execPath, args, { cwd, encoding: 'utf8' });
const tmpFile = (name, content) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ds-lint-'));
  fs.writeFileSync(path.join(dir, name), content);
  return path.join(dir, name);
};
const lint = (file) => node(ROOT, path.join(ROOT, 'scripts/lint-consumption.mjs'), file);

/** Copia mínima del repo (specs, scripts, build de tokens) con node_modules enlazado: aquí se puede romper todo.
 *  Con { producto: true } suma el producto "prueba" de tests/fixtures/producto, así las pruebas de ADR-0015
 *  no dependen del producto de ejemplo, que cada cliente puede renombrar o borrar. */
function sandbox({ producto = false } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ds-sandbox-'));
  for (const p of ['specs', 'scripts', 'ds.config.json', 'package.json']) fs.cpSync(path.join(ROOT, p), path.join(dir, p), { recursive: true });
  fs.mkdirSync(path.join(dir, 'packages/tokens'), { recursive: true });
  for (const f of ['build.mjs', 'package.json']) fs.copyFileSync(path.join(ROOT, 'packages/tokens', f), path.join(dir, 'packages/tokens', f));
  fs.symlinkSync(path.join(ROOT, 'node_modules'), path.join(dir, 'node_modules'), 'junction');
  const json = (rel, fn) => {
    const f = path.join(dir, rel);
    const data = JSON.parse(fs.readFileSync(f, 'utf8'));
    fn(data);
    fs.writeFileSync(f, JSON.stringify(data, null, 2));
  };
  if (producto) {
    const fx = path.join(ROOT, 'tests/fixtures/producto');
    json('specs/tokens/primitives/color.json', (c) => (c['brand-prueba'] = JSON.parse(fs.readFileSync(path.join(fx, 'rampa.json'), 'utf8'))));
    fs.mkdirSync(path.join(dir, 'specs/tokens/product'), { recursive: true });
    for (const n of ['prueba.json', 'prueba.dark.json']) fs.copyFileSync(path.join(fx, n), path.join(dir, 'specs/tokens/product', n));
    json('ds.config.json', (c) => {
      c.products = { ...c.products, prueba: { file: 'product/prueba.json', selector: '[data-product="prueba"]', palette: { brand: 'brand-prueba' }, brand: '#F59E0B', themes: { dark: 'product/prueba.dark.json' } } };
    });
  }
  const validate = () => {
    const b = node(dir, 'packages/tokens/build.mjs');
    if (b.status !== 0) return b;
    return node(dir, 'scripts/validate-specs.mjs');
  };
  const build = () => node(dir, 'packages/tokens/build.mjs');
  return { dir, json, validate, build };
}

// ---------- lint de consumo ----------
test('lint: detecta hex, funciones y nombres de color, medidas, primitivos, Tailwind arbitrario y números en RN', () => {
  const bad = tmpFile('Bad.tsx', [
    "import { View } from 'react-native';",
    'const a = { color: "#FF0000" };',
    'const b = "p-[13px] bg-[red]";',
    'const c = "var( --brand-500)";',
    'const d = { padding: 12, top: 4, minWidth: 30 };',
    'const e = "margin: -4px";',
    'const f = { backgroundColor: "tomato" };',
    'const g = "color-mix(in srgb, black 10%, white)";',
    'const h = "font-size: 1.2em; width: 40ch";',
  ].join('\n'));
  const r = lint(bad);
  assert.equal(r.status, 1);
  for (const id of ['color-literal', 'tw-arbitrary', 'primitive-var', 'rn-number', 'unit-literal', 'color-named', 'color-fn']) assert.ok(r.stderr.includes(`[${id}]`), `debería detectar ${id}\n${r.stderr}`);
  assert.equal((r.stderr.match(/\[rn-number\]/g) ?? []).length, 3, 'padding, top y minWidth');
});

test('lint: los comentarios no esconden CSS real (selector universal, comentario en línea)', () => {
  const r = lint(tmpFile('evil.css', '* { color: #123456; }\n/* nota */ .t { color: #abcdef; }\n'));
  assert.equal(r.status, 1);
  assert.equal((r.stderr.match(/\[color-literal\]/g) ?? []).length, 2, r.stderr);
});

test('lint: sin falsos positivos en anclas, entidades, 0px, % ni tokens semánticos', () => {
  const ok = tmpFile('ok.html', '<a href="#add">x</a><a href="#cafe">y</a>&#160; <div style="width: 100%; height: 100vh; margin: 0px; padding: var(--space-inset-md); color: var(--color-text-primary)"></div>\n');
  const r = lint(ok);
  assert.equal(r.status, 0, r.stderr);
});

// ---------- validador ----------
test('validate: quitar el foco visible de un componente interactivo falla', () => {
  const sb = sandbox();
  sb.json('specs/components/button.spec.json', (s) => (s.states['focus-visible'].root.layout.outline = 'none'));
  const r = sb.validate();
  assert.equal(r.status, 1);
  assert.match(r.stdout + r.stderr, /foco visible/);
});

test('validate: un control que delega el foco en su caja falla si la caja no lo declara (ADR-0010)', () => {
  const sb = sandbox();
  sb.json('specs/components/input.spec.json', (s) => {
    delete s.states['focus-visible'];
    delete s.variants.invalid.true.states['focus-visible'];
  });
  const r = sb.validate();
  assert.equal(r.status, 1);
  assert.match(r.stdout + r.stderr, /control \(input\) es interactivo y no declara foco visible/);
});

test('validate: ningún otro estado (active, invalid) puede quitar el foco visible', () => {
  for (const [file, mutate] of [
    ['specs/components/input.spec.json', (s) => (s.states.invalid = { control: { layout: { outline: 'none' } } })],
    ['specs/components/button.spec.json', (s) => (s.states.active = { root: { layout: { outline: 'none' } } })],
    ['specs/components/button.spec.json', (s) => (s.states['focus-visible'].root['outline-color'] = 'color.border.subtle')],
  ]) {
    const sb = sandbox();
    sb.json(file, mutate);
    const r = sb.validate();
    assert.equal(r.status, 1, `${file}: debería fallar\n${r.stdout}`);
    assert.match(r.stdout + r.stderr, /outline|foco visible/);
  }
});

test('validate: requisitos MUST codificables (type="button" por defecto, estado disabled)', () => {
  const sb = sandbox();
  sb.json('specs/components/button.spec.json', (s) => {
    s.props.type.default = 'submit';
    delete s.states.disabled;
  });
  const r = sb.validate();
  assert.equal(r.status, 1);
  assert.match(r.stdout + r.stderr, /props\.type\.default/);
  assert.match(r.stdout + r.stderr, /states\.disabled/);
});

test('validate: un color no interpretable no se da por bueno y oklch/alfa se componen antes de medir', () => {
  const sb = sandbox();
  sb.json('specs/tokens/primitives/color.json', (c) => (c.error['500'].$value = 'oklch(0.97 0.01 25)'));
  const r = sb.validate();
  assert.equal(r.status, 1);
  assert.match(r.stdout + r.stderr, /contraste texto [\d.]+:1 < 4\.5:1/, 'oklch claro bajo texto blanco debe fallar por contraste');
  const sb2 = sandbox();
  sb2.json('specs/tokens/primitives/color.json', (c) => (c.error['500'].$value = 'hsl(0 80% 50%)'));
  const r2 = sb2.validate();
  assert.equal(r2.status, 1);
  assert.match(r2.stdout + r2.stderr, /no es un color interpretable/);
});

test('validate: los ejemplos deben respetar la API del contrato', () => {
  const sb = sandbox();
  sb.json('specs/components/button.spec.json', (s) => (s.examples[0].props.variant = 'banana'));
  const r = sb.validate();
  assert.equal(r.status, 1);
  assert.match(r.stdout + r.stderr, /variant="banana"/);
});

// ---------- semver estructural ----------
test('spec-diff: un cambio de layout o de elemento HTML exige subir versión', () => {
  const sb = sandbox();
  const git = (...a) => execFileSync('git', ['-c', 'user.email=t@t', '-c', 'user.name=t', ...a], { cwd: sb.dir, stdio: 'ignore' });
  fs.writeFileSync(path.join(sb.dir, '.gitignore'), 'node_modules\npackages/tokens/dist\n');
  git('init', '-q');
  git('add', '-A');
  git('commit', '-qm', 'base');
  sb.json('specs/components/button.spec.json', (s) => {
    s.base.root.layout.whitespace = undefined;
    s.anatomy.root.element = 'div';
  });
  const r = node(sb.dir, 'scripts/spec-diff.mjs', 'HEAD');
  assert.equal(r.status, 1, r.stdout);
  assert.match(r.stdout, /MAJOR/);
  assert.match(r.stdout, /anatomy\.root\.element/);
  assert.match(r.stdout, /layout\.whitespace/);
});

// ---------- independencia del prefijo ----------
test('las pruebas y los adaptadores no escriben el prefijo CSS a mano (deben seguir valiendo tras init --prefix)', () => {
  const offenders = [];
  // Bloques de todos los contratos (incluidos los nuevos): selector .ds-x, ds-x--…, ds-x__… o ds-x como clase suelta.
  // Los selectores de Angular (<ds-button>, 'ds-button' en selector:) son nombres de componente, no el prefijo CSS.
  const blocks = fs.readdirSync(path.join(ROOT, 'specs/components')).filter((f) => f.endsWith('.spec.json')).map((f) => f.replace('.spec.json', ''));
  const CLASS_RE = new RegExp(`\\.ds-(?:${blocks.join('|')})\\b|\\bds-(?:${blocks.join('|')})(?:--|__)|(?<!selector: )['"\`]ds-(?:${blocks.join('|')})['"\` ]`);
  const files = [...fs.readdirSync(path.join(ROOT, 'tests'), { recursive: true }).map((f) => path.join(ROOT, 'tests', f)).filter((p) => fs.statSync(p).isFile()), ...fs.readdirSync(path.join(ROOT, 'adapters'), { withFileTypes: true }).filter((d) => d.isDirectory()).flatMap((d) => ['src', 'example'].map((s) => path.join(ROOT, 'adapters', d.name, s))).filter((p) => fs.existsSync(p)).flatMap((p) => fs.readdirSync(p).map((f) => path.join(p, f)))];
  for (const f of files) {
    if (f === import.meta.filename) continue;
    fs.readFileSync(f, 'utf8').split('\n').forEach((l, i) => {
      if (CLASS_RE.test(l)) offenders.push(`${path.relative(ROOT, f)}:${i + 1}`);
    });
  }
  assert.deepEqual(offenders, [], 'usa PREFIX (scripts/lib/specs.mjs) o las clases que devuelve @ds/core');
});

// ---------- alta de cliente ----------
test('init: un valor inválido con --yes aborta sin tocar nada', () => {
  const sb = sandbox();
  const before = fs.readFileSync(path.join(sb.dir, 'ds.config.json'), 'utf8');
  const r = node(sb.dir, 'scripts/init.mjs', '--owner', 'Acme_Inc', '--prefix', '1bad', '--yes');
  assert.equal(r.status, 1, r.stdout);
  assert.equal(fs.readFileSync(path.join(sb.dir, 'ds.config.json'), 'utf8'), before);
});

// ---------- código generado ----------
test('generate --check: lo generado está al día con los specs', () => {
  const r = node(ROOT, path.join(ROOT, 'scripts/generate.mjs'), '--check');
  assert.equal(r.status, 0, r.stderr);
});

// ---------- productos (ADR-0015) ----------
test('producto: el contraste se mide en cada producto × tema (texto blanco sobre un CTA ámbar falla)', () => {
  const sb = sandbox({ producto: true });
  sb.json('specs/tokens/product/prueba.json', (p) => (p.color.bg['fill-primary'].$value = '{brand.500}'));
  const r = sb.validate();
  assert.equal(r.status, 1);
  assert.match(r.stdout + r.stderr, /color\.text\.on-primary sobre color\.bg\.fill-primary.*prueba·light/);
});

test('producto: no puede inventar un semántico que no existe en la base', () => {
  const sb = sandbox({ producto: true });
  sb.json('specs/tokens/product/prueba.json', (p) => (p.color.text['solo-prueba'] = { $value: '{neutral.950}' }));
  const r = sb.validate();
  assert.notEqual(r.status, 0);
  assert.match(r.stdout + r.stderr, /no existe en el modo base/);
});

test('producto: una sobrescritura con valor crudo rompe la regla de capas', () => {
  const sb = sandbox({ producto: true });
  sb.json('specs/tokens/product/prueba.json', (p) => (p.color.text.brand = { $value: '#734A0D' }));
  const r = sb.validate();
  assert.notEqual(r.status, 0);
  assert.match(r.stdout + r.stderr, /valor crudo/);
});

test('producto: reasignar a una rampa incompleta falla', () => {
  const sb = sandbox({ producto: true });
  sb.json('specs/tokens/primitives/color.json', (c) => delete c['brand-prueba']['950']);
  const r = sb.validate();
  assert.notEqual(r.status, 0);
  assert.match(r.stdout + r.stderr, /falta brand-prueba\.950/);
});

test('producto: el CSS reasigna la rampa y devuelve los valores del tema oscuro (sin filtrar el claro)', () => {
  const sb = sandbox({ producto: true });
  const b = sb.build();
  assert.equal(b.status, 0, b.stderr);
  const css = fs.readFileSync(path.join(sb.dir, 'packages/tokens/dist/tokens.css'), 'utf8');
  assert.match(css, /:root\[data-product="prueba"\] \{[^}]*--brand-500: var\(--brand-prueba-500\)/);
  const dark = css.match(/:root\[data-product="prueba"\]\[data-theme="dark"\] \{([^}]*)\}/);
  assert.ok(dark, 'falta el bloque producto × dark');
  assert.match(dark[1], /--color-text-brand: var\(--brand-200\)/);
  assert.match(dark[1], /--color-bg-fill-primary: var\(--neutral-50\)/, 'el CTA se invierte en oscuro (Figma)');
  assert.match(css, /:root\[data-product="prueba"\] \{[^}]*--color-bg-fill-primary: var\(--neutral-950\)/);
  assert.match(css, /@media \(prefers-color-scheme: dark\) \{\s*:root\[data-product="prueba"\]:not\(\[data-theme="light"\]\)/);
});

// ---------- dibujos de datos (ADR-0016) ----------
for (const [name, file, change, re] of [
  ['color.data.* como fondo de un botón', 'button', (s) => (s.base.root.background = 'color.data.accent'), /color\.data\.\* solo se usa/],
  ['color.data.* como texto', 'progressbar', (s) => (s.base.startText.color = 'color.data.accent'), /color\.data\.\* solo se usa/],
  ['texto dentro de una parte de dibujo', 'progressbar', (s) => (s.base.fill.typography = 'typography.caption-1'), /no lleva texto/],
  ['marcar un texto como dibujo para saltarse el contraste', 'badge', (s) => (s.anatomy.root.drawing = true), /usa color\.data/],
  ['dibujo interactivo', 'progressring', (s) => (s.anatomy.drawing.element = 'button'), /no puede ser interactiva/],
  ['dibujo sin texto visible obligatorio', 'progressring', (s) => (s.props.valueText.required = false), /texto visible y obligatoria/],
  ['dato solo en texto oculto', 'progressring', (s) => (s.base.valueText.layout.visuallyHidden = true), /texto visible y obligatoria/],
]) test(`validate: dibujos de datos · rechaza ${name}`, () => {
  const sb = sandbox();
  sb.json(`specs/components/${file}.spec.json`, change);
  const r = sb.validate();
  assert.equal(r.status, 1);
  assert.match(r.stdout + r.stderr, re);
});

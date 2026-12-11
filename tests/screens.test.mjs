// Contratos de pantalla (ADR-0007): el HTML generado pasa axe y el validador rechaza lo que no es del sistema.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import Ajv from 'ajv/dist/2020.js';
import { JSDOM } from 'jsdom';
import * as html from '../adapters/vanilla/src/index.js';
import { loadSpecs, loadTokens, CONFIG } from '../scripts/lib/specs.mjs';
import { loadScreens, validateScreens, diffScreen } from '../scripts/lib/screens.mjs';
import { renderScreenPage } from '../apps/playground/screens.mjs';

const AXE = fs.readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const specs = loadSpecs();
const RENDER = Object.fromEntries(specs.map(({ spec }) => [spec.name, `render${spec.name}`]));
const icons = JSON.parse(fs.readFileSync(new URL('../specs/icons/icons.json', import.meta.url), 'utf8')).icons;
const tokens = loadTokens();
// Pantalla fija para probar el validador y el semver: no depende de las pantallas de ejemplo, que el cliente reemplaza.
const FIXTURE = { file: 'tests/fixtures/pantalla.screen.json', screen: JSON.parse(fs.readFileSync(new URL('./fixtures/pantalla.screen.json', import.meta.url), 'utf8')) };
const clone = (o) => JSON.parse(JSON.stringify(o));
const check = (list) => validateScreens({ ajv: new Ajv({ allErrors: true, strict: false }), specs, tokens, products: CONFIG.products, icons, list }).map(([, m]) => m).join('\n');

for (const { screen } of loadScreens()) for (const state of Object.keys(screen.states)) {
  test(`pantalla ${screen.name} · ${state}: axe sin violaciones, un H1 y la navegación del contrato`, async () => {
    const copy = Object.fromEntries(tokens.list.filter((t) => t.path.startsWith('copy.')).map((t) => [t.path, t.value]));
    const dom = new JSDOM(renderScreenPage({ screen, state, lang: 'es', html, RENDER, copy }), { runScripts: 'outside-only', pretendToBeVisual: true });
    dom.window.eval(AXE);
    const r = await dom.window.axe.run(dom.window.document, { rules: { 'color-contrast': { enabled: false } } });
    assert.equal(Array.from(r.violations, (v) => `${v.id}: ${v.nodes[0].html}`).join('\n'), '');
    const d = dom.window.document;
    assert.equal(d.querySelectorAll('h1').length, 1);
    assert.equal(Boolean(d.querySelector('nav')), Boolean(screen.states[state].nav));
    assert.equal(d.querySelector('main').getAttribute('aria-live'), state === 'loading' ? 'polite' : null);
    assert.ok(!d.body.textContent.includes('{copy.'));
  });
}

test('pantallas: el validador rechaza componentes, props, tokens y estados que no son del sistema', () => {
  const { file, screen } = FIXTURE;
  const bad = (fn) => { const s = clone(screen); fn(s); return check([{ file, screen: s }]); };
  assert.equal(check([{ file, screen }]), '');
  assert.match(bad((s) => { s.states.default.main[0].component = 'Inventado'; }), /no existe el componente/);
  assert.match(bad((s) => { s.states.default.main[0].props = { color: 'x' }; }), /no tiene la prop/);
  assert.match(bad((s) => { delete s.states.default.main[0].content.title; }), /necesita "title"/);
  assert.match(bad((s) => { s.layout.gap = 'space.stack.inventado'; }), /no es un token semántico/);
  assert.match(bad((s) => { s.states.default.nav[0].content.items[0].icon = 'nada'; }), /no existe el icono/);
  assert.match(bad((s) => { delete s.states.empty; }), /empty/);
});

test('pantallas: semver (quitar región = major, agregar instancia = minor, cambiar texto = patch)', () => {
  const { screen } = FIXTURE;
  const level = (fn) => { const s = clone(screen); fn(s); return diffScreen(screen, s).level; };
  assert.equal(level(() => {}), 'none');
  assert.equal(level((s) => { delete s.states.default.nav; }), 'major');
  assert.equal(level((s) => { s.states.empty.main.push({ component: 'Note', content: { text: 'x' } }); }), 'minor');
  assert.equal(level((s) => { s.states.empty.main[0].content.title = 'x'; }), 'patch');
});

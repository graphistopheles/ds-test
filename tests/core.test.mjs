// El resolutor de clases (packages/core) y la hoja generada (packages/css) son coherentes entre sí y con los contratos.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { components } from '../packages/core/src/index.js';
import { loadSpecs } from '../scripts/lib/specs.mjs';

const css = fs.readFileSync(new URL('../packages/css/src/components.css', import.meta.url), 'utf8');
const specs = new Map(loadSpecs().map((s) => [s.spec.name, s.spec]));

test('cada componente del contrato está en el registro de @ds/core', () => {
  assert.deepEqual(Object.keys(components).sort(), [...specs.keys()].sort());
});

for (const [name, entry] of Object.entries(components)) {
  const spec = specs.get(name);
  test(`${name}: la raíz y cada parte que devuelve el resolutor existen en components.css`, () => {
    const combos = [entry.defaults, ...entry.examples.map((e) => e.props)];
    for (const prop of entry.modifiers) {
      const p = spec.props[prop];
      for (const v of p.type === 'boolean' ? [true, false] : p.values) combos.push({ [prop]: v });
    }
    for (const props of combos) {
      for (const cls of Object.values(entry.classes(props)).flatMap((c) => c.split(' '))) {
        // Un modificador sin reglas propias es válido (p. ej. size=md hereda todo de base); la raíz y las partes no.
        if (cls.includes('--')) continue;
        assert.ok(css.includes(`.${cls}`), `${name}: falta .${cls} en components.css`);
      }
    }
  });
  test(`${name}: los valores por defecto del contrato se aplican y undefined no los pisa`, () => {
    const a = entry.classes({});
    const b = entry.classes(Object.fromEntries(Object.keys(entry.defaults).map((k) => [k, undefined])));
    assert.deepEqual(a, b);
    for (const [k, v] of Object.entries(entry.defaults)) if (entry.modifiers.includes(k)) assert.ok(a.root.split(' ').includes(`${entry.meta.block}--${k}-${v}`));
  });
}

test('disabled se declara después de hover: tiene precedencia (requirements/general.md)', () => {
  // Por componente: cada bloque que declara hover y disabled termina con disabled (Tab, por ejemplo, no tiene disabled).
  const blocks = css.split(/(?=── [A-Z])/).filter((b) => b.includes(':disabled') && b.includes(':hover'));
  assert.ok(blocks.some((b) => b.startsWith('── Button')), 'Button declara ambos estados');
  for (const b of blocks) assert.ok(b.lastIndexOf(':disabled') > b.lastIndexOf(':hover'), b.slice(0, 40));
});

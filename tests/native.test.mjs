// React Native: los resolutores de @ds/native devuelven valores concretos (ningún token sin resolver) en cada tema.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { components } from '../packages/core/src/index.js';
import * as native from '../packages/native/src/index.js';

const camel = (s) => s[0].toLowerCase() + s.slice(1);
const NUMERIC = /^(padding|gap|height|width|borderRadius|borderWidth|fontSize|lineHeight|minHeight|maxWidth)/;

for (const [name, entry] of Object.entries(components)) {
  test(`${name}: estilos nativos resueltos en todos los temas e interacciones`, () => {
    const fn = native[`${camel(name)}Styles`];
    assert.equal(typeof fn, 'function');
    for (const theme of Object.keys(native.themes)) {
      for (const props of [entry.defaults, ...entry.examples.map((e) => e.props)]) {
        for (const interaction of [{}, { pressed: true }, { focused: true }, { disabled: true }]) {
          const s = fn(props, interaction, theme);
          assert.deepEqual(Object.keys(s).sort(), [...entry.parts].sort());
          for (const [part, { view, text }] of Object.entries(s)) {
            for (const [k, v] of Object.entries({ ...view, ...text })) {
              assert.notEqual(v, undefined, `${name}.${part}.${k} sin resolver (${theme})`);
              if (NUMERIC.test(k) && v !== '100%') assert.equal(typeof v, 'number', `${name}.${part}.${k} debe ser número`);
            }
          }
        }
      }
    }
  });
}

test('el tema oscuro cambia los colores y no las medidas', () => {
  if (!native.themes.dark) return;
  const l = native.buttonStyles({}, {}, 'light').root.view;
  const d = native.buttonStyles({}, {}, 'dark').root.view;
  assert.notEqual(l.backgroundColor, d.backgroundColor);
  assert.equal(l.height, d.height);
});

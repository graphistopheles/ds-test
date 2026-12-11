// Round trip de tokens specs → Figma → specs sin Figma: push-variables.figma.js escribe en una API de plugin simulada,
// extract-variables.figma.js la lee, y figma-roundtrip-tokens.mjs debe dar "Diff vacío". Si alguien cambia el formato
// de un lado (build de tokens, push o extractor) sin el otro, esta prueba falla en CI.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..');
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const src = (f) => fs.readFileSync(path.join(ROOT, 'scripts/figma', f), 'utf8');

function mockFigma() {
  let n = 0;
  const cols = [];
  const vars = new Map();
  const styles = { text: [], effect: [] };
  const plugin = {};
  const variables = {
    getLocalVariableCollectionsAsync: async () => cols,
    getVariableByIdAsync: async (id) => vars.get(id),
    getLocalVariablesAsync: async () => [...vars.values()],
    createVariableCollection(name) {
      const c = {
        id: `c${++n}`, name, hiddenFromPublishing: false, variableIds: [], modes: [{ modeId: `m${++n}`, name: 'Mode 1' }],
        renameMode(id, nm) { this.modes.find((m) => m.modeId === id).name = nm; },
        addMode(nm) { const id = `m${++n}`; this.modes.push({ modeId: id, name: nm }); return id; },
      };
      cols.push(c);
      return c;
    },
    createVariable(name, col, type) {
      const v = {
        id: `v${++n}`, name, resolvedType: type, variableCollectionId: col.id, valuesByMode: {}, scopes: [], description: '', codeSyntax: {},
        setVariableCodeSyntax(p, s) { this.codeSyntax[p] = s; },
        setValueForMode(m, x) { this.valuesByMode[m] = x; },
      };
      vars.set(v.id, v);
      col.variableIds.push(v.id);
      return v;
    },
    createVariableAlias: (v) => ({ type: 'VARIABLE_ALIAS', id: v.id }),
  };
  const style = (kind) => () => { const s = { name: '', setBoundVariable() {} }; styles[kind].push(s); return s; };
  return {
    variables,
    loadFontAsync: async () => {},
    getLocalTextStylesAsync: async () => styles.text,
    getLocalEffectStylesAsync: async () => styles.effect,
    createTextStyle: style('text'),
    createEffectStyle: style('effect'),
    root: { setPluginData: (k, v) => (plugin[k] = v), getPluginData: (k) => plugin[k] ?? '' },
    _styles: styles,
  };
}

test('push-variables → extract-variables → roundtrip:tokens da diff vacío (y es idempotente)', async () => {
  spawnSync(process.execPath, [path.join(ROOT, 'packages/tokens/build.mjs')], { cwd: ROOT });
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'packages/tokens/dist/figma-variables.json'), 'utf8'));
  globalThis.figma = mockFigma();
  try {
    const push = new AsyncFunction('data', src('push-variables.figma.js'));
    const first = await push(data);
    assert.deepEqual(first.warnings, []);
    assert.equal(first.created, data.collections.reduce((s, c) => s + c.variables.length, 0));
    assert.equal(first.textStyles, data.textStyles.length);
    const second = await push(data);
    assert.equal(second.created, 0, 'la segunda ejecución no debe crear nada');

    const extract = new AsyncFunction('mode', 'args', src('extract-variables.figma.js'));
    const digest = await extract('digest', {});
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ds-figma-'));
    const file = path.join(dir, 'tokens.json');
    fs.writeFileSync(file, JSON.stringify({ digest }));
    const r = spawnSync(process.execPath, [path.join(ROOT, 'scripts/figma-roundtrip-tokens.mjs'), file], { cwd: ROOT, encoding: 'utf8' });
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /Diff vacío/);
  } finally {
    delete globalThis.figma;
  }
});

test('push-variables: cada text style usa la familia de su token (display ≠ interfaz) y prueba "SemiBold" si no existe "Semi Bold"', async () => {
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'packages/tokens/dist/figma-variables.json'), 'utf8'));
  const fig = mockFigma();
  // Fuente de prueba: "Inter" solo tiene "SemiBold" (sin espacio); el resto de estilos existen.
  fig.loadFontAsync = async ({ family, style }) => {
    if (family === 'Inter' && style === 'Semi Bold') throw new Error('sin estilo');
  };
  globalThis.figma = fig;
  try {
    const push = new AsyncFunction('data', src('push-variables.figma.js'));
    const r = await push(data);
    assert.deepEqual(r.warnings, []);
    const font = (name) => fig._styles.text.find((s) => s.name === name).fontName;
    const displayFamily = data.fontMap[Object.keys(data.fontMap).find((k) => k.startsWith('Hanken'))];
    assert.equal(font('Display/Display 1').family, displayFamily, 'display-* debe usar la familia display');
    assert.equal(font('Body/Body 1').family, data.font, 'body-* usa la fuente de la interfaz (figma.font)');
    const semi = fig._styles.text.filter((s) => s.fontName.family === data.font && /Semi ?Bold/.test(s.fontName.style));
    assert.ok(semi.length > 0 && semi.every((s) => s.fontName.style === 'SemiBold'), 'peso 600 con el nombre alternativo');
  } finally {
    delete globalThis.figma;
  }
});

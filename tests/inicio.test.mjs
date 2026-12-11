import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { ROOT } from '../scripts/lib/specs.mjs';
import { PREGUNTAS, leerFigma, leerRepo, resumenRepo, responder, siguiente, plan } from '../scripts/lib/inicio.mjs';

const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'ds-inicio-'));
const app = (pkg) => { const d = tmp(); fs.writeFileSync(path.join(d, 'package.json'), JSON.stringify(pkg)); return d; };
const URL_FIGMA = 'https://www.figma.com/design/tLJ2Yv36a4T90yaVxU46rm/Prueba?node-id=30-2259&t=abc';
const recorrer = (valores) => {
  let r = {}; const orden = [];
  for (let p = siguiente(r); p; p = siguiente(r)) { const x = responder(r, p.id, valores[p.id]); assert.ok(x.ok, `${p.id}: ${x.error}`); r = x.respuestas; orden.push(p.id); }
  return { r, orden };
};
const DIS = { rol: 'diseno', sistema: 'este', 'figma-url': URL_FIGMA, 'figma-conexion': 'sí', 'figma-objetivo': 'traer', 'figma-alcance': 'Login', 'figma-modos': 'si', 'figma-aprueba': 'Equipo de diseño' };
const dev = (ruta, extra = {}) => ({ rol: 'desarrollo', sistema: 'este', 'repo-ruta': ruta, 'repo-framework': 'next', 'repo-objetivo': 'conectar', 'repo-pantalla': 'Login', 'repo-prueba': 'npm run build', 'repo-rama': 'si', 'repo-aprueba': 'Equipo', ...extra });

test('inicio: los identificadores no se repiten y toda guía del plan existe', () => {
  assert.equal(new Set(PREGUNTAS.map((p) => p.id)).size, PREGUNTAS.length);
  const d = app({ dependencies: { next: '1' } });
  for (const o of ['traer', 'usar', 'comparar']) {
    const { r } = recorrer({ ...dev(d), ...DIS, rol: 'ambos', sistema: 'nuevo', 'figma-objetivo': o });
    for (const s of plan(r)) if (s.guia) assert.ok(fs.existsSync(path.join(ROOT, '.claude/skills', s.guia, 'SKILL.md')), s.guia);
  }
});
test('inicio: diseño no recibe preguntas de código, ni al revés', () => {
  assert.ok(recorrer(DIS).orden.every((i) => !i.startsWith('repo-')));
  assert.ok(recorrer(dev(app({}))).orden.every((i) => !i.startsWith('figma-')));
});
test('inicio: el enlace de Figma se revisa y se limpia', () => {
  assert.equal(leerFigma(URL_FIGMA).valor, 'https://www.figma.com/design/tLJ2Yv36a4T90yaVxU46rm?node-id=30-2259');
  for (const m of ['hola', 'http://figma.com/design/tLJ2Yv36a4T90yaVxU46rm', 'https://figma.com.malo.cl/design/tLJ2Yv36a4T90yaVxU46rm', 'https://www.figma.com/board/tLJ2Yv36a4T90yaVxU46rm']) assert.equal(leerFigma(m).ok, false, m);
});
test('inicio: la carpeta debe existir, ser completa y no ser el propio sistema', () => {
  assert.equal(leerRepo('mi-app').ok, false);
  assert.equal(leerRepo(path.join(os.tmpdir(), 'no-existe-ds-inicio')).ok, false);
  assert.equal(leerRepo(ROOT).ok, false);
  assert.equal(leerRepo(app({})).ok, true);
});
test('inicio: reconoce la tecnología sin cambiar la carpeta', () => {
  for (const [dep, fw] of [['next', 'next'], ['react', 'react'], ['vue', 'vue'], ['@angular/core', 'angular'], ['astro', 'astro'], ['expo', 'react-native'], ['otra', 'vanilla']]) {
    const d = app({ dependencies: { [dep]: '1' } }); const antes = fs.readdirSync(d);
    assert.equal(resumenRepo(d).framework, fw); assert.deepEqual(fs.readdirSync(d), antes);
  }
  const roto = tmp(); fs.writeFileSync(path.join(roto, 'package.json'), '{'); assert.match(resumenRepo(roto).texto, /no se puede leer/);
});
test('inicio: rechaza claves y no permite saltar preguntas', () => {
  assert.equal(responder({ rol: 'diseno', sistema: 'este' }, 'figma-url', 'figd_1234567890').ok, false);
  assert.equal(responder({}, 'figma-url', URL_FIGMA).ok, false);
  assert.equal(responder({ rol: 'diseno' }, 'figma-url', URL_FIGMA).ok, false);
});
test('inicio: cambiar el enlace obliga a comprobar la conexión otra vez', () => {
  const { r } = recorrer(DIS);
  const x = responder(r, 'figma-url', 'https://www.figma.com/design/AAAAAAAAAAAAAAAAAAAAAA/Otro');
  assert.equal(siguiente(x.respuestas).id, 'figma-conexion');
});
test('inicio: sin permiso de rama no propone cambiar la app; revisar tampoco', () => {
  const d = app({ dependencies: { next: '1' } });
  for (const e of [{ 'repo-rama': 'no' }, { 'repo-objetivo': 'revisar' }]) assert.ok(!plan(recorrer(dev(d, e)).r).some((s) => s.guia === 'ds-add-framework'));
  assert.ok(plan(recorrer(dev(d)).r).some((s) => s.guia === 'ds-add-framework'));
});
test('inicio: el comando guarda, retoma y falla sin guardar', () => {
  const f = path.join(tmp(), 'estado.json');
  const cli = (...a) => spawnSync(process.execPath, ['scripts/inicio.mjs', ...a, '--json'], { cwd: ROOT, encoding: 'utf8', env: { ...process.env, DS_INICIO_FILE: f } });
  assert.equal(JSON.parse(cli().stdout).siguiente.id, 'rol'); assert.equal(fs.existsSync(f), false);
  cli('--responder', 'rol', 'diseño');
  assert.equal(JSON.parse(cli().stdout).siguiente.id, 'sistema');
  const antes = fs.readFileSync(f, 'utf8'); const m = cli('--responder', 'sistema', 'quizás');
  assert.equal(m.status, 1); assert.equal(fs.readFileSync(f, 'utf8'), antes);
});

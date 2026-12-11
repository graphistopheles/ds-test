// Preguntas del asistente de inicio y comprobaciones de cada respuesta. Solo lee: no cambia ningún proyecto ni Figma.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { ROOT } from './specs.mjs';

export const FRAMEWORKS = ['next', 'react', 'vue', 'angular', 'astro', 'react-native', 'vanilla'];
const ok = (valor, nota = '') => ({ ok: true, valor, nota });
const mal = (error) => ({ ok: false, error });
const SECRETO = /figd_|gh[pousr]_|github_pat_|sk-ant-|xox[bp]-|AKIA[0-9A-Z]{12}|:\/\/[^/\s]+@/i;
const plano = (v) => v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
const opciones = (...ids) => (v) => (ids.includes(plano(v)) ? ok(plano(v)) : mal(`Elige una opción: ${ids.join(', ')}.`));
const texto = (v) => (v.trim().length >= 2 && v.length <= 300 ? ok(v.trim()) : mal('Escribe entre 2 y 300 letras.'));

export function leerFigma(v) {
  let u;
  try { u = new URL(v.trim()); } catch { return mal('Eso no es un enlace. En Figma: Compartir → Copiar enlace.'); }
  const m = u.pathname.match(/^\/(design|file)\/([A-Za-z0-9]{10,})(?:\/|$)/);
  if (u.protocol !== 'https:' || !['figma.com', 'www.figma.com'].includes(u.hostname) || !m) return mal('Necesito el enlace de un archivo de diseño: https://www.figma.com/design/…');
  const nodo = (u.searchParams.get('node-id') ?? '').replace('-', ':');
  const limpio = /^\d+:\d+$/.test(nodo) ? nodo : '';
  return ok(`https://www.figma.com/design/${m[2]}${limpio ? `?node-id=${limpio.replace(':', '-')}` : ''}`, `Archivo ${m[2]}${limpio ? `, capa ${limpio}` : ', sin una capa elegida'}.`);
}

export function leerRepo(v) {
  const dir = path.resolve(v.trim().replace(/^["']|["']$/g, ''));
  if (!path.isAbsolute(v.trim().replace(/^["']|["']$/g, ''))) return mal('Escribe la ruta completa, por ejemplo C:\\proyectos\\mi-app.');
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) return mal(`No encuentro la carpeta ${dir}.`);
  const real = fs.realpathSync(dir);
  const raiz = fs.realpathSync(ROOT);
  if (path.relative(raiz, real) === '') return mal('Esa es la carpeta del sistema de diseño. Necesito la de tu app.');
  return ok(real, resumenRepo(real).texto);
}

// Mira package.json y git, sin cambiar nada.
export function resumenRepo(dir) {
  let pkg = {};
  const f = path.join(dir, 'package.json');
  let aviso = '';
  if (fs.existsSync(f)) { try { pkg = JSON.parse(fs.readFileSync(f, 'utf8')); } catch { aviso = ' package.json no se puede leer.'; } } else aviso = ' No tiene package.json.';
  const d = { ...pkg.dependencies, ...pkg.devDependencies };
  const framework = d['react-native'] || d.expo ? 'react-native' : d.next ? 'next' : d.astro ? 'astro' : d['@angular/core'] ? 'angular' : d.vue ? 'vue' : d.react ? 'react' : 'vanilla';
  const g = spawnSync('git', ['--no-optional-locks', '-C', dir, 'status', '--porcelain', '--branch'], { encoding: 'utf8' });
  const git = g.status === 0;
  const lineas = git ? g.stdout.trim().split('\n') : [];
  const pendientes = Math.max(0, lineas.length - 1);
  return { framework, git, pendientes, scripts: Object.keys(pkg.scripts ?? {}), texto: `Parece ${framework}.${aviso} ${git ? `Usa git${pendientes ? ` y tiene ${pendientes} cambio(s) sin guardar` : ' y está limpio'}.` : 'No usa git.'}` };
}

const APROBAR = { pregunta: '¿Quién revisa y aprueba los cambios?', porque: 'Nada se aprueba solo: siempre decide una persona.', validar: texto };
// Cada pregunta: id, rol, texto, por qué se pregunta, opciones (si las hay) y qué debe mirar el agente antes o después.
export const PREGUNTAS = [
  { id: 'rol', rol: 'todos', pregunta: '¿Trabajas en diseño, en desarrollo o en ambos?', porque: 'Así te pregunto solo lo que te toca.', opciones: ['diseno', 'desarrollo', 'ambos'], validar: opciones('diseno', 'desarrollo', 'ambos') },
  { id: 'sistema', rol: 'todos', pregunta: '¿Usarás este sistema como está o es para un cliente nuevo?', porque: 'Un cliente nuevo necesita su propio nombre, color y letra.', opciones: ['este', 'nuevo'], recomendada: 'este', validar: opciones('este', 'nuevo') },
  { id: 'figma-url', rol: 'diseno', pregunta: 'Dame el enlace de Figma con el que quieres trabajar.', porque: 'Será el archivo que voy a leer.', validar: leerFigma, despues: 'Comprueba la conexión con figma_get_status. Si el archivo abierto no es el del enlace, pide abrirlo. No escribas en Figma.' },
  { id: 'figma-conexion', rol: 'diseno', pregunta: '¿Ves el archivo abierto en Figma y el plugin Desktop Bridge encendido?', porque: 'Sin eso no puedo leer el archivo.', opciones: ['si', 'no'], validar: (v) => (['si', 's'].includes(plano(v)) ? ok('si') : mal('Abre Figma Desktop, entra al archivo y enciende Plugins → Development → Figma Desktop Bridge. Después responde "si".')), antes: 'Compruébalo tú con figma_get_status y compara el fileKey. Solo registra "si" cuando lo veas conectado.' },
  { id: 'figma-objetivo', rol: 'diseno', pregunta: '¿Qué quieres hacer: traer tu diseño al sistema, usar las piezas que ya existen o comparar Figma con el código?', porque: 'Cada camino usa una guía distinta.', opciones: ['traer', 'usar', 'comparar'], recomendada: 'traer', validar: opciones('traer', 'usar', 'comparar') },
  { id: 'figma-alcance', rol: 'diseno', pregunta: '¿Con qué página o pantalla empezamos?', porque: 'Conviene empezar por una sola.', validar: texto, antes: 'Lista antes las páginas y pantallas reales del archivo y ofrécelas como opciones.' },
  { id: 'figma-modos', rol: 'diseno', pregunta: '¿Tu diseño tiene modo oscuro?', porque: 'Reviso el contraste en todos los modos.', opciones: ['si', 'no', 'derivar'], validar: opciones('si', 'no', 'derivar') },
  { id: 'figma-aprueba', rol: 'diseno', ...APROBAR },
  { id: 'repo-ruta', rol: 'desarrollo', pregunta: '¿En qué carpeta está el repo con tu código?', porque: 'Lo miro sin cambiar nada.', validar: leerRepo },
  { id: 'repo-framework', rol: 'desarrollo', pregunta: '¿Con qué está hecha tu app?', porque: 'De eso depende qué versión de las piezas copio.', opciones: FRAMEWORKS, sugerir: (r) => (r['repo-ruta'] ? resumenRepo(r['repo-ruta']).framework : undefined), validar: opciones(...FRAMEWORKS) },
  { id: 'repo-objetivo', rol: 'desarrollo', pregunta: '¿Qué quieres hacer: conectar tu app al sistema, o solo revisar qué falta?', porque: 'Revisar no cambia tu código.', opciones: ['conectar', 'revisar'], recomendada: 'revisar', validar: opciones('conectar', 'revisar') },
  { id: 'repo-pantalla', rol: 'desarrollo', pregunta: '¿Con qué pantalla empezamos?', porque: 'Conviene probar con una antes de seguir.', validar: texto, antes: 'Busca las pantallas reales del repo y ofrécelas como opciones.' },
  { id: 'repo-prueba', rol: 'desarrollo', pregunta: '¿Con qué comando compruebas que tu app sigue funcionando?', porque: 'Lo mostraré en el plan. Lo ejecuto solo si lo apruebas.', sugerir: (r) => { const s = r['repo-ruta'] ? resumenRepo(r['repo-ruta']).scripts : []; const c = ['test', 'build'].find((x) => s.includes(x)); return c ? `npm run ${c}` : undefined; }, validar: texto },
  { id: 'repo-rama', rol: 'desarrollo', pregunta: '¿Puedo proponer los cambios aparte (una rama nueva, o una copia si no usas git)?', porque: 'Así puedes revisar todo antes de unirlo.', opciones: ['si', 'no'], recomendada: 'si', validar: opciones('si', 'no') },
  { id: 'repo-aprueba', rol: 'desarrollo', ...APROBAR },
];

export const delRol = (r) => PREGUNTAS.filter((p) => p.rol === 'todos' || (r.rol && (r.rol === 'ambos' || r.rol === p.rol)));
export const siguiente = (r) => delRol(r).find((p) => r[p.id] === undefined) ?? null;

export function responder(r, id, valor) {
  const p = PREGUNTAS.find((x) => x.id === id);
  if (!p || !delRol(r).includes(p)) return mal(`La pregunta "${id}" no corresponde a este recorrido.`);
  const sig = siguiente(r);
  if (r[id] === undefined && sig?.id !== id) return mal(`Antes falta responder "${sig.id}".`);
  if (SECRETO.test(valor)) return mal('Eso parece una clave. No la escribas aquí: no se guardó nada.');
  const v = p.validar(String(valor));
  if (!v.ok) return v;
  const respuestas = { ...r, [id]: v.valor };
  // Si cambia una respuesta, se borran las que dependían de ella.
  if (r[id] !== undefined && r[id] !== v.valor) {
    const borra = { 'figma-url': ['figma-conexion', 'figma-alcance'], 'repo-ruta': ['repo-framework', 'repo-pantalla', 'repo-prueba', 'repo-rama'] }[id] ?? [];
    for (const b of borra) delete respuestas[b];
  }
  return { ...v, respuestas };
}

// Qué haría el agente después. Es una propuesta: no ejecuta nada.
export function plan(r) {
  const pasos = [];
  const add = (quien, que, guia, cambia) => pasos.push({ quien, que, guia, cambia });
  if (r.sistema === 'nuevo') add('ambos', 'Dar de alta el cliente nuevo: nombre, color y letra.', 'ds-onboard', 'los archivos del sistema');
  if (r.rol !== 'desarrollo') {
    if (r['figma-objetivo'] === 'traer') add('diseño', `Leer "${r['figma-alcance']}" y hacer un inventario de colores, letras y piezas.`, 'ds-figma-intake', 'nada en Figma');
    if (r['figma-objetivo'] === 'usar') add('diseño', `Llevar las piezas del sistema al archivo, para "${r['figma-alcance']}".`, 'ds-specs-to-figma', 'Figma, solo después de respaldo y permiso');
    if (r['figma-objetivo'] === 'comparar') add('diseño', `Comparar "${r['figma-alcance']}" con los contratos.`, 'ds-figma-to-specs', 'nada en Figma');
    if (r['figma-modos'] !== 'no') add('diseño', r['figma-modos'] === 'si' ? 'Revisar el contraste en claro y oscuro.' : 'Proponer el modo oscuro para que diseño lo apruebe.', 'ds-figma-intake', 'nada en Figma');
    add('diseño', `Mostrar el resultado a ${r['figma-aprueba']}.`, 'ds-figma-intake', 'nada');
  }
  if (r.rol !== 'diseno') {
    const repo = resumenRepo(r['repo-ruta']);
    add('desarrollo', `Revisar "${r['repo-pantalla']}" y anotar qué piezas del sistema sirven.`, 'ds-code-to-specs', 'nada en tu app');
    if (r['repo-objetivo'] === 'conectar') {
      if (!repo.git || repo.pendientes) add('desarrollo', repo.git ? `Guardar primero los ${repo.pendientes} cambio(s) pendientes de tu app.` : 'Hacer un respaldo de tu app: no usa git.', '', 'lo decides tú');
      if (r['repo-rama'] === 'no') add('desarrollo', 'Parar: sin permiso para trabajar aparte, solo se entrega la revisión.', '', 'nada');
      else {
        add('desarrollo', `Copiar las piezas para ${r['repo-framework']} en ${repo.git ? 'una rama nueva' : 'una copia de tu app'}.`, 'ds-add-framework', 'tu app, solo con tu permiso');
        add('desarrollo', `Comprobar con: ${r['repo-prueba']}`, '', 'depende del comando');
      }
    }
    add('desarrollo', `Mostrar el resultado a ${r['repo-aprueba']}.`, '', 'nada');
  }
  return pasos;
}

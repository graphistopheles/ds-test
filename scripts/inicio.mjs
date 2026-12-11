// Asistente de inicio. Lo lee el agente (o una persona en la terminal).
//   npm run inicio                                → estado y siguiente pregunta
//   npm run inicio -- --json                      → lo mismo, para el agente
//   node scripts/inicio.mjs --responder <id> "<valor>"  → revisa y guarda una respuesta
//   node scripts/inicio.mjs --reiniciar                 → empieza de nuevo
// Solo escribe .ds-inicio.json (no se versiona). No toca Figma ni el código de la app.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib/specs.mjs';
import { delRol, siguiente, responder, plan } from './lib/inicio.mjs';

const FILE = process.env.DS_INICIO_FILE ?? path.join(ROOT, '.ds-inicio.json');
const argv = process.argv.slice(2);
const json = argv.includes('--json');
const fin = (o, t, c = 0) => { console.log(json ? JSON.stringify(o, null, 2) : t); process.exit(c); };

let r = {};
if (argv.includes('--reiniciar')) fs.rmSync(FILE, { force: true });
else if (fs.existsSync(FILE)) {
  try { r = JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch { fin({ error: 'archivo ilegible' }, '✖ .ds-inicio.json no se puede leer. Empieza de nuevo con: node scripts/inicio.mjs --reiniciar', 1); }
}

let nota = '';
const i = argv.indexOf('--responder');
if (i >= 0) {
  const [id, valor] = [argv[i + 1], argv[i + 2]];
  if (!id || valor === undefined || valor.startsWith('--')) fin({ error: 'faltan datos' }, '✖ Usa: node scripts/inicio.mjs --responder <id> "<valor>"', 1);
  const x = responder(r, id, valor);
  if (!x.ok) fin({ error: x.error, pregunta: id }, `✖ ${x.error}`, 1);
  r = x.respuestas; nota = x.nota;
  fs.writeFileSync(FILE, `${JSON.stringify(r, null, 2)}\n`);
}

const p = siguiente(r);
const todas = delRol(r);
const hechas = todas.filter((q) => r[q.id] !== undefined).length;
if (p) {
  const recomendada = p.sugerir?.(r) ?? p.recomendada;
  const { id, pregunta, porque, opciones, antes, despues } = p;
  const anterior = argv.includes('--responder') ? todas.find((q) => q.id === argv[i + 1])?.despues : undefined;
  fin({ estado: 'preguntando', hechas, total: r.rol ? todas.length : null, nota, hacerAhora: anterior, siguiente: { id, pregunta, porque, opciones, recomendada, antes, despues } },
    [nota && `✔ ${nota}`, anterior && `→ Agente: ${anterior}`, `\n${r.rol ? `Pregunta ${hechas + 1} de ${todas.length}` : 'Primera pregunta'}\n${pregunta}`, `  Por qué: ${porque}`, opciones && `  Opciones: ${opciones.map((o) => (o === recomendada ? `${o} (recomendada)` : o)).join(' · ')}`, !opciones && recomendada && `  Sugerencia: ${recomendada}`, antes && `  → Agente: ${antes}`, `  Responder: node scripts/inicio.mjs --responder ${id} "…"`].filter(Boolean).join('\n'));
}
const pasos = plan(r);
fin({ estado: 'listo', respuestas: r, plan: pasos, siguiente: 'Mostrar el plan y esperar la aprobación de la persona.' },
  `${nota ? `✔ ${nota}\n` : ''}✔ Preguntas completas. Plan propuesto (todavía no se hizo nada):\n${pasos.map((s, n) => `  ${n + 1}. [${s.quien}] ${s.que}\n     Cambia: ${s.cambia}${s.guia ? ` · Guía: ${s.guia}` : ''}`).join('\n')}\n\n¿Apruebas el plan?`);

// GENERADO desde specs/components/note.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Explica en una frase el estado o la regla de la vista que el usuario tiene delante, sin pedirle una acción. */
export const noteMeta = {"name":"Note","version":"0.1.0","status":"proposed","level":"atom","block":"ds-note","spec":"specs/components/note.spec.json","requirements":["specs/requirements/general.md","specs/requirements/note.a11y.md"],"figma":"Note"};
export const noteDefaults = {};
export const noteParts = ["root"];
export const noteModifiers = [];
export const noteValues = {};
export const noteSlots = {"text":{"required":true,"description":"Una frase en sentence case. Si pide una acción o avisa de un error, no es una Note."}};
export const noteExamples = [
  {
    "name": "Estado de la vista",
    "props": {},
    "content": {
      "text": "Facturas generadas automáticamente el lunes 19/10 a las 10:43"
    }
  },
  {
    "name": "Regla",
    "props": {},
    "content": {
      "text": "Crear requiere aprobación · pausar no"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function note(props = {}) {
  return classes('ds-note', noteParts, noteModifiers, noteDefaults, props, noteValues);
}

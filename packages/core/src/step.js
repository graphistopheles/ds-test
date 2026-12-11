// GENERADO desde specs/components/step.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Muestra un paso de un proceso y si está hecho, en curso o pendiente. */
export const stepMeta = {"name":"Step","version":"1.0.0","status":"stable","level":"atom","block":"ds-step","spec":"specs/components/step.spec.json","requirements":["specs/requirements/general.md","specs/requirements/stepper.a11y.md"],"figma":"Step"};
export const stepDefaults = {"state":"todo","first":false,"last":false};
export const stepParts = ["root","track","lineStart","marker","icon","lineEnd","label","status"];
export const stepModifiers = ["state","first","last"];
export const stepValues = {"state":["done","current","todo"],"first":["true","false"],"last":["true","false"]};
export const stepSlots = {"label":{"required":true,"description":"Una o dos palabras."}};
export const stepExamples = [
  {
    "name": "Hecho",
    "props": {
      "state": "done",
      "first": true
    },
    "content": {
      "label": "Solicitado"
    }
  },
  {
    "name": "En curso",
    "props": {
      "state": "current"
    },
    "content": {
      "label": "En revisión"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function step(props = {}) {
  return classes('ds-step', stepParts, stepModifiers, stepDefaults, props, stepValues);
}

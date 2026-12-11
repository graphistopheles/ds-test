// GENERADO desde specs/components/progressbar.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Muestra en una barra cuánto de un total representa un dato. */
export const progressBarMeta = {"name":"ProgressBar","version":"1.0.0","status":"stable","level":"atom","block":"ds-progress-bar","spec":"specs/components/progressbar.spec.json","requirements":["specs/requirements/general.md","specs/requirements/progressbar.a11y.md"],"figma":"ProgressBar"};
export const progressBarDefaults = {"max":"100"};
export const progressBarParts = ["root","track","fill","labels","startText","endText"];
export const progressBarModifiers = [];
export const progressBarValues = {};
export const progressBarSlots = {"startText":{"required":true,"description":"Texto visible con el dato (\"Puesto 12\"). Si el dato no está completo aquí, se completa en endText."},"endText":{"required":false,"description":"Texto visible del final, por ejemplo la meta."}};
export const progressBarExamples = [
  {
    "name": "Con meta",
    "props": {
      "value": "328",
      "max": "340",
      "label": "Puesto 12 de 340"
    },
    "content": {
      "startText": "Puesto 12",
      "endText": "de 340"
    }
  },
  {
    "name": "Porcentaje",
    "props": {
      "value": "45",
      "label": "45 % de la meta"
    },
    "content": {
      "startText": "45 % de la meta"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function progressBar(props = {}) {
  return classes('ds-progress-bar', progressBarParts, progressBarModifiers, progressBarDefaults, props, progressBarValues);
}

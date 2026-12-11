// GENERADO desde specs/components/progressring.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Muestra en un anillo cuánto de un total representa un dato, con el valor en el centro. */
export const progressRingMeta = {"name":"ProgressRing","version":"1.0.0","status":"stable","level":"atom","block":"ds-progress-ring","spec":"specs/components/progressring.spec.json","requirements":["specs/requirements/general.md","specs/requirements/progressring.a11y.md"],"figma":"ProgressRing"};
export const progressRingDefaults = {"max":"100"};
export const progressRingParts = ["root","drawing","track","fill","valueText"];
export const progressRingModifiers = [];
export const progressRingValues = {};
export const progressRingSlots = {"valueText":{"required":true,"description":"Valor visible en el centro, muy corto (\"12°\")."}};
export const progressRingExamples = [
  {
    "name": "Puesto",
    "props": {
      "value": "328",
      "max": "340",
      "label": "Puesto 12 de 340"
    },
    "content": {
      "valueText": "12°"
    }
  },
  {
    "name": "Porcentaje",
    "props": {
      "value": "45",
      "label": "45 % de la meta"
    },
    "content": {
      "valueText": "45 %"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function progressRing(props = {}) {
  return classes('ds-progress-ring', progressRingParts, progressRingModifiers, progressRingDefaults, props, progressRingValues);
}

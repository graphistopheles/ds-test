// GENERADO desde specs/components/segmentoption.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Opción de un control segmentado que muestra si es la elegida. */
export const segmentOptionMeta = {"name":"SegmentOption","version":"1.0.0","status":"stable","level":"atom","block":"ds-segment-option","spec":"specs/components/segmentoption.spec.json","requirements":["specs/requirements/general.md","specs/requirements/segmentedcontrol.a11y.md"],"figma":"SegmentOption"};
export const segmentOptionDefaults = {"selected":false};
export const segmentOptionParts = ["root"];
export const segmentOptionModifiers = ["selected"];
export const segmentOptionValues = {"selected":["true","false"]};
export const segmentOptionSlots = {"label":{"required":true,"description":"1 o 2 palabras, sentence case."}};
export const segmentOptionExamples = [
  {
    "name": "Elegida",
    "props": {
      "selected": true
    },
    "content": {
      "label": "Semana"
    }
  },
  {
    "name": "Sin elegir",
    "props": {},
    "content": {
      "label": "Mes"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function segmentOption(props = {}) {
  return classes('ds-segment-option', segmentOptionParts, segmentOptionModifiers, segmentOptionDefaults, props, segmentOptionValues);
}

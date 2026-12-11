// GENERADO desde specs/components/segmentedcontrol.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Cambia entre 2 o 3 formas de ver los mismos datos sin salir de la vista. */
export const segmentedControlMeta = {"name":"SegmentedControl","version":"1.0.0","status":"stable","level":"molecule","block":"ds-segmented-control","spec":"specs/components/segmentedcontrol.spec.json","requirements":["specs/requirements/general.md","specs/requirements/segmentedcontrol.a11y.md"],"figma":"SegmentedControl"};
export const segmentedControlDefaults = {};
export const segmentedControlParts = ["root"];
export const segmentedControlModifiers = [];
export const segmentedControlValues = {};
export const segmentedControlSlots = {"items":{"required":true,"description":"2 o 3 opciones: [{ label, value, selected }]. Exactamente una con selected."}};
export const segmentedControlExamples = [
  {
    "name": "Tres opciones",
    "props": {},
    "content": {
      "items": "Hoy*, Semana, Mes"
    }
  },
  {
    "name": "Dos opciones",
    "props": {},
    "content": {
      "items": "Día, Acumulado*"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function segmentedControl(props = {}) {
  return classes('ds-segmented-control', segmentedControlParts, segmentedControlModifiers, segmentedControlDefaults, props, segmentedControlValues);
}

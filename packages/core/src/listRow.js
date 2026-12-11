// GENERADO desde specs/components/listrow.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Muestra un dato con su nombre en una fila y, si hay detalle, lleva a él. */
export const listRowMeta = {"name":"ListRow","version":"1.0.0","status":"stable","level":"molecule","block":"ds-list-row","spec":"specs/components/listrow.spec.json","requirements":["specs/requirements/general.md","specs/requirements/listrow.a11y.md"],"figma":"ListRow"};
export const listRowDefaults = {};
export const listRowParts = ["root","label","value","trailing","arrow"];
export const listRowModifiers = [];
export const listRowValues = {};
export const listRowSlots = {"label":{"required":true,"description":"Qué es el dato, en sentence case."},"value":{"required":false,"description":"El dato en texto."},"trailing":{"required":false,"description":"Un Badge u otro elemento no interactivo, en vez de value."}};
export const listRowExamples = [
  {
    "name": "Dato",
    "props": {},
    "content": {
      "label": "Saldo de la semana",
      "value": "$48.200"
    }
  },
  {
    "name": "Enlace",
    "props": {
      "href": "#licencia"
    },
    "content": {
      "label": "Licencia de conducir",
      "value": "Vigente"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function listRow(props = {}) {
  return classes('ds-list-row', listRowParts, listRowModifiers, listRowDefaults, props, listRowValues);
}

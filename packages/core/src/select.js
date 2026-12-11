// GENERADO desde specs/components/select.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Permite elegir un valor de una lista cerrada con etiqueta visible y mensaje de ayuda o error. */
export const selectMeta = {"name":"Select","version":"0.1.0","status":"proposed","level":"molecule","block":"ds-select","spec":"specs/components/select.spec.json","requirements":["specs/requirements/general.md","specs/requirements/select.a11y.md"],"figma":"Select"};
export const selectDefaults = {"size":"md","invalid":false,"required":false,"disabled":false};
export const selectParts = ["root","label","field","control","chevron","helper"];
export const selectModifiers = ["size","invalid"];
export const selectValues = {"size":["sm","md"],"invalid":["true","false"]};
export const selectSlots = {"options":{"required":true,"description":"Opciones de la lista (<option>). Selección única: la multiselección es otro componente."}};
export const selectExamples = [
  {
    "name": "Filtro de período",
    "props": {
      "label": "Período",
      "name": "periodo",
      "size": "sm"
    },
    "content": {
      "options": "Semana 19 – 25 octubre, Semana 12 – 18 octubre, Semana 5 – 11 octubre"
    }
  },
  {
    "name": "Error",
    "props": {
      "label": "Plan",
      "name": "plan",
      "invalid": true,
      "helper": "Elige un plan para calcular la factura"
    },
    "content": {
      "options": "Elige un plan, Full gas, Move Electric AM, Move Electric PM"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function select(props = {}) {
  return classes('ds-select', selectParts, selectModifiers, selectDefaults, props, selectValues);
}

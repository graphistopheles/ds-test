// GENERADO desde specs/components/checkbox.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Permite activar o desactivar una opción independiente, o seleccionar filas, con una etiqueta que dice qué se marca. */
export const checkboxMeta = {"name":"Checkbox","version":"0.1.1","status":"proposed","level":"atom","block":"ds-checkbox","spec":"specs/components/checkbox.spec.json","requirements":["specs/requirements/general.md","specs/requirements/checkbox.a11y.md"],"figma":"Checkbox"};
export const checkboxDefaults = {"checked":false,"indeterminate":false,"hideLabel":false,"disabled":false};
export const checkboxParts = ["root","box","control","mark","text"];
export const checkboxModifiers = ["indeterminate","hideLabel"];
export const checkboxValues = {"indeterminate":["true","false"],"hideLabel":["true","false"]};
export const checkboxSlots = {"label":{"required":true,"description":"Qué se marca, en sentence case. Con hideLabel sigue siendo obligatorio: es el nombre accesible."}};
export const checkboxExamples = [
  {
    "name": "Opción",
    "props": {
      "checked": true
    },
    "content": {
      "label": "Paga la primera cuota al día"
    }
  },
  {
    "name": "Seleccionar todo (parcial)",
    "props": {
      "indeterminate": true,
      "hideLabel": true
    },
    "content": {
      "label": "Seleccionar todas las facturas"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function checkbox(props = {}) {
  return classes('ds-checkbox', checkboxParts, checkboxModifiers, checkboxDefaults, props, checkboxValues);
}

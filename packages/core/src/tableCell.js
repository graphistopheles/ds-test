// GENERADO desde specs/components/tablecell.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Muestra el valor de un registro en una columna, alineado según su tipo. */
export const tableCellMeta = {"name":"TableCell","version":"0.1.0","status":"proposed","level":"atom","block":"ds-table-cell","spec":"specs/components/tablecell.spec.json","requirements":["specs/requirements/general.md","specs/requirements/table.a11y.md"],"figma":"TableCell"};
export const tableCellDefaults = {"align":"start"};
export const tableCellParts = ["root","content"];
export const tableCellModifiers = ["align"];
export const tableCellValues = {"align":["start","end"]};
export const tableCellSlots = {"content":{"required":true,"description":"Texto, Badge, Button o Checkbox."}};
export const tableCellExamples = [
  {
    "name": "Monto",
    "props": {
      "align": "end"
    },
    "content": {
      "content": "$ 1.240.000"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function tableCell(props = {}) {
  return classes('ds-table-cell', tableCellParts, tableCellModifiers, tableCellDefaults, props, tableCellValues);
}

// GENERADO desde specs/components/tableheadercell.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Nombra una columna y, si se puede ordenar, permite cambiar el orden y muestra el orden actual. */
export const tableHeaderCellMeta = {"name":"TableHeaderCell","version":"0.1.0","status":"proposed","level":"atom","block":"ds-table-header-cell","spec":"specs/components/tableheadercell.spec.json","requirements":["specs/requirements/general.md","specs/requirements/table.a11y.md"],"figma":"TableHeaderCell"};
export const tableHeaderCellDefaults = {"align":"start","sort":"off"};
export const tableHeaderCellParts = ["root","button","label","indicator"];
export const tableHeaderCellModifiers = ["align","sort"];
export const tableHeaderCellValues = {"align":["start","end"],"sort":["off","none","ascending","descending"]};
export const tableHeaderCellSlots = {"label":{"required":true,"description":""}};
export const tableHeaderCellExamples = [
  {
    "name": "Ordenable",
    "props": {
      "sort": "none"
    },
    "content": {
      "label": "Cliente"
    }
  },
  {
    "name": "Monto en orden descendente",
    "props": {
      "align": "end",
      "sort": "descending"
    },
    "content": {
      "label": "Líquido a pagar"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function tableHeaderCell(props = {}) {
  return classes('ds-table-header-cell', tableHeaderCellParts, tableHeaderCellModifiers, tableHeaderCellDefaults, props, tableHeaderCellValues);
}

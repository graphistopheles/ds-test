// GENERADO desde specs/components/table.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Presenta registros en filas y columnas para compararlos, ordenarlos y actuar sobre ellos. */
export const tableMeta = {"name":"Table","version":"0.1.0","status":"proposed","level":"organism","block":"ds-table","spec":"specs/components/table.spec.json","requirements":["specs/requirements/general.md","specs/requirements/table.a11y.md"],"figma":"Table"};
export const tableDefaults = {};
export const tableParts = ["root","table","head","body","row"];
export const tableModifiers = [];
export const tableValues = {};
export const tableSlots = {"columns":{"required":true,"description":"Fila de cabecera: TableHeaderCell."},"rows":{"required":true,"description":"Filas de datos: TableCell."}};
export const tableExamples = [
  {
    "name": "Facturas",
    "props": {
      "label": "Facturas por cliente"
    },
    "content": {
      "columns": "Cliente, Total>, Estado",
      "rows": "[Cliente A]; $ 000.000; Por revisar | [Cliente B]; $ 000.000; Aprobada"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function table(props = {}) {
  return classes('ds-table', tableParts, tableModifiers, tableDefaults, props, tableValues);
}

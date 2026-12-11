// GENERADO desde specs/components/breadcrumb.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Muestra dónde está la vista dentro de la jerarquía y permite volver a cualquier nivel anterior. */
export const breadcrumbMeta = {"name":"Breadcrumb","version":"0.1.0","status":"proposed","level":"molecule","block":"ds-breadcrumb","spec":"specs/components/breadcrumb.spec.json","requirements":["specs/requirements/general.md","specs/requirements/breadcrumb.a11y.md"],"figma":"Breadcrumb"};
export const breadcrumbDefaults = {};
export const breadcrumbParts = ["root","list","item","link","separator","current"];
export const breadcrumbModifiers = [];
export const breadcrumbValues = {};
export const breadcrumbSlots = {"items":{"required":true,"description":"Niveles de la ruta, del más general al actual: [{ label, href }]. El último es la vista actual y no lleva enlace."}};
export const breadcrumbExamples = [
  {
    "name": "Dos niveles",
    "props": {},
    "content": {
      "items": "Finanzas, Resumen"
    }
  },
  {
    "name": "Tres niveles",
    "props": {},
    "content": {
      "items": "Finanzas, Facturas y pagos, Detalle de factura"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function breadcrumb(props = {}) {
  return classes('ds-breadcrumb', breadcrumbParts, breadcrumbModifiers, breadcrumbDefaults, props, breadcrumbValues);
}

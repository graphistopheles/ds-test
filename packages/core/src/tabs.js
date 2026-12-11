// GENERADO desde specs/components/tabs.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Agrupa los enlaces a las vistas hermanas de una sección para cambiar entre ellas sin perder el contexto. */
export const tabsMeta = {"name":"Tabs","version":"0.1.0","status":"proposed","level":"molecule","block":"ds-tabs","spec":"specs/components/tabs.spec.json","requirements":["specs/requirements/general.md","specs/requirements/tabs.a11y.md"],"figma":"Tabs"};
export const tabsDefaults = {};
export const tabsParts = ["root","list"];
export const tabsModifiers = [];
export const tabsValues = {};
export const tabsSlots = {"items":{"required":true,"description":"Vistas de la sección: [{ label, href, current }]. Exactamente una con current."}};
export const tabsExamples = [
  {
    "name": "Finanzas",
    "props": {},
    "content": {
      "items": "Resumen*, Facturas y pagos, Reembolsos, Bonos, Aprobaciones"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function tabs(props = {}) {
  return classes('ds-tabs', tabsParts, tabsModifiers, tabsDefaults, props, tabsValues);
}

// GENERADO desde specs/components/tab.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Enlace a una vista hermana dentro de una sección, que marca cuál es la vista actual. */
export const tabMeta = {"name":"Tab","version":"0.1.0","status":"proposed","level":"atom","block":"ds-tab","spec":"specs/components/tab.spec.json","requirements":["specs/requirements/general.md","specs/requirements/tabs.a11y.md"],"figma":"Tab"};
export const tabDefaults = {"current":false};
export const tabParts = ["root"];
export const tabModifiers = ["current"];
export const tabValues = {"current":["true","false"]};
export const tabSlots = {"label":{"required":true,"description":"1 a 3 palabras, sentence case: el nombre de la vista."}};
export const tabExamples = [
  {
    "name": "Actual",
    "props": {
      "current": true,
      "href": "#resumen"
    },
    "content": {
      "label": "Resumen"
    }
  },
  {
    "name": "Otra vista",
    "props": {
      "href": "#bonos"
    },
    "content": {
      "label": "Bonos"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function tab(props = {}) {
  return classes('ds-tab', tabParts, tabModifiers, tabDefaults, props, tabValues);
}

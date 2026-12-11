// GENERADO desde specs/components/logo.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Muestra el logo de la marca con su dibujo y color fijos (specs/logo/logo.svg). */
export const logoMeta = {"name":"Logo","version":"1.0.0","status":"stable","level":"atom","block":"ds-logo","spec":"specs/components/logo.spec.json","requirements":["specs/requirements/general.md","specs/requirements/logo.a11y.md"],"figma":"Logo"};
export const logoDefaults = {"size":"md","label":"Marca"};
export const logoParts = ["root","image"];
export const logoModifiers = ["size"];
export const logoValues = {"size":["sm","md"]};
export const logoSlots = {};
export const logoExamples = [
  {
    "name": "Acceso",
    "props": {}
  },
  {
    "name": "Pequeño",
    "props": {
      "size": "sm"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function logo(props = {}) {
  return classes('ds-logo', logoParts, logoModifiers, logoDefaults, props, logoValues);
}

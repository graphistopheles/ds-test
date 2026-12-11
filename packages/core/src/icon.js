// GENERADO desde specs/components/icon.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Refuerza con un dibujo una acción, una sección o un estado que el texto ya dice. */
export const iconMeta = {"name":"Icon","version":"1.0.0","status":"stable","level":"atom","block":"ds-icon","spec":"specs/components/icon.spec.json","requirements":["specs/requirements/general.md","specs/requirements/icon.a11y.md"],"figma":"Icon"};
export const iconDefaults = {"size":"md"};
export const iconParts = ["root","glyph"];
export const iconModifiers = ["size"];
export const iconValues = {"size":["sm","md","lg"]};
export const iconSlots = {};
export const iconExamples = [
  {
    "name": "Decorativo",
    "props": {
      "name": "home"
    }
  },
  {
    "name": "Con nombre",
    "props": {
      "name": "warning",
      "size": "lg",
      "label": "Advertencia"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function icon(props = {}) {
  return classes('ds-icon', iconParts, iconModifiers, iconDefaults, props, iconValues);
}

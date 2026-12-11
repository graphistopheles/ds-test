// GENERADO desde specs/components/avatar.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Identifica a una persona con sus iniciales. */
export const avatarMeta = {"name":"Avatar","version":"1.0.0","status":"stable","level":"atom","block":"ds-avatar","spec":"specs/components/avatar.spec.json","requirements":["specs/requirements/general.md","specs/requirements/avatar.a11y.md"],"figma":"Avatar"};
export const avatarDefaults = {"size":"sm"};
export const avatarParts = ["root","initials"];
export const avatarModifiers = ["size"];
export const avatarValues = {"size":["sm","md","lg"]};
export const avatarSlots = {"initials":{"required":true,"description":"Una o dos letras."}};
export const avatarExamples = [
  {
    "name": "Pequeño",
    "props": {
      "name": "Juan Soto"
    },
    "content": {
      "initials": "JS"
    }
  },
  {
    "name": "Grande",
    "props": {
      "size": "lg",
      "name": "Ana Rojas"
    },
    "content": {
      "initials": "AR"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function avatar(props = {}) {
  return classes('ds-avatar', avatarParts, avatarModifiers, avatarDefaults, props, avatarValues);
}

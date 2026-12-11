// GENERADO desde specs/components/button.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Dispara una acción o navega a un destino con una etiqueta de verbo clara. */
export const buttonMeta = {"name":"Button","version":"1.1.0","status":"stable","level":"atom","block":"ds-button","spec":"specs/components/button.spec.json","requirements":["specs/requirements/general.md","specs/requirements/button.a11y.md"],"figma":"Button"};
export const buttonDefaults = {"variant":"primary","size":"md","brand":false,"disabled":false,"type":"button"};
export const buttonParts = ["root","label","icon"];
export const buttonModifiers = ["variant","brand","size"];
export const buttonValues = {"variant":["primary","secondary","outline","ghost","destructive"],"brand":["true","false"],"size":["sm","md","lg"]};
export const buttonSlots = {"label":{"required":true,"description":"Verbo en sentence case, sin punto final."},"icon":{"required":false,"description":"Icono opcional a la derecha."}};
export const buttonExamples = [
  {
    "name": "CTA principal del hero",
    "props": {
      "variant": "primary",
      "size": "lg"
    },
    "content": {
      "label": "Explorar el sistema"
    }
  },
  {
    "name": "Acción secundaria",
    "props": {
      "variant": "outline",
      "size": "lg"
    },
    "content": {
      "label": "Ver en GitHub"
    }
  },
  {
    "name": "Acción destructiva",
    "props": {
      "variant": "destructive"
    },
    "content": {
      "label": "Eliminar"
    }
  },
  {
    "name": "Acción de marca",
    "props": {
      "variant": "primary",
      "brand": true,
      "size": "lg"
    },
    "content": {
      "label": "Ingresar"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function button(props = {}) {
  return classes('ds-button', buttonParts, buttonModifiers, buttonDefaults, props, buttonValues);
}

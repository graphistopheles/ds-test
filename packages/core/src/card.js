// GENERADO desde specs/components/card.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Agrupa contenido relacionado sobre una superficie delimitada para escanearlo como una unidad. */
export const cardMeta = {"name":"Card","version":"1.3.0","status":"stable","level":"molecule","block":"ds-card","spec":"specs/components/card.spec.json","requirements":["specs/requirements/general.md","specs/requirements/card.a11y.md"],"figma":"Card"};
export const cardDefaults = {"padding":"lg","size":"md","width":"auto","interactive":false,"selected":false};
export const cardParts = ["root","eyebrow","title","description","footer"];
export const cardModifiers = ["padding","size","width","interactive","selected"];
export const cardValues = {"padding":["md","comfortable","lg"],"size":["sm","md"],"width":["auto","full"],"interactive":["true","false"],"selected":["true","false"]};
export const cardSlots = {"eyebrow":{"required":false,"description":"Badge o metadato superior."},"title":{"required":true,"description":""},"description":{"required":false,"description":""},"body":{"required":false,"description":"Contenido libre del panel (formulario, lista, tabla). No se pinta en una card interactiva."},"footer":{"required":false,"description":""}};
export const cardExamples = [
  {
    "name": "Feature",
    "props": {
      "padding": "lg"
    },
    "content": {
      "title": "Tokens en 3 capas",
      "description": "Primitivos, semánticos y de componente."
    }
  },
  {
    "name": "Panel",
    "props": {
      "padding": "comfortable",
      "size": "sm"
    },
    "content": {
      "title": "Fechas",
      "description": "Se aplican a todas las cuotas."
    }
  },
  {
    "name": "Seleccionada",
    "props": {
      "selected": true
    },
    "content": {
      "title": "Semana actual",
      "description": "06 al 12 de mayo"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function card(props = {}) {
  return classes('ds-card', cardParts, cardModifiers, cardDefaults, props, cardValues);
}

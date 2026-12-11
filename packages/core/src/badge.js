// GENERADO desde specs/components/badge.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Etiqueta breve y no interactiva que comunica estado (feedback) o clasificación (categoría). */
export const badgeMeta = {"name":"Badge","version":"1.2.0","status":"stable","level":"atom","block":"ds-badge","spec":"specs/components/badge.spec.json","requirements":["specs/requirements/general.md","specs/requirements/badge.a11y.md"],"figma":"Badge"};
export const badgeDefaults = {"tone":"neutral","category":"orange","emphasis":"subtle","dot":false};
export const badgeParts = ["root","indicator"];
export const badgeModifiers = ["tone","emphasis","category"];
export const badgeValues = {"tone":["neutral","success","warning","info","error","category","brand"],"emphasis":["subtle","solid"],"category":["orange","cyan","yellow","blue","teal","amber","pink"]};
export const badgeSlots = {"label":{"required":true,"description":"1 a 3 palabras, sentence case."}};
export const badgeExamples = [
  {
    "name": "Categoría",
    "props": {
      "tone": "category",
      "category": "blue"
    },
    "content": {
      "label": "Investigación"
    }
  },
  {
    "name": "Estado correcto",
    "props": {
      "tone": "success",
      "emphasis": "solid"
    },
    "content": {
      "label": "Publicado"
    }
  },
  {
    "name": "Estado en revisión",
    "props": {
      "tone": "warning",
      "dot": true
    },
    "content": {
      "label": "Por revisar"
    }
  },
  {
    "name": "Proceso en curso",
    "props": {
      "tone": "info",
      "dot": true
    },
    "content": {
      "label": "Calculando"
    }
  },
  {
    "name": "Marca",
    "props": {
      "tone": "brand"
    },
    "content": {
      "label": "Nuevo"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function badge(props = {}) {
  return classes('ds-badge', badgeParts, badgeModifiers, badgeDefaults, props, badgeValues);
}

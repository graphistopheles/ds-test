// GENERADO desde specs/components/sectiontitle.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Titula un bloque de la pantalla y ofrece, si existe, el enlace al detalle. */
export const sectionTitleMeta = {"name":"SectionTitle","version":"1.0.0","status":"stable","level":"molecule","block":"ds-section-title","spec":"specs/components/sectiontitle.spec.json","requirements":["specs/requirements/general.md","specs/requirements/sectiontitle.a11y.md"],"figma":"SectionTitle"};
export const sectionTitleDefaults = {"level":"h2"};
export const sectionTitleParts = ["root","title","action"];
export const sectionTitleModifiers = [];
export const sectionTitleValues = {};
export const sectionTitleSlots = {"title":{"required":true,"description":"Sentence case, sin punto final."}};
export const sectionTitleExamples = [
  {
    "name": "Con enlace",
    "props": {
      "level": "h3",
      "actionLabel": "Ver todo",
      "actionHref": "#resumen"
    },
    "content": {
      "title": "Resumen del día"
    }
  },
  {
    "name": "Solo título",
    "props": {
      "level": "h3"
    },
    "content": {
      "title": "Próximas tareas"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function sectionTitle(props = {}) {
  return classes('ds-section-title', sectionTitleParts, sectionTitleModifiers, sectionTitleDefaults, props, sectionTitleValues);
}

// GENERADO desde specs/components/notice.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Explica algo importante de la pantalla con un título y una frase. */
export const noticeMeta = {"name":"Notice","version":"1.0.0","status":"stable","level":"molecule","block":"ds-notice","spec":"specs/components/notice.spec.json","requirements":["specs/requirements/general.md","specs/requirements/notice.a11y.md"],"figma":"Notice"};
export const noticeDefaults = {};
export const noticeParts = ["root","title","body"];
export const noticeModifiers = [];
export const noticeValues = {};
export const noticeSlots = {"title":{"required":true,"description":"De qué trata, en sentence case."},"body":{"required":true,"description":"Una o dos frases."}};
export const noticeExamples = [
  {
    "name": "Información",
    "props": {},
    "content": {
      "title": "Actualización de ingresos",
      "body": "Tus ingresos se actualizan cada 24 horas."
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function notice(props = {}) {
  return classes('ds-notice', noticeParts, noticeModifiers, noticeDefaults, props, noticeValues);
}

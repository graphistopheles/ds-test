// GENERADO desde specs/components/screenheader.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Titula una pantalla de la app móvil y permite volver a la anterior. */
export const screenHeaderMeta = {"name":"ScreenHeader","version":"1.0.0","status":"stable","level":"molecule","block":"ds-screen-header","spec":"specs/components/screenheader.spec.json","requirements":["specs/requirements/general.md","specs/requirements/screenheader.a11y.md"],"figma":"ScreenHeader"};
export const screenHeaderDefaults = {"backLabel":"Volver"};
export const screenHeaderParts = ["root","back","backIcon","title","action"];
export const screenHeaderModifiers = [];
export const screenHeaderValues = {};
export const screenHeaderSlots = {"title":{"required":true,"description":"Título de la pantalla, sentence case."},"action":{"required":false,"description":"Un solo botón de icono con nombre accesible."}};
export const screenHeaderExamples = [
  {
    "name": "Con volver",
    "props": {
      "backHref": "#inicio"
    },
    "content": {
      "title": "Notificaciones"
    }
  },
  {
    "name": "Solo título",
    "props": {},
    "content": {
      "title": "Perfil"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function screenHeader(props = {}) {
  return classes('ds-screen-header', screenHeaderParts, screenHeaderModifiers, screenHeaderDefaults, props, screenHeaderValues);
}

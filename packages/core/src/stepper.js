// GENERADO desde specs/components/stepper.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Muestra en qué paso de un proceso está la persona. */
export const stepperMeta = {"name":"Stepper","version":"1.0.0","status":"stable","level":"molecule","block":"ds-stepper","spec":"specs/components/stepper.spec.json","requirements":["specs/requirements/general.md","specs/requirements/stepper.a11y.md"],"figma":"Stepper"};
export const stepperDefaults = {};
export const stepperParts = ["root"];
export const stepperModifiers = [];
export const stepperValues = {};
export const stepperSlots = {"items":{"required":true,"description":"Nombres de los pasos, entre tres y cinco."}};
export const stepperExamples = [
  {
    "name": "Solicitud",
    "props": {
      "current": "3"
    },
    "content": {
      "items": "Solicitado, En revisión, Aprobado, Pagado"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function stepper(props = {}) {
  return classes('ds-stepper', stepperParts, stepperModifiers, stepperDefaults, props, stepperValues);
}

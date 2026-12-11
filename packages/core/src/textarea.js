// GENERADO desde specs/components/textarea.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Permite escribir un texto de varias líneas. */
export const textareaMeta = {"name":"Textarea","version":"1.0.1","status":"stable","level":"atom","block":"ds-textarea","spec":"specs/components/textarea.spec.json","requirements":["specs/requirements/general.md","specs/requirements/textarea.a11y.md"],"figma":"Textarea"};
export const textareaDefaults = {"invalid":false,"required":false,"disabled":false};
export const textareaParts = ["root","label","field","control","footer","helper","counter"];
export const textareaModifiers = ["invalid"];
export const textareaValues = {"invalid":["true","false"]};
export const textareaSlots = {"counter":{"required":false,"description":"Caracteres usados (\"12/200\"). Lo actualiza la app."}};
export const textareaExamples = [
  {
    "name": "Comentarios",
    "props": {
      "label": "Comentarios",
      "name": "comentarios",
      "maxlength": "200",
      "helper": "Cuéntanos qué pasó"
    },
    "content": {
      "counter": "0/200"
    }
  },
  {
    "name": "Error",
    "props": {
      "label": "Comentarios",
      "name": "comentarios",
      "invalid": true,
      "helper": "Escribe al menos una frase"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function textarea(props = {}) {
  return classes('ds-textarea', textareaParts, textareaModifiers, textareaDefaults, props, textareaValues);
}

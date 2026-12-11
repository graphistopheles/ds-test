// GENERADO desde specs/components/stepper.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const stepperNative = {
  "parts": [
    "root"
  ],
  "defaults": {},
  "base": {
    "default": {
      "root": {
        "layout": {
          "display": "flex",
          "width": "full"
        }
      }
    },
    "states": {}
  },
  "variants": {},
  "compounds": []
};

/** Muestra en qué paso de un proceso está la persona. */
export function stepperStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(stepperNative, props, interaction, theme);
}

// GENERADO desde specs/components/progressring.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const progressRingNative = {
  "parts": [
    "root",
    "drawing",
    "track",
    "fill",
    "valueText"
  ],
  "defaults": {
    "max": "100"
  },
  "base": {
    "default": {
      "root": {
        "size": "size.data.ring",
        "layout": {
          "display": "flex",
          "position": "relative"
        }
      },
      "drawing": {
        "size": "size.data.ring",
        "layout": {
          "display": "block"
        }
      },
      "track": {
        "color": "color.data.track"
      },
      "fill": {
        "color": "color.data.accent"
      },
      "valueText": {
        "color": "color.text.primary",
        "typography": "typography.heading-h4",
        "layout": {
          "display": "flex",
          "align": "center",
          "justify": "center",
          "overlay": true
        }
      }
    },
    "states": {}
  },
  "variants": {},
  "compounds": []
};

/** Muestra en un anillo cuánto de un total representa un dato, con el valor en el centro. */
export function progressRingStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(progressRingNative, props, interaction, theme);
}

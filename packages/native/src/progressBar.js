// GENERADO desde specs/components/progressbar.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const progressBarNative = {
  "parts": [
    "root",
    "track",
    "fill",
    "labels",
    "startText",
    "endText"
  ],
  "defaults": {
    "max": "100"
  },
  "base": {
    "default": {
      "root": {
        "gap": "space.stack.xs",
        "layout": {
          "display": "flex",
          "direction": "column",
          "width": "full"
        }
      },
      "track": {
        "background": "color.data.track",
        "radius": "radius.pill",
        "layout": {
          "overflow": "hidden",
          "width": "full"
        }
      },
      "fill": {
        "background": "color.data.accent",
        "radius": "radius.pill",
        "padding-block": "space.inset.xs"
      },
      "labels": {
        "gap": "space.inline.sm",
        "layout": {
          "display": "flex",
          "justify": "between"
        }
      },
      "startText": {
        "color": "color.text.primary",
        "typography": "typography.caption-1"
      },
      "endText": {
        "color": "color.text.secondary",
        "typography": "typography.caption-1",
        "layout": {
          "textAlign": "end"
        }
      }
    },
    "states": {}
  },
  "variants": {},
  "compounds": []
};

/** Muestra en una barra cuánto de un total representa un dato. */
export function progressBarStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(progressBarNative, props, interaction, theme);
}

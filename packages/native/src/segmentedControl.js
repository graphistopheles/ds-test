// GENERADO desde specs/components/segmentedcontrol.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const segmentedControlNative = {
  "parts": [
    "root"
  ],
  "defaults": {},
  "base": {
    "default": {
      "root": {
        "background": "color.bg.fill-muted",
        "radius": "radius.surface",
        "padding": "space.inset.xs",
        "gap": "space.inline.xs",
        "layout": {
          "display": "flex",
          "align": "stretch",
          "width": "full"
        }
      }
    },
    "states": {}
  },
  "variants": {},
  "compounds": []
};

/** Cambia entre 2 o 3 formas de ver los mismos datos sin salir de la vista. */
export function segmentedControlStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(segmentedControlNative, props, interaction, theme);
}

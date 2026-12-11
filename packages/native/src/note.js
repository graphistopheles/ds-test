// GENERADO desde specs/components/note.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const noteNative = {
  "parts": [
    "root"
  ],
  "defaults": {},
  "base": {
    "default": {
      "root": {
        "background": "color.bg.surface-secondary",
        "border-color": "color.border.subtle",
        "border-width": "border-width.default",
        "radius": "radius.tag",
        "padding-inline": "space.inset.sm",
        "padding-block": "space.inset.xs",
        "typography": "typography.body-5",
        "color": "color.text.secondary",
        "layout": {
          "display": "inline-flex",
          "align": "center",
          "width": "fit"
        }
      }
    },
    "states": {}
  },
  "variants": {},
  "compounds": []
};

/** Explica en una frase el estado o la regla de la vista que el usuario tiene delante, sin pedirle una acción. */
export function noteStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(noteNative, props, interaction, theme);
}

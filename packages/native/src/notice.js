// GENERADO desde specs/components/notice.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const noticeNative = {
  "parts": [
    "root",
    "title",
    "body"
  ],
  "defaults": {},
  "base": {
    "default": {
      "root": {
        "background": "color.bg.brand-subtle",
        "radius": "radius.surface",
        "padding-block": "space.inset.md",
        "padding-inline": "space.inset.lg",
        "gap": "space.stack.xs",
        "layout": {
          "display": "flex",
          "direction": "column",
          "width": "full"
        }
      },
      "title": {
        "color": "color.text.primary",
        "typography": "typography.heading-h6"
      },
      "body": {
        "color": "color.text.secondary",
        "typography": "typography.body-4"
      }
    },
    "states": {}
  },
  "variants": {},
  "compounds": []
};

/** Explica algo importante de la pantalla con un título y una frase. */
export function noticeStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(noticeNative, props, interaction, theme);
}

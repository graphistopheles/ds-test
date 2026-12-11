// GENERADO desde specs/components/screenheader.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const screenHeaderNative = {
  "parts": [
    "root",
    "back",
    "backIcon",
    "title",
    "action"
  ],
  "defaults": {
    "backLabel": "Volver"
  },
  "base": {
    "default": {
      "root": {
        "background": "color.bg.surface-subtle",
        "padding-block": "space.inset.xs",
        "padding-inline": "space.inset.xs",
        "gap": "space.inline.xs",
        "layout": {
          "display": "flex",
          "align": "center",
          "width": "full"
        }
      },
      "back": {
        "min-height": "size.interactive.lg",
        "padding-inline": "space.inset.compact",
        "radius": "radius.interactive",
        "color": "color.text.primary",
        "layout": {
          "display": "inline-flex",
          "align": "center",
          "cursor": "pointer"
        }
      },
      "backIcon": {
        "size": "size.icon.lg",
        "layout": {
          "display": "inline-flex"
        }
      },
      "title": {
        "color": "color.text.primary",
        "typography": "typography.heading-h6",
        "padding-inline": "space.inset.compact",
        "padding-block": "space.inset.compact",
        "layout": {
          "width": "full"
        }
      },
      "action": {
        "layout": {
          "display": "inline-flex"
        }
      }
    },
    "states": {
      "focus-visible": {
        "back": {
          "outline-color": "color.border.focus",
          "outline-width": "border-width.focus",
          "layout": {
            "outline": "solid"
          }
        }
      }
    }
  },
  "variants": {},
  "compounds": []
};

/** Titula una pantalla de la app móvil y permite volver a la anterior. */
export function screenHeaderStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(screenHeaderNative, props, interaction, theme);
}

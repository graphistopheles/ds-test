// GENERADO desde specs/components/breadcrumb.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const breadcrumbNative = {
  "parts": [
    "root",
    "list",
    "item",
    "link",
    "separator",
    "current"
  ],
  "defaults": {},
  "base": {
    "default": {
      "root": {},
      "list": {
        "gap": "space.inline.xs",
        "typography": "typography.overline-1",
        "color": "color.text.secondary",
        "layout": {
          "display": "flex",
          "align": "center",
          "wrap": true
        }
      },
      "item": {
        "gap": "space.inline.xs",
        "layout": {
          "display": "inline-flex",
          "align": "center"
        }
      },
      "link": {
        "color": "color.text.secondary",
        "radius": "radius.tag",
        "layout": {
          "transition": "colors",
          "cursor": "pointer"
        }
      },
      "separator": {
        "color": "color.text.tertiary"
      },
      "current": {
        "color": "color.text.secondary"
      }
    },
    "states": {
      "hover": {
        "link": {
          "color": "color.text.primary"
        }
      },
      "focus-visible": {
        "link": {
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

/** Muestra dónde está la vista dentro de la jerarquía y permite volver a cualquier nivel anterior. */
export function breadcrumbStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(breadcrumbNative, props, interaction, theme);
}

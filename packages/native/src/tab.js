// GENERADO desde specs/components/tab.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const tabNative = {
  "parts": [
    "root"
  ],
  "defaults": {
    "current": false
  },
  "base": {
    "default": {
      "root": {
        "height": "size.interactive.md",
        "padding-inline": "space.inset.xs",
        "radius": "radius.tag",
        "layout": {
          "display": "inline-flex",
          "align": "center",
          "whitespace": "nowrap",
          "cursor": "pointer",
          "transition": "colors"
        }
      }
    },
    "states": {
      "hover": {
        "root": {
          "color": "color.text.primary"
        }
      },
      "focus-visible": {
        "root": {
          "outline-color": "color.border.focus",
          "outline-width": "border-width.focus",
          "layout": {
            "outline": "solid"
          }
        }
      }
    }
  },
  "variants": {
    "current": {
      "true": {
        "default": {
          "root": {
            "typography": "typography.label-2",
            "color": "color.text.primary",
            "border-bottom-width": "border-width.indicator",
            "border-color": "color.border.brand"
          }
        },
        "states": {}
      },
      "false": {
        "default": {
          "root": {
            "typography": "typography.body-4",
            "color": "color.text.secondary"
          }
        },
        "states": {}
      }
    }
  },
  "compounds": []
};

/** Enlace a una vista hermana dentro de una sección, que marca cuál es la vista actual. */
export function tabStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(tabNative, props, interaction, theme);
}

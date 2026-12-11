// GENERADO desde specs/components/tabbaritem.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const tabBarItemNative = {
  "parts": [
    "root",
    "icon",
    "label"
  ],
  "defaults": {
    "current": false
  },
  "base": {
    "default": {
      "root": {
        "min-height": "size.interactive.lg",
        "padding-inline": "space.inset.xs",
        "padding-block": "space.inset.sm",
        "gap": "space.stack.xs",
        "radius": "radius.interactive",
        "layout": {
          "display": "flex",
          "direction": "column",
          "align": "center",
          "justify": "center",
          "cursor": "pointer",
          "transition": "colors"
        }
      },
      "icon": {
        "size": "size.icon.lg",
        "layout": {
          "display": "inline-flex"
        }
      },
      "label": {
        "layout": {
          "whitespace": "nowrap"
        }
      }
    },
    "states": {
      "hover": {
        "root": {}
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
            "color": "color.text.brand"
          },
          "label": {
            "typography": "typography.label-3"
          }
        },
        "states": {
          "hover": {
            "root": {
              "color": "color.text.brand"
            }
          }
        }
      },
      "false": {
        "default": {
          "root": {
            "color": "color.text.secondary"
          },
          "label": {
            "typography": "typography.caption-1"
          }
        },
        "states": {
          "hover": {
            "root": {
              "color": "color.text.primary"
            }
          }
        }
      }
    }
  },
  "compounds": []
};

/** Enlace a una sección principal de la app móvil que marca la sección actual. */
export function tabBarItemStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(tabBarItemNative, props, interaction, theme);
}

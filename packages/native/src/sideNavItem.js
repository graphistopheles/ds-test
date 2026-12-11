// GENERADO desde specs/components/sidenavitem.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const sideNavItemNative = {
  "parts": [
    "root"
  ],
  "defaults": {
    "current": false
  },
  "base": {
    "default": {
      "root": {
        "height": "size.interactive.sm",
        "padding-inline": "space.inset.sm",
        "radius": "radius.interactive",
        "layout": {
          "display": "flex",
          "align": "center",
          "width": "full",
          "whitespace": "nowrap",
          "cursor": "pointer",
          "transition": "colors"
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
            "background": "color.bg.brand-subtle",
            "color": "color.text.brand",
            "typography": "typography.label-2"
          }
        },
        "states": {
          "hover": {
            "root": {
              "background": "color.bg.brand-subtle",
              "color": "color.text.brand"
            }
          }
        }
      },
      "false": {
        "default": {
          "root": {
            "color": "color.text.secondary",
            "typography": "typography.body-4"
          }
        },
        "states": {
          "hover": {
            "root": {
              "background": "color.bg.surface-secondary",
              "color": "color.text.primary"
            }
          }
        }
      }
    }
  },
  "compounds": []
};

/** Enlace a una sección principal del producto dentro de la navegación lateral, que marca la sección actual. */
export function sideNavItemStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(sideNavItemNative, props, interaction, theme);
}

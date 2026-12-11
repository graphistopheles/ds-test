// GENERADO desde specs/components/tableheadercell.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const tableHeaderCellNative = {
  "parts": [
    "root",
    "button",
    "label",
    "indicator"
  ],
  "defaults": {
    "align": "start",
    "sort": "off"
  },
  "base": {
    "default": {
      "root": {
        "padding-inline": "space.inset.compact",
        "padding-block": "space.inset.compact",
        "typography": "typography.label-3",
        "color": "color.text.secondary",
        "border-color": "color.border.subtle",
        "border-bottom-width": "border-width.default",
        "layout": {
          "textAlign": "start",
          "whitespace": "nowrap"
        }
      },
      "button": {
        "gap": "space.inline.xs",
        "radius": "radius.tag",
        "layout": {
          "display": "inline-flex",
          "align": "center",
          "cursor": "pointer",
          "transition": "colors"
        }
      },
      "label": {},
      "indicator": {
        "size": "size.icon.sm",
        "layout": {
          "display": "inline-flex"
        }
      }
    },
    "states": {
      "hover": {
        "button": {
          "color": "color.text.primary"
        }
      },
      "focus-visible": {
        "button": {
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
    "align": {
      "start": {
        "default": {
          "root": {}
        },
        "states": {}
      },
      "end": {
        "default": {
          "root": {
            "layout": {
              "textAlign": "end"
            }
          }
        },
        "states": {}
      }
    },
    "sort": {
      "off": {
        "default": {
          "root": {},
          "button": {
            "color": "color.text.secondary"
          },
          "indicator": {
            "color": "color.icon.default"
          }
        },
        "states": {}
      },
      "none": {
        "default": {
          "root": {},
          "button": {
            "color": "color.text.secondary"
          },
          "indicator": {
            "color": "color.icon.default"
          }
        },
        "states": {}
      },
      "ascending": {
        "default": {
          "button": {
            "color": "color.text.primary"
          },
          "indicator": {
            "color": "color.icon.brand"
          }
        },
        "states": {}
      },
      "descending": {
        "default": {
          "button": {
            "color": "color.text.primary"
          },
          "indicator": {
            "color": "color.icon.brand"
          }
        },
        "states": {}
      }
    }
  },
  "compounds": []
};

/** Nombra una columna y, si se puede ordenar, permite cambiar el orden y muestra el orden actual. */
export function tableHeaderCellStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(tableHeaderCellNative, props, interaction, theme);
}

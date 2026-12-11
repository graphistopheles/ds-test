// GENERADO desde specs/components/select.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const selectNative = {
  "parts": [
    "root",
    "label",
    "field",
    "control",
    "chevron",
    "helper"
  ],
  "defaults": {
    "size": "md",
    "invalid": false,
    "required": false,
    "disabled": false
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
      "label": {
        "color": "color.text.primary"
      },
      "field": {
        "gap": "space.inline.sm",
        "radius": "radius.interactive",
        "background": "color.bg.field",
        "border-width": "border-width.default",
        "layout": {
          "display": "flex",
          "align": "center",
          "width": "full",
          "transition": "colors"
        }
      },
      "control": {
        "color": "color.text.primary",
        "layout": {
          "width": "full",
          "outline": "none",
          "cursor": "pointer"
        }
      },
      "chevron": {
        "size": "size.icon.sm",
        "color": "color.icon.default",
        "layout": {
          "display": "inline-flex"
        }
      },
      "helper": {
        "typography": "typography.body-4"
      }
    },
    "states": {
      "hover": {
        "field": {}
      },
      "focus-visible": {
        "field": {
          "layout": {
            "outline": "solid"
          }
        }
      },
      "disabled": {
        "field": {
          "background": "color.bg.disabled",
          "border-color": "color.border.subtle",
          "layout": {
            "cursor": "not-allowed"
          }
        },
        "control": {
          "color": "color.text.disabled",
          "layout": {
            "cursor": "not-allowed"
          }
        }
      }
    }
  },
  "variants": {
    "size": {
      "sm": {
        "default": {
          "label": {
            "typography": "typography.label-3"
          },
          "field": {
            "height": "size.interactive.sm",
            "padding-inline": "space.inset.compact"
          },
          "control": {
            "typography": "typography.body-4"
          }
        },
        "states": {}
      },
      "md": {
        "default": {
          "root": {},
          "label": {
            "typography": "typography.label-2"
          },
          "field": {
            "height": "size.interactive.md",
            "padding-inline": "space.inset.md"
          },
          "control": {
            "typography": "typography.body-3"
          }
        },
        "states": {}
      }
    },
    "invalid": {
      "true": {
        "default": {
          "field": {
            "border-color": "color.border.field-invalid"
          },
          "helper": {
            "color": "color.text.error"
          }
        },
        "states": {
          "hover": {
            "field": {
              "border-color": "color.border.field-invalid"
            }
          },
          "focus-visible": {
            "field": {
              "border-color": "color.border.field-invalid",
              "outline-color": "color.border.error",
              "outline-width": "border-width.focus",
              "layout": {
                "outline": "solid"
              }
            }
          }
        }
      },
      "false": {
        "default": {
          "field": {
            "border-color": "color.border.field"
          },
          "helper": {
            "color": "color.text.tertiary"
          }
        },
        "states": {
          "hover": {
            "field": {
              "border-color": "color.border.field-hover"
            }
          },
          "focus-visible": {
            "field": {
              "border-color": "color.border.field-focus",
              "outline-color": "color.border.focus",
              "outline-width": "border-width.focus"
            }
          }
        }
      }
    }
  },
  "compounds": []
};

/** Permite elegir un valor de una lista cerrada con etiqueta visible y mensaje de ayuda o error. */
export function selectStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(selectNative, props, interaction, theme);
}

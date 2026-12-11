// GENERADO desde specs/components/textarea.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const textareaNative = {
  "parts": [
    "root",
    "label",
    "field",
    "control",
    "footer",
    "helper",
    "counter"
  ],
  "defaults": {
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
        "typography": "typography.label-2",
        "color": "color.text.primary"
      },
      "field": {
        "padding-inline": "space.inset.md",
        "gap": "space.inline.sm",
        "radius": "radius.interactive",
        "background": "color.bg.field",
        "border-width": "border-width.default",
        "layout": {
          "display": "flex",
          "align": "center",
          "width": "full",
          "transition": "colors"
        },
        "padding-block": "space.inset.compact"
      },
      "control": {
        "typography": "typography.body-3",
        "color": "color.text.primary",
        "layout": {
          "width": "full",
          "outline": "none"
        }
      },
      "footer": {
        "gap": "space.inline.sm",
        "layout": {
          "display": "flex",
          "justify": "between"
        }
      },
      "helper": {
        "typography": "typography.body-4"
      },
      "counter": {
        "typography": "typography.body-4",
        "color": "color.text.tertiary",
        "layout": {
          "whitespace": "nowrap"
        }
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

/** Permite escribir un texto de varias líneas. */
export function textareaStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(textareaNative, props, interaction, theme);
}

// GENERADO desde specs/components/checkbox.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const checkboxNative = {
  "parts": [
    "root",
    "box",
    "control",
    "mark",
    "text"
  ],
  "defaults": {
    "checked": false,
    "indeterminate": false,
    "hideLabel": false,
    "disabled": false
  },
  "base": {
    "default": {
      "root": {
        "gap": "space.inline.sm",
        "typography": "typography.body-4",
        "color": "color.text.primary",
        "layout": {
          "display": "inline-flex",
          "align": "center",
          "cursor": "pointer"
        }
      },
      "box": {
        "size": "size.control.sm",
        "radius": "radius.tag",
        "border-width": "border-width.default",
        "layout": {
          "display": "inline-flex",
          "align": "center",
          "justify": "center",
          "position": "relative",
          "transition": "colors"
        }
      },
      "control": {
        "layout": {
          "visuallyHidden": true
        }
      },
      "mark": {
        "size": "size.control.sm",
        "color": "color.icon.on-primary",
        "layout": {
          "display": "inline-flex"
        }
      },
      "text": {}
    },
    "states": {
      "hover": {
        "box": {
          "border-color": "color.border.field-hover"
        }
      },
      "checked": {
        "box": {
          "background": "color.bg.fill-primary",
          "border-color": "color.border.brand"
        },
        "mark": {
          "opacity": "opacity.visible"
        }
      },
      "focus-visible": {
        "box": {
          "outline-color": "color.border.focus",
          "outline-width": "border-width.focus",
          "layout": {
            "outline": "solid"
          }
        }
      },
      "disabled": {
        "box": {
          "background": "color.bg.disabled",
          "border-color": "color.border.subtle",
          "layout": {
            "cursor": "not-allowed"
          }
        }
      }
    }
  },
  "variants": {
    "indeterminate": {
      "true": {
        "default": {
          "box": {
            "background": "color.bg.fill-primary",
            "border-color": "color.border.brand"
          },
          "mark": {
            "opacity": "opacity.visible"
          }
        },
        "states": {}
      },
      "false": {
        "default": {
          "box": {
            "background": "color.bg.field",
            "border-color": "color.border.field"
          },
          "mark": {
            "opacity": "opacity.hidden"
          }
        },
        "states": {}
      }
    },
    "hideLabel": {
      "true": {
        "default": {
          "text": {
            "layout": {
              "visuallyHidden": true
            }
          }
        },
        "states": {}
      },
      "false": {
        "default": {
          "text": {}
        },
        "states": {}
      }
    }
  },
  "compounds": []
};

/** Permite activar o desactivar una opción independiente, o seleccionar filas, con una etiqueta que dice qué se marca. */
export function checkboxStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(checkboxNative, props, interaction, theme);
}

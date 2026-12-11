// GENERADO desde specs/components/stat.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const statNative = {
  "parts": [
    "root",
    "label",
    "value",
    "total",
    "caption"
  ],
  "defaults": {
    "size": "md",
    "highlight": "none",
    "trend": "neutral"
  },
  "base": {
    "default": {
      "root": {
        "background": "color.bg.surface-subtle",
        "border-width": "border-width.default",
        "radius": "radius.surface",
        "layout": {
          "display": "flex",
          "direction": "column",
          "width": "full"
        }
      },
      "label": {
        "typography": "typography.overline-1"
      },
      "value": {
        "gap": "space.inline.xs",
        "layout": {
          "display": "flex",
          "align": "baseline",
          "wrap": true
        }
      },
      "total": {
        "typography": "typography.body-5",
        "color": "color.text.secondary"
      },
      "caption": {
        "typography": "typography.body-5",
        "color": "color.text.secondary"
      }
    },
    "states": {}
  },
  "variants": {
    "size": {
      "md": {
        "default": {
          "root": {
            "padding": "space.inset.md",
            "gap": "space.stack.xs"
          },
          "value": {
            "typography": "typography.heading-h5"
          }
        },
        "states": {}
      },
      "lg": {
        "default": {
          "root": {
            "padding": "space.inset.comfortable",
            "gap": "space.stack.sm"
          },
          "value": {
            "typography": "typography.heading-h4"
          }
        },
        "states": {}
      }
    },
    "highlight": {
      "none": {
        "default": {
          "root": {
            "border-color": "color.border.subtle"
          },
          "label": {
            "color": "color.text.secondary"
          }
        },
        "states": {}
      },
      "brand": {
        "default": {
          "root": {
            "border-color": "color.border.brand"
          },
          "label": {
            "color": "color.text.brand"
          }
        },
        "states": {}
      },
      "warning": {
        "default": {
          "root": {
            "border-color": "color.border.warning"
          },
          "label": {
            "color": "color.text.warning"
          }
        },
        "states": {}
      }
    },
    "trend": {
      "neutral": {
        "default": {
          "value": {
            "color": "color.text.primary"
          }
        },
        "states": {}
      },
      "positive": {
        "default": {
          "value": {
            "color": "color.text.success"
          }
        },
        "states": {}
      },
      "negative": {
        "default": {
          "value": {
            "color": "color.text.error"
          }
        },
        "states": {}
      }
    }
  },
  "compounds": []
};

/** Muestra una cifra clave con su etiqueta para leerla de un vistazo y compararla con otras. */
export function statStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(statNative, props, interaction, theme);
}

// GENERADO desde specs/components/card.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const cardNative = {
  "parts": [
    "root",
    "eyebrow",
    "title",
    "description",
    "footer"
  ],
  "defaults": {
    "padding": "lg",
    "size": "md",
    "width": "auto",
    "interactive": false,
    "selected": false
  },
  "base": {
    "default": {
      "root": {
        "background": "color.bg.surface-subtle",
        "radius": "radius.surface",
        "gap": "space.stack.sm",
        "layout": {
          "display": "flex",
          "direction": "column",
          "transition": "shadow"
        }
      },
      "title": {
        "color": "color.text.primary"
      },
      "footer": {
        "gap": "space.inline.sm",
        "layout": {
          "display": "flex",
          "align": "center",
          "wrap": true
        }
      }
    },
    "states": {}
  },
  "variants": {
    "padding": {
      "md": {
        "default": {
          "root": {
            "padding": "space.inset.md"
          }
        },
        "states": {}
      },
      "comfortable": {
        "default": {
          "root": {
            "padding": "space.inset.comfortable"
          }
        },
        "states": {}
      },
      "lg": {
        "default": {
          "root": {
            "padding": "space.inset.lg"
          }
        },
        "states": {}
      }
    },
    "size": {
      "sm": {
        "default": {
          "title": {
            "typography": "typography.label-1"
          }
        },
        "states": {}
      },
      "md": {
        "default": {
          "root": {},
          "title": {
            "typography": "typography.heading-h5"
          }
        },
        "states": {}
      }
    },
    "width": {
      "auto": {
        "default": {
          "root": {
            "layout": {
              "width": "auto"
            }
          }
        },
        "states": {}
      },
      "full": {
        "default": {
          "root": {
            "layout": {
              "width": "full"
            }
          }
        },
        "states": {}
      }
    },
    "interactive": {
      "true": {
        "default": {
          "root": {
            "layout": {
              "cursor": "pointer"
            }
          }
        },
        "states": {
          "hover": {
            "root": {
              "shadow": "shadow.floating",
              "border-color": "color.border.default"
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
      "false": {
        "default": {
          "root": {}
        },
        "states": {}
      }
    },
    "selected": {
      "true": {
        "default": {
          "root": {
            "border-color": "color.border.brand",
            "border-width": "border-width.indicator"
          }
        },
        "states": {
          "hover": {
            "root": {
              "border-color": "color.border.brand"
            }
          }
        }
      },
      "false": {
        "default": {
          "root": {
            "border-color": "color.border.subtle",
            "border-width": "border-width.default"
          }
        },
        "states": {}
      }
    }
  },
  "compounds": []
};

/** Agrupa contenido relacionado sobre una superficie delimitada para escanearlo como una unidad. */
export function cardStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(cardNative, props, interaction, theme);
}

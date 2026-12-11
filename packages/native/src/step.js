// GENERADO desde specs/components/step.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const stepNative = {
  "parts": [
    "root",
    "track",
    "lineStart",
    "marker",
    "icon",
    "lineEnd",
    "label",
    "status"
  ],
  "defaults": {
    "state": "todo",
    "first": false,
    "last": false
  },
  "base": {
    "default": {
      "root": {
        "gap": "space.stack.sm",
        "layout": {
          "display": "flex",
          "direction": "column",
          "align": "center",
          "width": "full",
          "position": "relative"
        }
      },
      "track": {
        "layout": {
          "display": "flex",
          "align": "center",
          "width": "full"
        }
      },
      "lineStart": {
        "border-top-width": "border-width.indicator",
        "layout": {
          "display": "block",
          "width": "full"
        }
      },
      "marker": {
        "size": "size.icon.lg",
        "padding": "space.inset.xs",
        "radius": "radius.pill",
        "border-width": "border-width.indicator",
        "layout": {
          "display": "inline-flex",
          "align": "center",
          "justify": "center"
        }
      },
      "icon": {
        "size": "size.icon.sm",
        "color": "color.icon.on-brand",
        "layout": {
          "display": "inline-flex"
        }
      },
      "lineEnd": {
        "border-top-width": "border-width.indicator",
        "layout": {
          "display": "block",
          "width": "full"
        }
      },
      "label": {
        "color": "color.text.primary",
        "layout": {
          "textAlign": "center"
        }
      },
      "status": {
        "layout": {
          "visuallyHidden": true
        }
      }
    },
    "states": {}
  },
  "variants": {
    "state": {
      "done": {
        "default": {
          "lineStart": {
            "border-color": "color.border.brand"
          },
          "lineEnd": {
            "border-color": "color.border.brand"
          },
          "marker": {
            "background": "color.bg.brand",
            "border-color": "color.border.brand"
          },
          "icon": {
            "opacity": "opacity.visible"
          },
          "label": {
            "typography": "typography.body-5"
          }
        },
        "states": {}
      },
      "current": {
        "default": {
          "lineStart": {
            "border-color": "color.border.brand"
          },
          "marker": {
            "background": "color.bg.surface-subtle",
            "border-color": "color.border.brand"
          },
          "label": {
            "typography": "typography.label-3"
          },
          "lineEnd": {
            "border-color": "color.border.subtle"
          },
          "icon": {
            "opacity": "opacity.hidden"
          }
        },
        "states": {}
      },
      "todo": {
        "default": {
          "root": {},
          "lineStart": {
            "border-color": "color.border.subtle"
          },
          "lineEnd": {
            "border-color": "color.border.subtle"
          },
          "marker": {
            "background": "color.bg.fill-muted",
            "border-color": "color.border.field"
          },
          "icon": {
            "opacity": "opacity.hidden"
          },
          "label": {
            "typography": "typography.body-5"
          }
        },
        "states": {}
      }
    },
    "first": {
      "true": {
        "default": {
          "lineStart": {
            "opacity": "opacity.hidden"
          }
        },
        "states": {}
      },
      "false": {
        "default": {
          "root": {}
        },
        "states": {}
      }
    },
    "last": {
      "true": {
        "default": {
          "lineEnd": {
            "opacity": "opacity.hidden"
          }
        },
        "states": {}
      },
      "false": {
        "default": {
          "root": {}
        },
        "states": {}
      }
    }
  },
  "compounds": []
};

/** Muestra un paso de un proceso y si está hecho, en curso o pendiente. */
export function stepStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(stepNative, props, interaction, theme);
}

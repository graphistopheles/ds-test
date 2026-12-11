// GENERADO desde specs/components/badge.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const badgeNative = {
  "parts": [
    "root",
    "indicator"
  ],
  "defaults": {
    "tone": "neutral",
    "category": "orange",
    "emphasis": "subtle",
    "dot": false
  },
  "base": {
    "default": {
      "root": {
        "padding-inline": "space.inset.sm",
        "padding-block": "space.inset.xs",
        "radius": "radius.tag",
        "typography": "typography.label-3",
        "layout": {
          "display": "inline-flex",
          "align": "center",
          "whitespace": "nowrap"
        },
        "gap": "space.inline.xs"
      },
      "indicator": {
        "size": "size.icon.sm",
        "color": "color.icon.default",
        "layout": {
          "display": "inline-flex"
        }
      }
    },
    "states": {}
  },
  "variants": {},
  "compounds": [
    {
      "when": {
        "tone": "neutral"
      },
      "default": {
        "root": {
          "background": "color.bg.fill-muted",
          "color": "color.text.secondary"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "success",
        "emphasis": "subtle"
      },
      "default": {
        "root": {
          "background": "color.bg.success",
          "color": "color.text.success"
        },
        "indicator": {
          "color": "color.icon.success"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "success",
        "emphasis": "solid"
      },
      "default": {
        "root": {
          "background": "color.bg.success-solid",
          "color": "color.text.on-brand"
        },
        "indicator": {
          "color": "color.text.on-brand"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "warning",
        "emphasis": "subtle"
      },
      "default": {
        "root": {
          "background": "color.bg.warning",
          "color": "color.text.warning"
        },
        "indicator": {
          "color": "color.icon.warning"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "warning",
        "emphasis": "solid"
      },
      "default": {
        "root": {
          "background": "color.bg.warning",
          "color": "color.text.warning"
        },
        "indicator": {
          "color": "color.icon.warning"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "info",
        "emphasis": "subtle"
      },
      "default": {
        "root": {
          "background": "color.bg.info",
          "color": "color.text.info"
        },
        "indicator": {
          "color": "color.icon.info"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "info",
        "emphasis": "solid"
      },
      "default": {
        "root": {
          "background": "color.bg.info",
          "color": "color.text.info"
        },
        "indicator": {
          "color": "color.icon.info"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "error",
        "emphasis": "subtle"
      },
      "default": {
        "root": {
          "background": "color.bg.error",
          "color": "color.text.error"
        },
        "indicator": {
          "color": "color.icon.error"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "error",
        "emphasis": "solid"
      },
      "default": {
        "root": {
          "background": "color.bg.error-solid",
          "color": "color.text.on-brand"
        },
        "indicator": {
          "color": "color.text.on-brand"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "brand",
        "emphasis": "subtle"
      },
      "default": {
        "root": {
          "background": "color.bg.brand-subtle",
          "color": "color.text.brand"
        },
        "indicator": {
          "color": "color.icon.brand"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "brand",
        "emphasis": "solid"
      },
      "default": {
        "root": {
          "background": "color.bg.brand",
          "color": "color.text.on-brand"
        },
        "indicator": {
          "color": "color.text.on-brand"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "category",
        "category": "orange",
        "emphasis": "subtle"
      },
      "default": {
        "root": {
          "background": "color.bg.category-orange",
          "color": "color.text.category-orange"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "category",
        "category": "orange",
        "emphasis": "solid"
      },
      "default": {
        "root": {
          "background": "color.bg.category-orange-solid",
          "color": "color.text.on-brand"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "category",
        "category": "cyan",
        "emphasis": "subtle"
      },
      "default": {
        "root": {
          "background": "color.bg.category-cyan",
          "color": "color.text.category-cyan"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "category",
        "category": "cyan",
        "emphasis": "solid"
      },
      "default": {
        "root": {
          "background": "color.bg.category-cyan-solid",
          "color": "color.text.on-brand"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "category",
        "category": "yellow",
        "emphasis": "subtle"
      },
      "default": {
        "root": {
          "background": "color.bg.category-yellow",
          "color": "color.text.category-yellow"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "category",
        "category": "yellow",
        "emphasis": "solid"
      },
      "default": {
        "root": {
          "background": "color.bg.category-yellow-solid",
          "color": "color.text.on-brand"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "category",
        "category": "blue",
        "emphasis": "subtle"
      },
      "default": {
        "root": {
          "background": "color.bg.category-blue",
          "color": "color.text.category-blue"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "category",
        "category": "blue",
        "emphasis": "solid"
      },
      "default": {
        "root": {
          "background": "color.bg.category-blue-solid",
          "color": "color.text.on-brand"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "category",
        "category": "teal",
        "emphasis": "subtle"
      },
      "default": {
        "root": {
          "background": "color.bg.category-teal",
          "color": "color.text.category-teal"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "category",
        "category": "teal",
        "emphasis": "solid"
      },
      "default": {
        "root": {
          "background": "color.bg.category-teal-solid",
          "color": "color.text.on-brand"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "category",
        "category": "amber",
        "emphasis": "subtle"
      },
      "default": {
        "root": {
          "background": "color.bg.category-amber",
          "color": "color.text.category-amber"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "category",
        "category": "amber",
        "emphasis": "solid"
      },
      "default": {
        "root": {
          "background": "color.bg.category-amber-solid",
          "color": "color.text.on-brand"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "category",
        "category": "pink",
        "emphasis": "subtle"
      },
      "default": {
        "root": {
          "background": "color.bg.category-pink",
          "color": "color.text.category-pink"
        }
      },
      "states": {}
    },
    {
      "when": {
        "tone": "category",
        "category": "pink",
        "emphasis": "solid"
      },
      "default": {
        "root": {
          "background": "color.bg.category-pink-solid",
          "color": "color.text.on-brand"
        }
      },
      "states": {}
    }
  ]
};

/** Etiqueta breve y no interactiva que comunica estado (feedback) o clasificación (categoría). */
export function badgeStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(badgeNative, props, interaction, theme);
}

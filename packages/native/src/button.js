// GENERADO desde specs/components/button.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const buttonNative = {
  "parts": [
    "root",
    "label",
    "icon"
  ],
  "defaults": {
    "variant": "primary",
    "size": "md",
    "brand": false,
    "disabled": false,
    "type": "button"
  },
  "base": {
    "default": {
      "root": {
        "gap": "space.inline.sm",
        "radius": "radius.interactive",
        "layout": {
          "display": "inline-flex",
          "align": "center",
          "justify": "center",
          "cursor": "pointer",
          "transition": "colors",
          "whitespace": "nowrap",
          "select": "none"
        }
      },
      "icon": {
        "layout": {
          "display": "inline-flex"
        }
      }
    },
    "states": {
      "focus-visible": {
        "root": {
          "outline-color": "color.border.focus",
          "outline-width": "border-width.focus",
          "layout": {
            "outline": "solid"
          }
        }
      },
      "disabled": {
        "root": {
          "background": "color.bg.disabled",
          "color": "color.text.disabled",
          "layout": {
            "cursor": "not-allowed"
          }
        }
      }
    }
  },
  "variants": {
    "variant": {
      "primary": {
        "default": {
          "root": {
            "background": "color.bg.fill-primary",
            "color": "color.text.on-primary"
          }
        },
        "states": {
          "hover": {
            "root": {
              "background": "color.bg.fill-primary-hover"
            }
          },
          "active": {
            "root": {
              "background": "color.bg.fill-primary-active"
            }
          }
        }
      },
      "secondary": {
        "default": {
          "root": {
            "background": "color.bg.fill-secondary",
            "color": "color.text.on-dark"
          }
        },
        "states": {
          "hover": {
            "root": {
              "background": "color.bg.fill-secondary-hover"
            }
          },
          "active": {
            "root": {
              "background": "color.bg.fill-secondary-active"
            }
          }
        }
      },
      "outline": {
        "default": {
          "root": {
            "border-color": "color.border.strong",
            "border-width": "border-width.default",
            "color": "color.text.primary"
          }
        },
        "states": {
          "hover": {
            "root": {
              "background": "color.bg.fill-muted"
            }
          },
          "active": {
            "root": {
              "background": "color.bg.fill-muted-hover"
            }
          }
        }
      },
      "ghost": {
        "default": {
          "root": {
            "color": "color.text.primary"
          }
        },
        "states": {
          "hover": {
            "root": {
              "background": "color.bg.fill-muted"
            }
          },
          "active": {
            "root": {
              "background": "color.bg.fill-muted-hover"
            }
          }
        }
      },
      "destructive": {
        "default": {
          "root": {
            "background": "color.bg.error-solid",
            "color": "color.text.on-brand"
          }
        },
        "states": {
          "hover": {
            "root": {
              "background": "color.bg.error-solid-hover"
            }
          }
        }
      }
    },
    "brand": {
      "true": {
        "default": {
          "root": {
            "background": "color.bg.fill-brand",
            "color": "color.text.on-fill-brand"
          }
        },
        "states": {
          "hover": {
            "root": {
              "background": "color.bg.fill-brand-hover"
            }
          },
          "active": {
            "root": {
              "background": "color.bg.fill-brand-active"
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
    "size": {
      "sm": {
        "default": {
          "root": {
            "height": "size.interactive.sm",
            "padding-inline": "space.inset.md",
            "typography": "typography.label-2"
          },
          "icon": {
            "size": "size.icon.sm"
          }
        },
        "states": {}
      },
      "md": {
        "default": {
          "root": {
            "height": "size.interactive.md",
            "padding-inline": "space.inset.md",
            "typography": "typography.label-2"
          },
          "icon": {
            "size": "size.icon.sm"
          }
        },
        "states": {}
      },
      "lg": {
        "default": {
          "root": {
            "height": "size.interactive.lg",
            "padding-inline": "space.inset.lg",
            "typography": "typography.label-1"
          },
          "icon": {
            "size": "size.icon.md"
          }
        },
        "states": {}
      }
    }
  },
  "compounds": []
};

/** Dispara una acción o navega a un destino con una etiqueta de verbo clara. */
export function buttonStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(buttonNative, props, interaction, theme);
}

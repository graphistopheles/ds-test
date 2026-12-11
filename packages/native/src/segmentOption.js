// GENERADO desde specs/components/segmentoption.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const segmentOptionNative = {
  "parts": [
    "root"
  ],
  "defaults": {
    "selected": false
  },
  "base": {
    "default": {
      "root": {
        "min-height": "size.interactive.md",
        "padding-inline": "space.inset.sm",
        "radius": "radius.interactive",
        "layout": {
          "display": "flex",
          "align": "center",
          "justify": "center",
          "width": "full",
          "cursor": "pointer",
          "transition": "colors",
          "whitespace": "nowrap"
        }
      }
    },
    "states": {
      "hover": {
        "root": {
          "color": "color.text.primary"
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
  "variants": {
    "selected": {
      "true": {
        "default": {
          "root": {
            "background": "color.bg.surface-strong",
            "color": "color.text.primary",
            "typography": "typography.label-3"
          }
        },
        "states": {}
      },
      "false": {
        "default": {
          "root": {
            "color": "color.text.secondary",
            "typography": "typography.body-5"
          }
        },
        "states": {}
      }
    }
  },
  "compounds": []
};

/** Opción de un control segmentado que muestra si es la elegida. */
export function segmentOptionStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(segmentOptionNative, props, interaction, theme);
}

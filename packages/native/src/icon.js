// GENERADO desde specs/components/icon.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const iconNative = {
  "parts": [
    "root",
    "glyph"
  ],
  "defaults": {
    "size": "md"
  },
  "base": {
    "default": {
      "root": {
        "layout": {
          "display": "inline-flex"
        }
      },
      "glyph": {
        "layout": {
          "display": "block",
          "width": "full"
        }
      }
    },
    "states": {}
  },
  "variants": {
    "size": {
      "sm": {
        "default": {
          "root": {
            "size": "size.icon.sm"
          }
        },
        "states": {}
      },
      "md": {
        "default": {
          "root": {
            "size": "size.icon.md"
          }
        },
        "states": {}
      },
      "lg": {
        "default": {
          "root": {
            "size": "size.icon.lg"
          }
        },
        "states": {}
      }
    }
  },
  "compounds": []
};

/** Refuerza con un dibujo una acción, una sección o un estado que el texto ya dice. */
export function iconStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(iconNative, props, interaction, theme);
}

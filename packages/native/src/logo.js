// GENERADO desde specs/components/logo.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const logoNative = {
  "parts": [
    "root",
    "image"
  ],
  "defaults": {
    "size": "md",
    "label": "Marca"
  },
  "base": {
    "default": {
      "root": {
        "layout": {
          "display": "flex",
          "width": "full"
        }
      },
      "image": {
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
          "image": {
            "height": "size.icon.sm"
          }
        },
        "states": {}
      },
      "md": {
        "default": {
          "image": {
            "height": "size.icon.md"
          }
        },
        "states": {}
      }
    }
  },
  "compounds": []
};

/** Muestra el logo de la marca con su dibujo y color fijos (specs/logo/logo.svg). */
export function logoStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(logoNative, props, interaction, theme);
}

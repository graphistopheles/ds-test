// GENERADO desde specs/components/tablecell.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const tableCellNative = {
  "parts": [
    "root",
    "content"
  ],
  "defaults": {
    "align": "start"
  },
  "base": {
    "default": {
      "root": {
        "padding": "space.inset.compact",
        "typography": "typography.body-4",
        "color": "color.text.primary",
        "border-color": "color.border.subtle",
        "border-bottom-width": "border-width.default",
        "layout": {
          "textAlign": "start"
        }
      },
      "content": {}
    },
    "states": {}
  },
  "variants": {
    "align": {
      "start": {
        "default": {
          "root": {}
        },
        "states": {}
      },
      "end": {
        "default": {
          "root": {
            "layout": {
              "textAlign": "end"
            }
          }
        },
        "states": {}
      }
    }
  },
  "compounds": []
};

/** Muestra el valor de un registro en una columna, alineado según su tipo. */
export function tableCellStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(tableCellNative, props, interaction, theme);
}

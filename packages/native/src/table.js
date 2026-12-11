// GENERADO desde specs/components/table.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const tableNative = {
  "parts": [
    "root",
    "table",
    "head",
    "body",
    "row"
  ],
  "defaults": {},
  "base": {
    "default": {
      "root": {
        "background": "color.bg.surface-subtle",
        "border-color": "color.border.subtle",
        "border-width": "border-width.default",
        "radius": "radius.surface",
        "layout": {
          "width": "full",
          "overflow": "auto"
        }
      },
      "table": {
        "layout": {
          "width": "full",
          "direction": "column"
        }
      },
      "head": {
        "layout": {
          "direction": "column"
        }
      },
      "body": {
        "layout": {
          "direction": "column"
        }
      },
      "row": {
        "layout": {
          "direction": "row"
        }
      }
    },
    "states": {}
  },
  "variants": {},
  "compounds": []
};

/** Presenta registros en filas y columnas para compararlos, ordenarlos y actuar sobre ellos. */
export function tableStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(tableNative, props, interaction, theme);
}

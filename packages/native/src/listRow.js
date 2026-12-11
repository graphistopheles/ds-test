// GENERADO desde specs/components/listrow.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const listRowNative = {
  "parts": [
    "root",
    "label",
    "value",
    "trailing",
    "arrow"
  ],
  "defaults": {},
  "base": {
    "default": {
      "root": {
        "min-height": "size.interactive.md",
        "padding-block": "space.inset.compact",
        "gap": "space.inline.sm",
        "radius": "radius.tag",
        "layout": {
          "display": "flex",
          "align": "center",
          "justify": "between",
          "width": "full"
        }
      },
      "label": {
        "color": "color.text.primary",
        "typography": "typography.body-4",
        "layout": {
          "width": "full"
        }
      },
      "value": {
        "color": "color.text.primary",
        "typography": "typography.label-2",
        "layout": {
          "whitespace": "nowrap"
        }
      },
      "trailing": {
        "layout": {
          "display": "inline-flex"
        }
      },
      "arrow": {
        "size": "size.icon.lg",
        "color": "color.icon.default",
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
      }
    }
  },
  "variants": {},
  "compounds": []
};

/** Muestra un dato con su nombre en una fila y, si hay detalle, lleva a él. */
export function listRowStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(listRowNative, props, interaction, theme);
}

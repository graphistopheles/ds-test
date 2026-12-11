// GENERADO desde specs/components/sidenav.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const sideNavNative = {
  "parts": [
    "root",
    "brand",
    "list"
  ],
  "defaults": {},
  "base": {
    "default": {
      "root": {
        "background": "color.bg.surface-subtle",
        "border-color": "color.border.subtle",
        "border-right-width": "border-width.default",
        "padding-inline": "space.inset.md",
        "padding-block": "space.inset.lg",
        "gap": "space.stack.md",
        "layout": {
          "display": "flex",
          "direction": "column"
        }
      },
      "brand": {
        "padding-inline": "space.inset.sm",
        "typography": "typography.label-2",
        "color": "color.text.primary"
      },
      "list": {
        "gap": "space.stack.xs",
        "layout": {
          "display": "flex",
          "direction": "column"
        }
      }
    },
    "states": {}
  },
  "variants": {},
  "compounds": []
};

/** Reúne las secciones principales del producto en una columna fija para moverse entre ellas desde cualquier vista. */
export function sideNavStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(sideNavNative, props, interaction, theme);
}

// GENERADO desde specs/components/tabbar.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const tabBarNative = {
  "parts": [
    "root"
  ],
  "defaults": {},
  "base": {
    "default": {
      "root": {
        "background": "color.bg.surface-subtle",
        "border-top-width": "border-width.default",
        "border-color": "color.border.subtle",
        "padding-inline": "space.inset.md",
        "padding-block": "space.inset.xs",
        "layout": {
          "display": "flex",
          "align": "center",
          "justify": "between",
          "width": "full"
        }
      }
    },
    "states": {}
  },
  "variants": {},
  "compounds": []
};

/** Navega entre las secciones principales de una app móvil desde el borde inferior. */
export function tabBarStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(tabBarNative, props, interaction, theme);
}

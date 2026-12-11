// GENERADO desde specs/components/tabs.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const tabsNative = {
  "parts": [
    "root",
    "list"
  ],
  "defaults": {},
  "base": {
    "default": {
      "root": {
        "border-bottom-width": "border-width.default",
        "border-color": "color.border.subtle",
        "layout": {
          "width": "full"
        }
      },
      "list": {
        "gap": "space.inline.md",
        "layout": {
          "display": "flex",
          "align": "end",
          "wrap": true
        }
      }
    },
    "states": {}
  },
  "variants": {},
  "compounds": []
};

/** Agrupa los enlaces a las vistas hermanas de una sección para cambiar entre ellas sin perder el contexto. */
export function tabsStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(tabsNative, props, interaction, theme);
}

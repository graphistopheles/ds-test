// GENERADO desde specs/components/sectiontitle.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const sectionTitleNative = {
  "parts": [
    "root",
    "title",
    "action"
  ],
  "defaults": {
    "level": "h2"
  },
  "base": {
    "default": {
      "root": {
        "gap": "space.inline.md",
        "layout": {
          "display": "flex",
          "align": "center",
          "justify": "between",
          "width": "full"
        }
      },
      "title": {
        "typography": "typography.heading-h6",
        "color": "color.text.primary"
      },
      "action": {
        "min-height": "size.interactive.md",
        "typography": "typography.label-2",
        "color": "color.text.link",
        "radius": "radius.tag",
        "layout": {
          "display": "inline-flex",
          "align": "center",
          "whitespace": "nowrap",
          "cursor": "pointer",
          "transition": "colors"
        }
      }
    },
    "states": {
      "hover": {
        "action": {
          "color": "color.text.link-hover"
        }
      },
      "focus-visible": {
        "action": {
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

/** Titula un bloque de la pantalla y ofrece, si existe, el enlace al detalle. */
export function sectionTitleStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(sectionTitleNative, props, interaction, theme);
}

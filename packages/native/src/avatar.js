// GENERADO desde specs/components/avatar.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { resolveNative } from './_runtime.js';

export const avatarNative = {
  "parts": [
    "root",
    "initials"
  ],
  "defaults": {
    "size": "sm"
  },
  "base": {
    "default": {
      "root": {
        "radius": "radius.pill",
        "background": "color.bg.brand-subtle",
        "border-color": "color.border.subtle",
        "border-width": "border-width.default",
        "layout": {
          "display": "inline-flex",
          "align": "center",
          "justify": "center"
        }
      },
      "initials": {
        "color": "color.text.brand"
      }
    },
    "states": {}
  },
  "variants": {
    "size": {
      "sm": {
        "default": {
          "root": {
            "size": "size.avatar.sm"
          },
          "initials": {
            "typography": "typography.label-3"
          }
        },
        "states": {}
      },
      "md": {
        "default": {
          "root": {
            "size": "size.avatar.md"
          },
          "initials": {
            "typography": "typography.label-3"
          }
        },
        "states": {}
      },
      "lg": {
        "default": {
          "root": {
            "size": "size.avatar.lg"
          },
          "initials": {
            "typography": "typography.heading-h6"
          }
        },
        "states": {}
      }
    }
  },
  "compounds": []
};

/** Identifica a una persona con sus iniciales. */
export function avatarStyles(props = {}, interaction = {}, theme = 'light') {
  return resolveNative(avatarNative, props, interaction, theme);
}

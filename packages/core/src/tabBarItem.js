// GENERADO desde specs/components/tabbaritem.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Enlace a una sección principal de la app móvil que marca la sección actual. */
export const tabBarItemMeta = {"name":"TabBarItem","version":"1.0.0","status":"stable","level":"atom","block":"ds-tab-bar-item","spec":"specs/components/tabbaritem.spec.json","requirements":["specs/requirements/general.md","specs/requirements/tabbar.a11y.md"],"figma":"TabBarItem"};
export const tabBarItemDefaults = {"current":false};
export const tabBarItemParts = ["root","icon","label"];
export const tabBarItemModifiers = ["current"];
export const tabBarItemValues = {"current":["true","false"]};
export const tabBarItemSlots = {"icon":{"required":false,"description":"Icono decorativo de 24px que usa currentColor. Lo entrega la app."},"label":{"required":true,"description":"Una palabra, sentence case."}};
export const tabBarItemExamples = [
  {
    "name": "Actual",
    "props": {
      "current": true,
      "href": "#inicio"
    },
    "content": {
      "label": "Inicio"
    }
  },
  {
    "name": "Otra sección",
    "props": {
      "href": "#plan"
    },
    "content": {
      "label": "Plan"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function tabBarItem(props = {}) {
  return classes('ds-tab-bar-item', tabBarItemParts, tabBarItemModifiers, tabBarItemDefaults, props, tabBarItemValues);
}

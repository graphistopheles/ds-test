// GENERADO desde specs/components/sidenavitem.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Enlace a una sección principal del producto dentro de la navegación lateral, que marca la sección actual. */
export const sideNavItemMeta = {"name":"SideNavItem","version":"0.1.0","status":"proposed","level":"atom","block":"ds-side-nav-item","spec":"specs/components/sidenavitem.spec.json","requirements":["specs/requirements/general.md","specs/requirements/sidenav.a11y.md"],"figma":"SideNavItem"};
export const sideNavItemDefaults = {"current":false};
export const sideNavItemParts = ["root"];
export const sideNavItemModifiers = ["current"];
export const sideNavItemValues = {"current":["true","false"]};
export const sideNavItemSlots = {"label":{"required":true,"description":"1 a 3 palabras, sentence case: el nombre de la sección."}};
export const sideNavItemExamples = [
  {
    "name": "Actual",
    "props": {
      "current": true,
      "href": "#finanzas"
    },
    "content": {
      "label": "Finanzas"
    }
  },
  {
    "name": "Otra sección",
    "props": {
      "href": "#clientes"
    },
    "content": {
      "label": "Clientes"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function sideNavItem(props = {}) {
  return classes('ds-side-nav-item', sideNavItemParts, sideNavItemModifiers, sideNavItemDefaults, props, sideNavItemValues);
}

// GENERADO desde specs/components/tabbar.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Navega entre las secciones principales de una app móvil desde el borde inferior. */
export const tabBarMeta = {"name":"TabBar","version":"1.0.0","status":"stable","level":"organism","block":"ds-tab-bar","spec":"specs/components/tabbar.spec.json","requirements":["specs/requirements/general.md","specs/requirements/tabbar.a11y.md"],"figma":"TabBar"};
export const tabBarDefaults = {};
export const tabBarParts = ["root"];
export const tabBarModifiers = [];
export const tabBarValues = {};
export const tabBarSlots = {"items":{"required":true,"description":"3 a 5 secciones: [{ label, href, icon, current }]. Exactamente una con current."}};
export const tabBarExamples = [
  {
    "name": "Producto secundario",
    "props": {},
    "content": {
      "items": "Inicio*, Ingresos, Vehículo, Plan, Perfil"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function tabBar(props = {}) {
  return classes('ds-tab-bar', tabBarParts, tabBarModifiers, tabBarDefaults, props, tabBarValues);
}

// GENERADO desde specs/components/sidenav.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import { classes } from './_runtime.js';

/** Reúne las secciones principales del producto en una columna fija para moverse entre ellas desde cualquier vista. */
export const sideNavMeta = {"name":"SideNav","version":"0.1.0","status":"proposed","level":"organism","block":"ds-side-nav","spec":"specs/components/sidenav.spec.json","requirements":["specs/requirements/general.md","specs/requirements/sidenav.a11y.md"],"figma":"SideNav"};
export const sideNavDefaults = {};
export const sideNavParts = ["root","brand","list"];
export const sideNavModifiers = [];
export const sideNavValues = {};
export const sideNavSlots = {"brand":{"required":true,"description":"Nombre o logo del producto. Si es un logo, con texto alternativo."},"items":{"required":true,"description":"Secciones: [{ label, href, current }]. Exactamente una con current."}};
export const sideNavExamples = [
  {
    "name": "Mi empresa",
    "props": {},
    "content": {
      "brand": "Mi empresa",
      "items": "Resumen, Clientes, Productos, Finanzas*, Administración"
    }
  }
];

/** Clases por parte de la anatomía para un conjunto de props. */
export function sideNav(props = {}) {
  return classes('ds-side-nav', sideNavParts, sideNavModifiers, sideNavDefaults, props, sideNavValues);
}

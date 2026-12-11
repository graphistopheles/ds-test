// GENERADO desde specs/components/sidenavitem.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Enlace a una sección principal del producto dentro de la navegación lateral, que marca la sección actual. */
export interface SideNavItemContract {
  /** Es la sección actual (aria-current="page"). */
  current?: boolean;
  href: string;
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface SideNavItemContent {
  /** 1 a 3 palabras, sentence case: el nombre de la sección. */
  label: string;
}

export type SideNavItemPart = 'root';

export declare const sideNavItemMeta: {"name":"SideNavItem","version":"0.1.0","status":"proposed","level":"atom","block":"ds-side-nav-item","spec":"specs/components/sidenavitem.spec.json","requirements":["specs/requirements/general.md","specs/requirements/sidenav.a11y.md"],"figma":"SideNavItem"};
export declare const sideNavItemDefaults: {"current":false};
export declare const sideNavItemParts: readonly SideNavItemPart[];
export declare const sideNavItemModifiers: readonly string[];
export declare const sideNavItemValues: Record<string, readonly string[]>;
export declare const sideNavItemSlots: Record<keyof SideNavItemContent, { required: boolean; description: string }>;
export declare const sideNavItemExamples: readonly Example[];
export declare function sideNavItem(props?: Partial<SideNavItemContract>): Record<SideNavItemPart, string>;

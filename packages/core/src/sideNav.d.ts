// GENERADO desde specs/components/sidenav.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Reúne las secciones principales del producto en una columna fija para moverse entre ellas desde cualquier vista. */
export interface SideNavContract {

}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface SideNavContent {
  /** Nombre o logo del producto. Si es un logo, con texto alternativo. */
  brand: string;
  /** Secciones: [{ label, href, current }]. Exactamente una con current. */
  items: string;
}

export type SideNavPart = 'root' | 'brand' | 'list';

export declare const sideNavMeta: {"name":"SideNav","version":"0.1.0","status":"proposed","level":"organism","block":"ds-side-nav","spec":"specs/components/sidenav.spec.json","requirements":["specs/requirements/general.md","specs/requirements/sidenav.a11y.md"],"figma":"SideNav"};
export declare const sideNavDefaults: {};
export declare const sideNavParts: readonly SideNavPart[];
export declare const sideNavModifiers: readonly string[];
export declare const sideNavValues: Record<string, readonly string[]>;
export declare const sideNavSlots: Record<keyof SideNavContent, { required: boolean; description: string }>;
export declare const sideNavExamples: readonly Example[];
export declare function sideNav(props?: Partial<SideNavContract>): Record<SideNavPart, string>;

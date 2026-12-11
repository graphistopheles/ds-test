// GENERADO desde specs/components/breadcrumb.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Muestra dónde está la vista dentro de la jerarquía y permite volver a cualquier nivel anterior. */
export interface BreadcrumbContract {

}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface BreadcrumbContent {
  /** Niveles de la ruta, del más general al actual: [{ label, href }]. El último es la vista actual y no lleva enlace. */
  items: string;
}

export type BreadcrumbPart = 'root' | 'list' | 'item' | 'link' | 'separator' | 'current';

export declare const breadcrumbMeta: {"name":"Breadcrumb","version":"0.1.0","status":"proposed","level":"molecule","block":"ds-breadcrumb","spec":"specs/components/breadcrumb.spec.json","requirements":["specs/requirements/general.md","specs/requirements/breadcrumb.a11y.md"],"figma":"Breadcrumb"};
export declare const breadcrumbDefaults: {};
export declare const breadcrumbParts: readonly BreadcrumbPart[];
export declare const breadcrumbModifiers: readonly string[];
export declare const breadcrumbValues: Record<string, readonly string[]>;
export declare const breadcrumbSlots: Record<keyof BreadcrumbContent, { required: boolean; description: string }>;
export declare const breadcrumbExamples: readonly Example[];
export declare function breadcrumb(props?: Partial<BreadcrumbContract>): Record<BreadcrumbPart, string>;

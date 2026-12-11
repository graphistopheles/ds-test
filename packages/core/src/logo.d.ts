// GENERADO desde specs/components/logo.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Muestra el logo de la marca con su dibujo y color fijos (specs/logo/logo.svg). */
export interface LogoContract {
  /** Alto del dibujo. Si no cabe a lo ancho, se achica sin deformarse. */
  size?: 'sm' | 'md';
  /** Nombre para lectores de pantalla. */
  label?: string;
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface LogoContent {

}

export type LogoPart = 'root' | 'image';

export declare const logoMeta: {"name":"Logo","version":"1.0.0","status":"stable","level":"atom","block":"ds-logo","spec":"specs/components/logo.spec.json","requirements":["specs/requirements/general.md","specs/requirements/logo.a11y.md"],"figma":"Logo"};
export declare const logoDefaults: {"size":"md","label":"Marca"};
export declare const logoParts: readonly LogoPart[];
export declare const logoModifiers: readonly string[];
export declare const logoValues: Record<string, readonly string[]>;
export declare const logoSlots: Record<keyof LogoContent, { required: boolean; description: string }>;
export declare const logoExamples: readonly Example[];
export declare function logo(props?: Partial<LogoContract>): Record<LogoPart, string>;

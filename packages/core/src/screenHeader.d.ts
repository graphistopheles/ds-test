// GENERADO desde specs/components/screenheader.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Titula una pantalla de la app móvil y permite volver a la anterior. */
export interface ScreenHeaderContract {
  /** Destino de volver. Sin él no hay botón. */
  backHref?: string;
  /** Nombre accesible de volver. */
  backLabel?: string;
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface ScreenHeaderContent {
  /** Título de la pantalla, sentence case. */
  title: string;
  /** Un solo botón de icono con nombre accesible. */
  action?: string;
}

export type ScreenHeaderPart = 'root' | 'back' | 'backIcon' | 'title' | 'action';

export declare const screenHeaderMeta: {"name":"ScreenHeader","version":"1.0.0","status":"stable","level":"molecule","block":"ds-screen-header","spec":"specs/components/screenheader.spec.json","requirements":["specs/requirements/general.md","specs/requirements/screenheader.a11y.md"],"figma":"ScreenHeader"};
export declare const screenHeaderDefaults: {"backLabel":"Volver"};
export declare const screenHeaderParts: readonly ScreenHeaderPart[];
export declare const screenHeaderModifiers: readonly string[];
export declare const screenHeaderValues: Record<string, readonly string[]>;
export declare const screenHeaderSlots: Record<keyof ScreenHeaderContent, { required: boolean; description: string }>;
export declare const screenHeaderExamples: readonly Example[];
export declare function screenHeader(props?: Partial<ScreenHeaderContract>): Record<ScreenHeaderPart, string>;

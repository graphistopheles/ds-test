// GENERADO desde specs/components/icon.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Refuerza con un dibujo una acción, una sección o un estado que el texto ya dice. */
export interface IconContract {
  /** Nombre por función, de specs/icons/icons.json ("home", "back"). Uno desconocido no dibuja nada. */
  name: string;
  size?: 'sm' | 'md' | 'lg';
  /** Nombre para lectores de pantalla. Sin él, el icono es decorativo y se oculta. */
  label?: string;
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface IconContent {

}

export type IconPart = 'root' | 'glyph';

export declare const iconMeta: {"name":"Icon","version":"1.0.0","status":"stable","level":"atom","block":"ds-icon","spec":"specs/components/icon.spec.json","requirements":["specs/requirements/general.md","specs/requirements/icon.a11y.md"],"figma":"Icon"};
export declare const iconDefaults: {"size":"md"};
export declare const iconParts: readonly IconPart[];
export declare const iconModifiers: readonly string[];
export declare const iconValues: Record<string, readonly string[]>;
export declare const iconSlots: Record<keyof IconContent, { required: boolean; description: string }>;
export declare const iconExamples: readonly Example[];
export declare function icon(props?: Partial<IconContract>): Record<IconPart, string>;

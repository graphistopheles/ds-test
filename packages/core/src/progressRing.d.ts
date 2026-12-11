// GENERADO desde specs/components/progressring.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Muestra en un anillo cuánto de un total representa un dato, con el valor en el centro. */
export interface ProgressRingContract {
  /** Dato como número en texto ("320"). */
  value: string;
  /** Valor que llena el dibujo. Debe ser mayor que 0. */
  max?: string;
  /** Nombre accesible del dibujo: dice el valor completo ("Puesto 12 de 340"). */
  label: string;
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface ProgressRingContent {
  /** Valor visible en el centro, muy corto ("12°"). */
  valueText: string;
}

export type ProgressRingPart = 'root' | 'drawing' | 'track' | 'fill' | 'valueText';

export declare const progressRingMeta: {"name":"ProgressRing","version":"1.0.0","status":"stable","level":"atom","block":"ds-progress-ring","spec":"specs/components/progressring.spec.json","requirements":["specs/requirements/general.md","specs/requirements/progressring.a11y.md"],"figma":"ProgressRing"};
export declare const progressRingDefaults: {"max":"100"};
export declare const progressRingParts: readonly ProgressRingPart[];
export declare const progressRingModifiers: readonly string[];
export declare const progressRingValues: Record<string, readonly string[]>;
export declare const progressRingSlots: Record<keyof ProgressRingContent, { required: boolean; description: string }>;
export declare const progressRingExamples: readonly Example[];
export declare function progressRing(props?: Partial<ProgressRingContract>): Record<ProgressRingPart, string>;

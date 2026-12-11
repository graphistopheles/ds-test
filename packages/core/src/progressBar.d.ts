// GENERADO desde specs/components/progressbar.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Muestra en una barra cuánto de un total representa un dato. */
export interface ProgressBarContract {
  /** Dato como número en texto ("320"). */
  value: string;
  /** Valor que llena el dibujo. Debe ser mayor que 0. */
  max?: string;
  /** Nombre accesible del dibujo: dice el valor completo ("Puesto 12 de 340"). */
  label: string;
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface ProgressBarContent {
  /** Texto visible con el dato ("Puesto 12"). Si el dato no está completo aquí, se completa en endText. */
  startText: string;
  /** Texto visible del final, por ejemplo la meta. */
  endText?: string;
}

export type ProgressBarPart = 'root' | 'track' | 'fill' | 'labels' | 'startText' | 'endText';

export declare const progressBarMeta: {"name":"ProgressBar","version":"1.0.0","status":"stable","level":"atom","block":"ds-progress-bar","spec":"specs/components/progressbar.spec.json","requirements":["specs/requirements/general.md","specs/requirements/progressbar.a11y.md"],"figma":"ProgressBar"};
export declare const progressBarDefaults: {"max":"100"};
export declare const progressBarParts: readonly ProgressBarPart[];
export declare const progressBarModifiers: readonly string[];
export declare const progressBarValues: Record<string, readonly string[]>;
export declare const progressBarSlots: Record<keyof ProgressBarContent, { required: boolean; description: string }>;
export declare const progressBarExamples: readonly Example[];
export declare function progressBar(props?: Partial<ProgressBarContract>): Record<ProgressBarPart, string>;

// GENERADO desde specs/components/step.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Muestra un paso de un proceso y si está hecho, en curso o pendiente. */
export interface StepContract {
  state?: 'done' | 'current' | 'todo';
  /** Es el primero: no tiene línea antes. */
  first?: boolean;
  /** Es el último: no tiene línea después. */
  last?: boolean;
  /** Estado para lectores de pantalla. Por defecto: Completado, En curso o Pendiente. */
  statusText?: string;
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface StepContent {
  /** Una o dos palabras. */
  label: string;
}

export type StepPart = 'root' | 'track' | 'lineStart' | 'marker' | 'icon' | 'lineEnd' | 'label' | 'status';

export declare const stepMeta: {"name":"Step","version":"1.0.0","status":"stable","level":"atom","block":"ds-step","spec":"specs/components/step.spec.json","requirements":["specs/requirements/general.md","specs/requirements/stepper.a11y.md"],"figma":"Step"};
export declare const stepDefaults: {"state":"todo","first":false,"last":false};
export declare const stepParts: readonly StepPart[];
export declare const stepModifiers: readonly string[];
export declare const stepValues: Record<string, readonly string[]>;
export declare const stepSlots: Record<keyof StepContent, { required: boolean; description: string }>;
export declare const stepExamples: readonly Example[];
export declare function step(props?: Partial<StepContract>): Record<StepPart, string>;

// GENERADO desde specs/components/stepper.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Muestra en qué paso de un proceso está la persona. */
export interface StepperContract {
  /** Número del paso en curso, desde 1. Los anteriores están hechos. Un número mayor que el total marca todos como hechos. */
  current: string;
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface StepperContent {
  /** Nombres de los pasos, entre tres y cinco. */
  items: string;
}

export type StepperPart = 'root';

export declare const stepperMeta: {"name":"Stepper","version":"1.0.0","status":"stable","level":"molecule","block":"ds-stepper","spec":"specs/components/stepper.spec.json","requirements":["specs/requirements/general.md","specs/requirements/stepper.a11y.md"],"figma":"Stepper"};
export declare const stepperDefaults: {};
export declare const stepperParts: readonly StepperPart[];
export declare const stepperModifiers: readonly string[];
export declare const stepperValues: Record<string, readonly string[]>;
export declare const stepperSlots: Record<keyof StepperContent, { required: boolean; description: string }>;
export declare const stepperExamples: readonly Example[];
export declare function stepper(props?: Partial<StepperContract>): Record<StepperPart, string>;

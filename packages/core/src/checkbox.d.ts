// GENERADO desde specs/components/checkbox.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Permite activar o desactivar una opción independiente, o seleccionar filas, con una etiqueta que dice qué se marca. */
export interface CheckboxContract {
  checked?: boolean;
  /** Selección parcial ("seleccionar todo" con algunas filas marcadas). */
  indeterminate?: boolean;
  /** Oculta la etiqueta a la vista, no a los lectores de pantalla (selección de filas). */
  hideLabel?: boolean;
  disabled?: boolean;
  name?: string;
  value?: string;
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface CheckboxContent {
  /** Qué se marca, en sentence case. Con hideLabel sigue siendo obligatorio: es el nombre accesible. */
  label: string;
}

export type CheckboxPart = 'root' | 'box' | 'control' | 'mark' | 'text';

export declare const checkboxMeta: {"name":"Checkbox","version":"0.1.1","status":"proposed","level":"atom","block":"ds-checkbox","spec":"specs/components/checkbox.spec.json","requirements":["specs/requirements/general.md","specs/requirements/checkbox.a11y.md"],"figma":"Checkbox"};
export declare const checkboxDefaults: {"checked":false,"indeterminate":false,"hideLabel":false,"disabled":false};
export declare const checkboxParts: readonly CheckboxPart[];
export declare const checkboxModifiers: readonly string[];
export declare const checkboxValues: Record<string, readonly string[]>;
export declare const checkboxSlots: Record<keyof CheckboxContent, { required: boolean; description: string }>;
export declare const checkboxExamples: readonly Example[];
export declare function checkbox(props?: Partial<CheckboxContract>): Record<CheckboxPart, string>;

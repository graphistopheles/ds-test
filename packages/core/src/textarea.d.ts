// GENERADO desde specs/components/textarea.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Permite escribir un texto de varias líneas. */
export interface TextareaContract {
  /** Siempre visible. El placeholder no reemplaza al label. */
  label: string;
  name: string;
  placeholder?: string;
  /** Ayuda o, si invalid, el mensaje de error (nunca culpabiliza al usuario). */
  helper?: string;
  /** Máximo de caracteres, como número en texto. */
  maxlength?: string;
  invalid?: boolean;
  required?: boolean;
  disabled?: boolean;
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface TextareaContent {
  /** Caracteres usados ("12/200"). Lo actualiza la app. */
  counter?: string;
}

export type TextareaPart = 'root' | 'label' | 'field' | 'control' | 'footer' | 'helper' | 'counter';

export declare const textareaMeta: {"name":"Textarea","version":"1.0.1","status":"stable","level":"atom","block":"ds-textarea","spec":"specs/components/textarea.spec.json","requirements":["specs/requirements/general.md","specs/requirements/textarea.a11y.md"],"figma":"Textarea"};
export declare const textareaDefaults: {"invalid":false,"required":false,"disabled":false};
export declare const textareaParts: readonly TextareaPart[];
export declare const textareaModifiers: readonly string[];
export declare const textareaValues: Record<string, readonly string[]>;
export declare const textareaSlots: Record<keyof TextareaContent, { required: boolean; description: string }>;
export declare const textareaExamples: readonly Example[];
export declare function textarea(props?: Partial<TextareaContract>): Record<TextareaPart, string>;

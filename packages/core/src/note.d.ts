// GENERADO desde specs/components/note.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Explica en una frase el estado o la regla de la vista que el usuario tiene delante, sin pedirle una acción. */
export interface NoteContract {

}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface NoteContent {
  /** Una frase en sentence case. Si pide una acción o avisa de un error, no es una Note. */
  text: string;
}

export type NotePart = 'root';

export declare const noteMeta: {"name":"Note","version":"0.1.0","status":"proposed","level":"atom","block":"ds-note","spec":"specs/components/note.spec.json","requirements":["specs/requirements/general.md","specs/requirements/note.a11y.md"],"figma":"Note"};
export declare const noteDefaults: {};
export declare const noteParts: readonly NotePart[];
export declare const noteModifiers: readonly string[];
export declare const noteValues: Record<string, readonly string[]>;
export declare const noteSlots: Record<keyof NoteContent, { required: boolean; description: string }>;
export declare const noteExamples: readonly Example[];
export declare function note(props?: Partial<NoteContract>): Record<NotePart, string>;

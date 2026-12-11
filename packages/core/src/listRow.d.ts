// GENERADO desde specs/components/listrow.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Muestra un dato con su nombre en una fila y, si hay detalle, lleva a él. */
export interface ListRowContract {
  /** Destino. Con href toda la fila es un enlace y muestra la flecha. */
  href?: string;
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface ListRowContent {
  /** Qué es el dato, en sentence case. */
  label: string;
  /** El dato en texto. */
  value?: string;
  /** Un Badge u otro elemento no interactivo, en vez de value. */
  trailing?: string;
}

export type ListRowPart = 'root' | 'label' | 'value' | 'trailing' | 'arrow';

export declare const listRowMeta: {"name":"ListRow","version":"1.0.0","status":"stable","level":"molecule","block":"ds-list-row","spec":"specs/components/listrow.spec.json","requirements":["specs/requirements/general.md","specs/requirements/listrow.a11y.md"],"figma":"ListRow"};
export declare const listRowDefaults: {};
export declare const listRowParts: readonly ListRowPart[];
export declare const listRowModifiers: readonly string[];
export declare const listRowValues: Record<string, readonly string[]>;
export declare const listRowSlots: Record<keyof ListRowContent, { required: boolean; description: string }>;
export declare const listRowExamples: readonly Example[];
export declare function listRow(props?: Partial<ListRowContract>): Record<ListRowPart, string>;

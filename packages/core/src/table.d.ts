// GENERADO desde specs/components/table.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Presenta registros en filas y columnas para compararlos, ordenarlos y actuar sobre ellos. */
export interface TableContract {
  /** Nombre de la tabla para lectores de pantalla (aria-label), o el id del título visible con labelledBy. */
  label: string;
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface TableContent {
  /** Fila de cabecera: TableHeaderCell. */
  columns: string;
  /** Filas de datos: TableCell. */
  rows: string;
}

export type TablePart = 'root' | 'table' | 'head' | 'body' | 'row';

export declare const tableMeta: {"name":"Table","version":"0.1.0","status":"proposed","level":"organism","block":"ds-table","spec":"specs/components/table.spec.json","requirements":["specs/requirements/general.md","specs/requirements/table.a11y.md"],"figma":"Table"};
export declare const tableDefaults: {};
export declare const tableParts: readonly TablePart[];
export declare const tableModifiers: readonly string[];
export declare const tableValues: Record<string, readonly string[]>;
export declare const tableSlots: Record<keyof TableContent, { required: boolean; description: string }>;
export declare const tableExamples: readonly Example[];
export declare function table(props?: Partial<TableContract>): Record<TablePart, string>;

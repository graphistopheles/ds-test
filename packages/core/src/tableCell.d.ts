// GENERADO desde specs/components/tablecell.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Muestra el valor de un registro en una columna, alineado según su tipo. */
export interface TableCellContract {
  /** end para montos y cifras. */
  align?: 'start' | 'end';
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface TableCellContent {
  /** Texto, Badge, Button o Checkbox. */
  content: string;
}

export type TableCellPart = 'root' | 'content';

export declare const tableCellMeta: {"name":"TableCell","version":"0.1.0","status":"proposed","level":"atom","block":"ds-table-cell","spec":"specs/components/tablecell.spec.json","requirements":["specs/requirements/general.md","specs/requirements/table.a11y.md"],"figma":"TableCell"};
export declare const tableCellDefaults: {"align":"start"};
export declare const tableCellParts: readonly TableCellPart[];
export declare const tableCellModifiers: readonly string[];
export declare const tableCellValues: Record<string, readonly string[]>;
export declare const tableCellSlots: Record<keyof TableCellContent, { required: boolean; description: string }>;
export declare const tableCellExamples: readonly Example[];
export declare function tableCell(props?: Partial<TableCellContract>): Record<TableCellPart, string>;

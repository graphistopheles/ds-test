// GENERADO desde specs/components/tableheadercell.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Nombra una columna y, si se puede ordenar, permite cambiar el orden y muestra el orden actual. */
export interface TableHeaderCellContract {
  /** end para montos y cifras. */
  align?: 'start' | 'end';
  /** off: no ordenable. none: ordenable sin orden activo. */
  sort?: 'off' | 'none' | 'ascending' | 'descending';
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface TableHeaderCellContent {
  label: string;
}

export type TableHeaderCellPart = 'root' | 'button' | 'label' | 'indicator';

export declare const tableHeaderCellMeta: {"name":"TableHeaderCell","version":"0.1.0","status":"proposed","level":"atom","block":"ds-table-header-cell","spec":"specs/components/tableheadercell.spec.json","requirements":["specs/requirements/general.md","specs/requirements/table.a11y.md"],"figma":"TableHeaderCell"};
export declare const tableHeaderCellDefaults: {"align":"start","sort":"off"};
export declare const tableHeaderCellParts: readonly TableHeaderCellPart[];
export declare const tableHeaderCellModifiers: readonly string[];
export declare const tableHeaderCellValues: Record<string, readonly string[]>;
export declare const tableHeaderCellSlots: Record<keyof TableHeaderCellContent, { required: boolean; description: string }>;
export declare const tableHeaderCellExamples: readonly Example[];
export declare function tableHeaderCell(props?: Partial<TableHeaderCellContract>): Record<TableHeaderCellPart, string>;

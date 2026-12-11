// Adaptador React sobre specs/components/table.spec.json, tableheadercell y tablecell (specs/requirements/table.a11y.md).
// Composición: <Table label="…"><TableHead><TableRow><TableHeaderCell>…</TableHeaderCell></TableRow></TableHead><TableBody>…</TableBody></Table>
import type { ReactNode } from 'react';
import { table, tableHeaderCell, tableCell, cx, icons, type TableHeaderCellContract, type TableCellContract } from '@ds/core';

export interface TableProps {
  className?: string;
  /** Nombre accesible (aria-label). Si hay un título visible, usa labelledBy con su id. */
  label?: string;
  labelledBy?: string;
  children: ReactNode;
}

export function Table({ label, labelledBy, className, children }: TableProps) {
  const c = table({ label: label ?? '' });
  return (
    <div className={cx(c.root, className)}>
      <table className={c.table} aria-label={labelledBy ? undefined : label} aria-labelledby={labelledBy}>
        {children}
      </table>
    </div>
  );
}
export const TableHead = ({ children }: { children: ReactNode }) => <thead className={table({ label: '' }).head}>{children}</thead>;
export const TableBody = ({ children }: { children: ReactNode }) => <tbody className={table({ label: '' }).body}>{children}</tbody>;
export const TableRow = ({ children }: { children: ReactNode }) => <tr className={table({ label: '' }).row}>{children}</tr>;

export interface TableHeaderCellProps extends TableHeaderCellContract {
  className?: string;
  children: ReactNode;
  /** Con sort distinto de "off": la app ordena y vuelve a pasar sort. */
  onSort?: () => void;
}

const SORT_PATH = { none: icons.sort, ascending: icons['sort-up'], descending: icons['sort-down'] } as const;

export function TableHeaderCell({ align, sort = 'off', className, children, onSort }: TableHeaderCellProps) {
  const c = tableHeaderCell({ align, sort });
  return (
    <th className={cx(c.root, className)} scope="col" aria-sort={sort === 'off' ? undefined : sort}>
      {sort === 'off' ? (
        <span className={c.label}>{children}</span>
      ) : (
        <button className={c.button} type="button" onClick={onSort}>
          <span className={c.label}>{children}</span>
          <span className={c.indicator} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false">
              <path d={SORT_PATH[sort]} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
      )}
    </th>
  );
}

export interface TableCellProps extends TableCellContract {
  className?: string;
  children: ReactNode;
}

export function TableCell({ align, className, children }: TableCellProps) {
  const c = tableCell({ align });
  return (
    <td className={cx(c.root, className)}>
      <span className={c.content}>{children}</span>
    </td>
  );
}

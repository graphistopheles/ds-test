// Adaptador HTML sobre specs/components/table.spec.json, tableheadercell y tablecell (specs/requirements/table.a11y.md).
// renderTable(props, { columns, rows }): columns = array de { label, align, sort } o string "Cliente, Monto>" (">" = alinear a
// la derecha); rows = array de arrays de celdas (string escapado o { html } de confianza, p. ej. renderBadge()) o string
// "a; b | c; d". También acepta { head, body } como HTML de confianza ya armado con renderTableHeaderCell/renderTableCell.
import { table, tableHeaderCell, tableCell, cx, icons } from '@ds/core';
import { attrs, esc } from './_html.js';

const SORT_PATH = { none: icons.sort, ascending: icons['sort-up'], descending: icons['sort-down'] };

export function renderTableHeaderCell({ align, sort = 'off', class: extra } = {}, { label } = {}) {
  const s = ['none', 'ascending', 'descending'].includes(sort) ? sort : 'off';
  const c = tableHeaderCell({ align, sort: s });
  const text = `<span${attrs({ class: c.label })}>${esc(label)}</span>`;
  const inner = s === 'off' ? text : `<button${attrs({ class: c.button, type: 'button' })}>${text}<span${attrs({ class: c.indicator, 'aria-hidden': 'true' })}><svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false"><path d="${SORT_PATH[s]}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button>`;
  return `<th${attrs({ class: cx(c.root, extra), scope: 'col', 'aria-sort': s === 'off' ? undefined : s })}>${inner}</th>`;
}

export function renderTableCell({ align, class: extra } = {}, { content, html } = {}) {
  const c = tableCell({ align });
  return `<td${attrs({ class: cx(c.root, extra) })}><span${attrs({ class: c.content })}>${html ?? esc(content)}</span></td>`;
}

const toColumns = (columns) =>
  (Array.isArray(columns) ? columns : String(columns ?? '').split(','))
    .map((col) => (typeof col === 'object' && col !== null ? col : { label: String(col).trim().replace(/>$/, '').trim(), align: String(col).trim().endsWith('>') ? 'end' : 'start' }))
    .filter((col) => col.label !== '');
const toRows = (rows) => (Array.isArray(rows) ? rows : String(rows ?? '').split('|').filter((r) => r.trim()).map((r) => r.split(';').map((v) => v.trim())));

export function renderTable({ label = '', labelledBy, class: extra } = {}, { columns, rows, head, body } = {}) {
  const c = table({ label });
  const cols = toColumns(columns);
  const thead = head ?? `<tr${attrs({ class: c.row })}>${cols.map((col) => renderTableHeaderCell({ align: col.align, sort: col.sort }, { label: col.label })).join('')}</tr>`;
  const tbody = body ?? toRows(rows).map((r) => `<tr${attrs({ class: c.row })}>${r.map((v, i) => renderTableCell({ align: cols[i]?.align }, typeof v === 'object' && v !== null ? { html: v.html } : { content: v })).join('')}</tr>`).join('');
  return `<div${attrs({ class: cx(c.root, extra) })}><table${attrs({ class: c.table, 'aria-label': labelledBy ? undefined : label, 'aria-labelledby': labelledBy })}><thead${attrs({ class: c.head })}>${thead}</thead><tbody${attrs({ class: c.body })}>${tbody}</tbody></table></div>`;
}

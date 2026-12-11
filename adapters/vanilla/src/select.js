// Adaptador HTML sobre specs/components/select.spec.json (specs/requirements/select.a11y.md).
// renderSelect(props, content) → string HTML. `content.options`: array de strings o { value, label }, o un string
// separado por comas ("Todos, Activos"). Se escapa todo.
import { select, cx, icons } from '@ds/core';
import { attrs, esc } from './_html.js';

const CHEVRON = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false"><path d="${icons.expand}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
let next = 0;

const toOptions = (options) =>
  (Array.isArray(options) ? options : String(options ?? '').split(','))
    .map((o) => (typeof o === 'object' && o !== null ? o : { value: String(o).trim(), label: String(o).trim() }))
    .filter((o) => o.label !== '');

/** Sin `id`, se genera uno único por llamada (dos campos con el mismo name no comparten id). */
export function renderSelect({ label, name, size, helper, invalid = false, required = false, disabled = false, id, value, class: extra } = {}, { options } = {}) {
  const c = select({ label, name, size, helper, invalid, required, disabled });
  const fieldId = id ?? `field-${String(name ?? 'campo').replace(/[^\w-]/g, '')}-${++next}`;
  const helperId = helper ? `${fieldId}-helper` : undefined;
  const opts = toOptions(options).map((o) => `<option${attrs({ value: o.value, selected: value !== undefined && String(o.value) === String(value) })}>${esc(o.label)}</option>`).join('');
  return `<div${attrs({ class: cx(c.root, extra) })}>
  <label${attrs({ class: c.label, for: fieldId })}>${esc(label)}</label>
  <div${attrs({ class: c.field })}><select${attrs({ class: c.control, id: fieldId, name, required, disabled, 'aria-invalid': invalid ? 'true' : undefined, 'aria-describedby': helperId })}>${opts}</select><span${attrs({ class: c.chevron, 'aria-hidden': 'true' })}>${CHEVRON}</span></div>
${helper ? `  <p${attrs({ class: c.helper, id: helperId })}>${esc(helper)}</p>\n` : ''}</div>`;
}

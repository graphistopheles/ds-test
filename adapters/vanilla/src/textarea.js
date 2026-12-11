// Adaptador HTML sobre specs/components/textarea.spec.json (specs/requirements/textarea.a11y.md).
import { textarea, cx } from '@ds/core';
import { attrs, esc } from './_html.js';

let next = 0;

export function renderTextarea({ label, name, placeholder, helper, maxlength, invalid = false, required = false, disabled = false, id, value, rows = 4, class: extra } = {}, { counter } = {}) {
  const c = textarea({ label, name, invalid, required, disabled });
  const fieldId = id ?? `area-${String(name ?? 'campo').replace(/[^\w-]/g, '')}-${++next}`;
  const helperId = helper ? `${fieldId}-helper` : undefined;
  const counterId = counter ? `${fieldId}-counter` : undefined;
  const footer = helper || counter ? `<div${attrs({ class: c.footer })}>${helper ? `<p${attrs({ class: c.helper, id: helperId })}>${esc(helper)}</p>` : '<span></span>'}${counter ? `<p${attrs({ class: c.counter, id: counterId })}>${esc(counter)}</p>` : ''}</div>` : '';
  return `<div${attrs({ class: cx(c.root, extra) })}><label${attrs({ class: c.label, for: fieldId })}>${esc(label)}</label><div${attrs({ class: c.field })}><textarea${attrs({ class: c.control, id: fieldId, name, rows, placeholder, maxlength, required, disabled, 'aria-invalid': invalid ? 'true' : undefined, 'aria-describedby': [helperId, counterId].filter(Boolean).join(' ') || undefined })}>${esc(value)}</textarea></div>${footer}</div>`;
}

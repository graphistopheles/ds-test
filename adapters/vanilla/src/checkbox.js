// Adaptador HTML sobre specs/components/checkbox.spec.json (specs/requirements/checkbox.a11y.md). El texto se escapa.
// indeterminate es una propiedad del input: el HTML la anuncia con data-indeterminate y hay que fijarla en JS
// (el playground lo hace): document.querySelectorAll('[data-indeterminate]').forEach((i) => (i.indeterminate = true)).
import { checkbox, cx, icons } from '@ds/core';
import { attrs, esc } from './_html.js';

export function renderCheckbox({ checked = false, indeterminate = false, hideLabel = false, disabled = false, name, value, id, class: extra } = {}, { label } = {}) {
  const ind = indeterminate === true;
  const c = checkbox({ indeterminate: ind, hideLabel: hideLabel === true, disabled: disabled === true });
  const mark = `<span${attrs({ class: c.mark, 'aria-hidden': 'true' })}><svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false"><path d="${ind ? icons.partial : icons.check}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
  const input = `<input${attrs({ class: c.control, type: 'checkbox', id, name, value, checked: checked === true, disabled: disabled === true, 'data-indeterminate': ind ? 'true' : undefined })}>`;
  return `<label${attrs({ class: cx(c.root, extra) })}><span${attrs({ class: c.box })}>${input}${mark}</span><span${attrs({ class: c.text })}>${esc(label)}</span></label>`;
}

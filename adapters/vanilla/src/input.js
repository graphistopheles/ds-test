// Adaptador HTML sobre specs/components/input.spec.json (specs/requirements/input.a11y.md).
// renderInput(props, content) → string HTML. `content.icon` es HTML de confianza (SVG).
import { input, cx } from '@ds/core';
import { attrs, esc } from './_html.js';

const AUTOCOMPLETE_BY_TYPE = { email: 'email', url: 'url', password: 'current-password' };
const INPUT_MODE = { number: 'decimal' };
const TYPES = ['text', 'email', 'url', 'search', 'date', 'number', 'password'];
let next = 0;

/** Sin `id`, se genera uno único por llamada (dos campos con el mismo name no comparten id). */
export function renderInput({ label, name, type = 'text', size, placeholder, helper, invalid = false, required = false, disabled = false, id, value, autocomplete, class: extra } = {}, { icon } = {}) {
  const c = input({ label, name, type, size, placeholder, helper, invalid, required, disabled });
  const fieldId = id ?? `field-${String(name ?? 'campo').replace(/[^\w-]/g, '')}-${++next}`;
  const helperId = helper ? `${fieldId}-helper` : undefined;
  const t = TYPES.includes(type) ? type : 'text';
  return `<div${attrs({ class: cx(c.root, extra) })}>
  <label${attrs({ class: c.label, for: fieldId })}>${esc(label)}</label>
  <div${attrs({ class: c.field })}>${icon ? `<span${attrs({ class: c.icon, 'aria-hidden': 'true' })}>${icon}</span>` : ''}<input${attrs({ class: c.control, id: fieldId, name, type: t, placeholder, value, required, disabled, autocomplete: autocomplete ?? AUTOCOMPLETE_BY_TYPE[t], inputmode: INPUT_MODE[t], 'aria-invalid': invalid ? 'true' : undefined, 'aria-describedby': helperId })}></div>
${helper ? `  <p${attrs({ class: c.helper, id: helperId })}>${esc(helper)}</p>\n` : ''}</div>`;
}

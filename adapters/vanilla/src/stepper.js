// Adaptador HTML sobre specs/components/stepper.spec.json (specs/requirements/stepper.a11y.md).
// content.items: array de textos o un string separado por comas.
import { stepper, cx } from '@ds/core';
import { attrs } from './_html.js';
import { renderStep } from './step.js';

export function renderStepper({ current, ariaLabel = 'Pasos', class: extra } = {}, { items } = {}) {
  const list = Array.isArray(items) ? items : String(items ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  const n = Number(current) || 1;
  const steps = list.map((label, i) => renderStep({ state: i + 1 < n ? 'done' : i + 1 === n ? 'current' : 'todo', first: i === 0, last: i === list.length - 1 }, { label }));
  return `<ol${attrs({ class: cx(stepper().root, extra), role: 'list', 'aria-label': ariaLabel })}>${steps.join('')}</ol>`;
}

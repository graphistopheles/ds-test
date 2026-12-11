// Adaptador HTML sobre specs/components/step.spec.json (specs/requirements/stepper.a11y.md).
import { step, cx, icons } from '@ds/core';
import { attrs, esc } from './_html.js';

const CHECK = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" focusable="false"><path d="${icons.check}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const STATUS = { done: 'Completado', current: 'En curso', todo: 'Pendiente' };

export function renderStep({ state = 'todo', first = false, last = false, statusText, class: extra } = {}, { label } = {}) {
  const s = STATUS[state] ? state : 'todo';
  const c = step({ state: s, first, last });
  return `<li${attrs({ class: cx(c.root, extra), 'aria-current': s === 'current' ? 'step' : undefined })}><span${attrs({ class: c.track, 'aria-hidden': 'true' })}><span${attrs({ class: c.lineStart })}></span><span${attrs({ class: c.marker })}><span${attrs({ class: c.icon })}>${CHECK}</span></span><span${attrs({ class: c.lineEnd })}></span></span><span${attrs({ class: c.label })}>${esc(label)}</span><span${attrs({ class: c.status })}>${esc(statusText ?? STATUS[s])}</span></li>`;
}

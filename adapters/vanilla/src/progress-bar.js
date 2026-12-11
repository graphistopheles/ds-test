// Adaptador HTML sobre specs/components/progressbar.spec.json (specs/requirements/progressbar.a11y.md).
import { progressBar, cx, dataPercent } from '@ds/core';
import { attrs, esc } from './_html.js';

export function renderProgressBar({ value, max, label, class: extra } = {}, { startText, endText } = {}) {
  const c = progressBar();
  const end = endText ? `<span${attrs({ class: c.endText })}>${esc(endText)}</span>` : '';
  return `<div${attrs({ class: cx(c.root, extra) })}><div${attrs({ class: c.track, role: 'img', 'aria-label': label })}><div${attrs({ class: c.fill, style: `width: ${dataPercent(value, max)}%` })}></div></div><div${attrs({ class: c.labels })}><span${attrs({ class: c.startText })}>${esc(startText)}</span>${end}</div></div>`;
}

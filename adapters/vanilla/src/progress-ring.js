// Adaptador HTML sobre specs/components/progressring.spec.json (specs/requirements/progressring.a11y.md).
// Medidas del círculo en unidades del viewBox (ADR-0016): el tamaño real lo da el contrato.
import { progressRing, cx, dataPercent } from '@ds/core';
import { attrs, esc } from './_html.js';

const CIRCLE = { cx: 40, cy: 40, r: 34, fill: 'none', stroke: 'currentColor', 'stroke-width': 6 };

export function renderProgressRing({ value, max, label, class: extra } = {}, { valueText } = {}) {
  const c = progressRing();
  const p = dataPercent(value, max);
  const arc = p > 0 ? `<circle${attrs({ class: c.fill, ...CIRCLE, 'stroke-linecap': 'round', pathLength: 100, 'stroke-dasharray': 100, 'stroke-dashoffset': 100 - p, transform: 'rotate(-90 40 40)' })}></circle>` : '';
  return `<div${attrs({ class: cx(c.root, extra) })}><svg${attrs({ class: c.drawing, viewBox: '0 0 80 80', role: 'img', 'aria-label': label })}><circle${attrs({ class: c.track, ...CIRCLE })}></circle>${arc}</svg><span${attrs({ class: c.valueText })}>${esc(valueText)}</span></div>`;
}

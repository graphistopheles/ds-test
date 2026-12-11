// Adaptador HTML sobre specs/components/segmentoption.spec.json (specs/requirements/segmentedcontrol.a11y.md).
import { segmentOption, cx } from '@ds/core';
import { attrs, esc } from './_html.js';

export function renderSegmentOption({ selected = false, value, class: extra } = {}, { label } = {}) {
  const on = selected === true;
  return `<button${attrs({ type: 'button', class: cx(segmentOption({ selected: on }).root, extra), 'aria-pressed': String(on), value })}>${esc(label)}</button>`;
}

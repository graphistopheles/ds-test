// Adaptador HTML sobre specs/components/segmentedcontrol.spec.json (specs/requirements/segmentedcontrol.a11y.md).
// `content.items`: array de { label, value, selected } o un string separado por comas; "*" al final marca la elegida.
import { segmentedControl, cx } from '@ds/core';
import { attrs } from './_html.js';
import { renderSegmentOption } from './segment-option.js';

const toItems = (items) =>
  (Array.isArray(items) ? items : String(items ?? '').split(','))
    .map((i) => {
      if (typeof i === 'object' && i !== null) return i;
      const t = String(i).trim();
      const label = t.replace(/\*$/, '').trim();
      return { label, value: label, selected: t.endsWith('*') };
    })
    .filter((i) => i.label !== '');

export function renderSegmentedControl({ ariaLabel = 'Opciones', class: extra } = {}, { items } = {}) {
  const options = toItems(items).map((i) => renderSegmentOption({ selected: i.selected === true, value: i.value }, { label: i.label })).join('');
  return `<div${attrs({ class: cx(segmentedControl().root, extra), role: 'group', 'aria-label': ariaLabel })}>${options}</div>`;
}

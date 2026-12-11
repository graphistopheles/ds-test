// Adaptador HTML sobre specs/components/icon.spec.json (specs/requirements/icon.a11y.md). Trazo en unidades del viewBox (ADR-0017).
import { icon, iconPath, cx } from '@ds/core';
import { attrs } from './_html.js';

export function renderIcon({ name, size, label, class: extra } = {}) {
  const c = icon({ size });
  const d = iconPath(name);
  if (!d) return '';
  return `<span${attrs({ class: cx(c.root, extra), role: label ? 'img' : undefined, 'aria-label': label || undefined, 'aria-hidden': label ? undefined : 'true' })}><svg${attrs({ class: c.glyph, viewBox: '0 0 24 24', fill: 'none', focusable: 'false', 'aria-hidden': 'true' })}><path${attrs({ d, stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })}></path></svg></span>`;
}

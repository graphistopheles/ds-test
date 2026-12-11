// Adaptador HTML sobre specs/components/button.spec.json (specs/requirements/button.a11y.md).
// renderButton(props, content) → string HTML. `content.label` es texto (se escapa); `content.icon` es HTML de confianza (SVG).
import { button, cx, safeHref } from '@ds/core';
import { attrs, esc } from './_html.js';

export function renderButton({ variant, size, brand = false, disabled = false, href, type = 'button', class: extra, ariaLabel } = {}, { label, icon } = {}) {
  const c = button({ variant, size, brand, disabled, href, type });
  const inner = `<span${attrs({ class: c.label })}>${esc(label)}</span>${icon ? `<span${attrs({ class: c.icon })} aria-hidden="true">${icon}</span>` : ''}`;
  // Un enlace nunca se deshabilita (button.a11y.md); el href pasa por safeHref (sin javascript:, data:…).
  if (href) return `<a${attrs({ class: cx(c.root, extra), href: safeHref(href), 'aria-label': ariaLabel })}>${inner}</a>`;
  return `<button${attrs({ class: cx(c.root, extra), type: ['button', 'submit', 'reset'].includes(type) ? type : 'button', disabled, 'aria-label': ariaLabel })}>${inner}</button>`;
}

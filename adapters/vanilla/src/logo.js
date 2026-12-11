// Adaptador HTML sobre specs/components/logo.spec.json (specs/requirements/logo.a11y.md). Dibujo: ADR-0018.
import { logo, logoSrc, cx } from '@ds/core';
import { attrs } from './_html.js';

export function renderLogo({ size, label = 'Marca', class: extra } = {}) {
  const c = logo({ size });
  return `<span${attrs({ class: cx(c.root, extra) })}><img${attrs({ class: c.image, src: logoSrc, alt: label })}></span>`;
}

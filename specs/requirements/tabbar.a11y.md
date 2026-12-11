# TabBarItem y TabBar · accesibilidad y contenido

- MUST: son navegación, no un `tablist`: `<nav aria-label>` con enlaces y `aria-current="page"` en la sección actual.
- MUST: exactamente una sección actual.
- MUST: la sección actual se distingue por algo más que el color: peso del texto (WCAG 1.4.1).
- MUST: el icono es decorativo (`aria-hidden`) y el texto siempre está visible.
- MUST: cada enlace muestra foco visible y mide al menos 44px de alto.
- SHOULD: 3 a 5 secciones con una palabra cada una.

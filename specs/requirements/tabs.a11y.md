# Tab y Tabs · accesibilidad y contenido

- MUST: son navegación, no un `tablist`: `<nav aria-label>` con enlaces y `aria-current="page"` en la vista actual. No se usa `role="tab"` ni flechas de teclado; se recorre con Tab como cualquier enlace.
- MUST: exactamente una vista actual por grupo.
- MUST: la vista actual se distingue por algo más que el color: peso del texto e indicador inferior (WCAG 1.4.1).
- MUST: cada enlace muestra foco visible.
- SHOULD: si las vistas cambian sin navegar (paneles en la misma página), es otro patrón: tablist ARIA con paneles.
- SHOULD: nombres de 1 a 3 palabras, iguales al H1 de cada vista.

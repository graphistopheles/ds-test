# SegmentOption y SegmentedControl · accesibilidad y contenido

- MUST: el grupo es `role="group"` con nombre accesible y cada opción es un `<button type="button">` con `aria-pressed`.
- MUST: exactamente una opción elegida por grupo.
- MUST: la opción elegida se distingue por algo más que el color: fondo y peso del texto (WCAG 1.4.1).
- MUST: cada opción muestra foco visible y mide al menos 44px de alto.
- SHOULD: 2 o 3 opciones de 1 o 2 palabras. Con más, usar Select o Tabs.
- SHOULD: cambia la vista de los mismos datos; si lleva a otra página, es Tabs.

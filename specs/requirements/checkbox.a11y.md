# Checkbox · accesibilidad y contenido

- MUST: `<input type="checkbox">` nativo dentro de su `<label>`. La caja dibujada es decorativa y el input sigue en el árbol de accesibilidad (visualmente oculto, no `display: none`).
- MUST: siempre tiene nombre accesible. Con `hideLabel` la etiqueta se oculta a la vista, no a los lectores ("Seleccionar fila de [Cliente A]").
- MUST: `indeterminate` se fija en la propiedad del input (los lectores anuncian "mixto"); solo se usa en un "seleccionar todo".
- MUST: foco visible en la caja; Espacio marca y desmarca.
- MUST: borde de la caja sin marcar con contraste ≥ 3:1 (WCAG 1.4.11). Verificado en CI.
- SHOULD: la etiqueta describe el estado marcado ("Paga la primera cuota al día"), no una pregunta.

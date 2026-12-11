# Select · accesibilidad y comportamiento

- MUST: `<select>` nativo con `<label for>` visible y asociado.
- MUST: el helper se asocia con `aria-describedby`.
- MUST: con `invalid`, `aria-invalid="true"` y el helper pasa a ser el mensaje de error, que dice cómo resolver y no culpabiliza.
- MUST: borde en reposo con contraste ≥ 3:1 contra el fondo (WCAG 1.4.11). Verificado en CI.
- MUST: el chevron es decorativo (`aria-hidden`).
- MUST: selección única. Para elegir varios valores se usa otro componente (pendiente en el intake).
- SHOULD: si ninguna opción es válida por defecto, la primera opción explica qué elegir ("Elige un plan") en lugar de quedar vacía.

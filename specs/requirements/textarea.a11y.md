# Textarea · accesibilidad y contenido

- MUST: `<label for>` visible y asociado. El placeholder nunca reemplaza al label.
- MUST: helper y contador se asocian con `aria-describedby`.
- MUST: con `invalid`, `aria-invalid="true"` y el helper dice cómo resolver sin culpar.
- MUST: el borde tiene contraste de 3:1 o más con el fondo.
- MUST NOT: el contador no se anuncia con cada tecla (sin `aria-live`).

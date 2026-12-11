# Badge · accesibilidad y contenido

- MUST: no es interactivo. Si necesita acción, es otro componente (Chip/Tag interactivo).
- MUST: el significado no depende solo del color: el texto debe ser autoexplicativo ("Error", no un punto rojo).
- MUST: `tone="success" | "error"` solo para estados correcto/incorrecto, `tone="warning"` para algo que requiere atención y `tone="info"` para un proceso en curso o rehecho; para clasificar, `tone="category"`.
- MUST: `tone="brand"` solo destaca: nunca comunica un estado (correcto, error, advertencia, en curso).
- MUST: el punto de estado (`dot`) es decorativo: se marca `aria-hidden` y nunca reemplaza al texto.
- SHOULD: 1 a 3 palabras, sentence case, sin punto final. Las frases largas son una nota, no un badge.
- MAY: si el badge comunica un cambio dinámico de estado, el contenedor usa `role="status"`.

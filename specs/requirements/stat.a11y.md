# Stat · accesibilidad y contenido

- MUST: la etiqueta precede a la cifra en el orden de lectura y es texto real, no una imagen.
- MUST: no es interactivo. Si la cifra lleva a un detalle, el enlace va fuera o en una Card interactiva.
- MUST: `trend` nunca es la única señal: la cifra lleva signo ("+", "−") o una palabra ("déficit") que diga el sentido (WCAG 1.4.1).
- MUST: `trend="positive" | "negative"` solo para el sentido de un saldo o variación. Es la única excepción a la regla de feedback (ADR-0011).
- MUST: un solo `highlight="brand"` por grupo de cifras.
- SHOULD: la etiqueta se escribe en sentence case; las mayúsculas las pone el estilo (`overline-1`), así los lectores de pantalla no deletrean.
- SHOULD: cifras con separador de miles y unidad del locale ("$ 1.240.000").

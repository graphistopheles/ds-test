# Breadcrumb · accesibilidad y contenido

- MUST: `<nav aria-label="Ruta">` con una lista ordenada (`<ol>`): el orden de los niveles es parte del significado.
- MUST: los niveles anteriores son enlaces; el último es la vista actual, sin enlace y con `aria-current="page"`.
- MUST: el separador es decorativo (`aria-hidden`).
- MUST: los enlaces muestran foco visible.
- SHOULD: los nombres coinciden con el título de cada vista y se escriben en sentence case (las mayúsculas las pone el estilo).
- SHOULD: un solo breadcrumb por vista, encima del H1.

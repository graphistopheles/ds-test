# Card · accesibilidad y comportamiento

- MUST: el título es un encabezado real (`h2`–`h4` según la jerarquía de la página), aunque use el estilo `heading-h5`.
- MUST: si `interactive`, toda la card es un único `<a>`; no anidar otros enlaces o botones dentro.
- MUST: si `interactive`, el foco visible rodea la card completa.
- MUST: `selected` no depende solo del borde: la card enlace lleva `aria-current="true"`; si no es enlace, el título o la descripción lo dicen con palabras.
- SHOULD: la descripción no supera 3 líneas; el contenido largo va en la página de destino.
- SHOULD: en grillas, las cards de una misma fila tienen la misma altura.

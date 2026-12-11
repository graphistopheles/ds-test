# Note · accesibilidad y contenido

- MUST: es texto, no interactivo, y no pide una acción. Un aviso que pide actuar o informa un error es otro patrón (mensaje de feedback).
- MUST: el texto se entiende solo, sin depender del color ni de la posición.
- SHOULD: una frase en sentence case, sin punto final si es corta.
- MAY: si la nota cambia mientras el usuario está en la vista ("Actualizado 10:43"), el adaptador recibe `live` y la marca `role="status"`.

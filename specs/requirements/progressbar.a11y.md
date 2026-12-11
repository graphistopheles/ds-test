# ProgressBar · accesibilidad y contenido

- MUST: el dibujo es `role="img"` con un nombre que dice el valor ("Puesto 12 de 340"). No usa `role="progressbar"`: no es una tarea que avanza.
- MUST: todo el dato está también en texto visible con contraste de 4,5:1 o más. Un texto oculto no basta: un color de datos claro, como el ámbar, puede quedar bajo 3:1 sobre blanco (ADR-0016).
- MUST: un dato no numérico, negativo o mayor que el máximo no rompe el dibujo: se queda entre 0 y 100 %.
- MUST: si el relleno se anima, no lo hace con `prefers-reduced-motion`.
- SHOULD: los textos se leen en el orden en que se ven: inicio y final.

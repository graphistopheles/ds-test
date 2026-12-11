# Icon · accesibilidad y contenido

- MUST: sin `label`, el icono es decorativo: lleva `aria-hidden="true"`.
- MUST: con `label`, es `role="img"` con ese nombre.
- MUST: el dibujo no recibe foco (`focusable="false"`).
- MUST: un nombre que no está en `specs/icons/icons.json` no dibuja nada y avisa en desarrollo. Nunca llega al HTML.
- MUST: el color lo hereda del texto que lo rodea. Si el icono es la única señal, contrasta 3:1 o más con su fondo.
- SHOULD: un botón de solo icono lleva el nombre en el botón; el icono queda decorativo.
- SHOULD: el icono acompaña a un texto y no lo reemplaza.
- Sin adaptador de React Native: no incluye SVG (ADR-0017).

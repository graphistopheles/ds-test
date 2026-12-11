# Table, TableHeaderCell y TableCell · accesibilidad y contenido

- MUST: `<table>` nativa con `<thead>`, `<tbody>` y `<th scope="col">`; nunca una tabla hecha con `div`.
- MUST: la tabla tiene nombre: `aria-label` o `aria-labelledby` apuntando al título visible.
- MUST: una columna ordenable lleva un `<button>` dentro del `<th>`, y el `<th>` lleva `aria-sort` ("ascending", "descending" o "none"). El indicador es decorativo.
- MUST: el orden lo aplica la app; el componente solo muestra el estado y avisa con onSort.
- MUST: la caja permite desplazamiento horizontal en pantallas angostas; nada se corta.
- MUST: un checkbox de fila tiene un nombre que identifica la fila ("Seleccionar [Cliente A]").
- SHOULD: montos y cifras alineados a la derecha (`align="end"`) con su unidad.
- SHOULD: las acciones de la fila van en la última columna, con texto (no solo iconos).

# ADR-0014 · Tablas, Checkbox y estado checked

## 1. Metadata
- Autor: diseño (propuesta asistida por Claude Code, origen: Figma de producto, 8 tablas en 5 pantallas y 13 checkbox; bitácora de intake del archivo)
- Fecha: 2026-10-26
- Estado: Propuesto

## 2. Contexto
Las tablas de Finanzas comparten forma: caja con borde sutil y radio, cabecera de 37 px en Medium 12 gris, filas de 49 px con línea inferior, montos alineados a la derecha, cabeceras ordenables (⇅, ↓), una columna de selección con checkbox y las acciones al final. El checkbox es una caja de 16 px que se pinta de índigo con un check blanco al marcarse.

## 3. Problema
- Cada tabla tiene columnas distintas, y la alineación es por columna, mientras que el contrato describe partes fijas de un solo componente.
- El motor no tiene estado `checked` ni forma de ocultar un control nativo dejándolo accesible.
- El reset de las partes pone `text-align: inherit` y no colapsa los bordes de una tabla.
- Una tabla ancha necesita desplazamiento horizontal en pantallas angostas.

## 4. Alternativas
**Estructura**
1. **Composición: `Table` (caja, tabla, cabecera, cuerpo, fila) + `TableHeaderCell` (`align`, `sort`) + `TableCell` (`align`)** (elegida por diseño).
2. `Table` con `columns` y `rows` como datos. Es rígido para celdas con Badge, botones o checkbox.

**Orden**
1. **Botón dentro del `th` con `aria-sort`; la app ordena** (elegida por diseño).
2. Solo un indicador visual: no se puede ordenar con teclado.

**Checkbox**
1. **Input nativo visualmente oculto dentro de una caja dibujada; estado `checked` por CSS (`:checked`, `:has(> :checked)`) y la marca, presente siempre, con opacidad** (elegida). Funciona sin JS en HTML puro.
2. `checked` como variante controlada por props: en HTML estático la marca no seguiría al clic.
3. `accent-color` sobre el checkbox nativo: no se parece al diseño y no se puede representar en Figma.

## 5. Decisión
- Motor:
  - Estado nuevo `checked` (`:checked`, `:has(> :checked)`, y para las partes hermanas `:has(> :checked) > .parte`), con orden `hover → focus → active → checked → invalid → focus-visible → disabled`. React Native lo toma de `checked`; Figma lo dibuja como `state=checked`.
  - `layout.overflow` (`hidden | auto`), `layout.textAlign` (`start | center | end`) y `layout.visuallyHidden` (patrón "solo lectores de pantalla"; Figma no dibuja la parte y el round trip no la busca).
  - Reset de partes con `border-collapse: collapse` y `border-spacing: 0`.
  - Validador: el fondo de una parte se resuelve por su ancestro en `figma.tree`; una parte con `opacity.hidden` no se mide; `disabled` de un control oculto se comprueba en su caja.
- Semánticos nuevos: `opacity.hidden` (0) y `opacity.visible` (1).
- `Checkbox` 0.1.0 (átomo): `label > box > (input oculto + marca)` + texto. Caja `size.control.sm`, `radius.tag`, `bg.field` y `border.field` (≥ 3:1). Marcado o `indeterminate`: `bg.fill-primary` + `border.brand` y la marca visible. `hideLabel` oculta la etiqueta solo a la vista.
- `Table` 0.1.0 (organismo): caja con `surface-subtle`, `border.subtle`, `radius.surface` y `overflow: auto`, sobre una `<table>` nativa con `aria-label` o `aria-labelledby`.
- `TableHeaderCell` 0.1.0: `label-3`, `text.secondary`, `inset.compact` y línea inferior. Con `sort`: un botón con indicador (`icon.brand` cuando hay orden activo) y `aria-sort`.
- `TableCell` 0.1.0: `body-4`, `inset.compact`, línea inferior y `align`.
- En Angular, las celdas son componentes de atributo (`th[dsTableHeaderCell]`, `td[dsTableCell]`) para no romper el DOM de la tabla.

## 6. Consecuencias
- (+) Las 8 tablas y los 13 checkbox se expresan con el sistema; el checkbox funciona sin JS.
- (+) `overflow`, `textAlign`, `visuallyHidden` y `checked` sirven para otros componentes (Radio, Switch).
- (−) Filas de 45 px (49 en Figma) y cabecera de 39 (37): los paddings salen de `inset.compact`.
- (−) Radio de la caja 12 (`radius.surface`, igual que Card) frente a 8 en Figma.
- (−) `indeterminate` necesita JS (es una propiedad del input): HTML puro y Astro lo anuncian con `data-indeterminate`.
- (−) El validador cambió cómo resuelve fondos para todos los componentes; hoy no cambia ningún resultado.

## 7. Otras consideraciones
- Las acciones por fila con botones `sm` de 36 px (ADR de Button) siguen ensanchando la columna de acciones: la columna se dimensiona en la pantalla.
- Relacionados: ADR-0010 (foco delegado), ADR-0012, ADR-0013.

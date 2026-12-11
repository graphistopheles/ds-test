# ADR-0012 · Tabs como navegación e indicador de selección

## 1. Metadata
- Autor: diseño (propuesta asistida por Claude Code, origen: Figma de producto, `nav.ftabs` en 5 pantallas; bitácora de intake del archivo)
- Fecha: 2026-10-26
- Estado: Propuesto

## 2. Contexto
Las pantallas de Finanzas comparten una fila de tabs ("Resumen", "Liquidaciones y facturas", "Multas y TAG", "Bonos", "Aprobaciones", 1:175). Cada tab abre otra pantalla: son enlaces. La activa va en Medium, con un subrayado índigo de 2 px. Las demás van en Regular, en gris. Debajo hay una línea de 1 px.

## 3. Problema
- El motor no tiene un estado "actual": los estados son pseudoclases (`hover`, `focus-visible`…) y las variantes se aplican al componente entero, no a uno de sus hijos.
- El único grosor de 2 px es `border-width.focus`, reservado para el foco.
- "Tabs" sugiere un `tablist` ARIA (paneles en la misma página, flechas de teclado), y aquí no lo es.

## 4. Alternativas
**Semántica**
1. **Navegación por enlaces con `aria-current="page"`** (elegida por diseño). Funciona sin JS y con el router de cada framework.
2. `tablist` ARIA con paneles. Requiere JS y gestión de foco en cada framework, para un caso que es navegación.

**Vista actual**
1. **Dos componentes: `Tab` (átomo, enlace con prop `current`) y `Tabs` (molécula que los agrupa)** (elegida). Usa variantes, que ya existen.
2. Estado nuevo `current` (`[aria-current]`) en el motor. Toca el esquema, el orden de estados, React Native y el motor de Figma.

**Grosor del indicador**
1. **Semántico `border-width.indicator` (alias de `border-width.2`)** (elegida por diseño).
2. Reutilizar `border-width.focus`: acopla el foco y la selección.
3. 1 px: más fino que el diseño.

## 5. Decisión
- `Tab` 0.1.0 (átomo): `<a>` de `size.interactive.md` (44 px) con `body-4` y `text.secondary`. Con `current`: `label-2`, `text.primary`, borde inferior `border-width.indicator` + `color.border.brand` y `aria-current="page"`. Hover pasa a `text.primary`.
- `Tabs` 0.1.0 (molécula): `<nav aria-label>` con borde inferior `border-width.default` + `color.border.subtle`, y fila de `Tab` con `space.inline.md`.
- Semántico nuevo `border-width.indicator` = `{border-width.2}`. `color.border.brand` amplía su uso al indicador de selección.
- `specs/requirements/tabs.a11y.md`: no es un `tablist`; una sola vista actual; se distingue por peso e indicador, no solo por color.
- Junto con este PR: `Breadcrumb` 0.1.0 (`nav > ol`, `aria-current`) y `Note` 0.1.0 (recuadro informativo), sin tokens nuevos. Las líneas con filete izquierdo de Figma (`span.note`) son anotaciones de diseño y no entran al sistema.
- Prueba `disabled` después de `hover` (`tests/core.test.mjs`): pasa a comprobarse por componente, porque `Tab` declara hover sin disabled.

## 6. Consecuencias
- (+) La navegación entre pantallas de Finanzas se expresa con el sistema, sin JS.
- (+) El grosor del foco y el de la selección pueden cambiar por separado.
- (−) Separación entre tabs de 16 px (20 en Figma): no hay `space.inline` de 20.
- (−) Alto de tab de 44 px (40–42 en Figma) para cumplir el mínimo táctil.
- (−) Si en el futuro hace falta un `tablist` real (paneles en la misma página), será otro componente.

## 7. Otras consideraciones
- En el playground conviven varias navegaciones: cada una recibe un nombre único (axe `landmark-unique`).
- Relacionados: ADR-0004, ADR-0010, ADR-0011.

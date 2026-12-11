# SideNav y SideNavItem · accesibilidad y contenido

- MUST: `<nav aria-label>` con enlaces; la sección actual lleva `aria-current="page"`.
- MUST: exactamente una sección actual.
- MUST: la sección actual se distingue por algo más que el color: fondo y peso del texto (WCAG 1.4.1).
- MUST: cada enlace muestra foco visible y se recorre con Tab en el orden visual.
- MUST: si la marca es un logo, lleva texto alternativo con el nombre del producto.
- SHOULD: si hay otra navegación en la página (Tabs, Breadcrumb), cada `nav` tiene un nombre distinto ("Principal", "Secciones de Finanzas", "Ruta").
- SHOULD: en pantallas angostas se oculta tras un botón de menú (pendiente de diseño).

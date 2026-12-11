# ADR-0013 · Navegación principal y bordes por lado

## 1. Metadata
- Autor: diseño (propuesta asistida por Claude Code, origen: Figma de producto, `nav.side` en 7 pantallas; bitácora de intake del archivo)
- Fecha: 2026-10-26
- Estado: Propuesto

## 2. Contexto
Las 7 pantallas comparten una navegación lateral idéntica (1:121): 220 px, fondo de superficie, borde derecho de 1 px, el nombre del producto arriba y 12 enlaces de 35 px. La sección actual lleva fondo `#EEF0FF` y texto Medium `#4338CA`.

## 3. Problema
- El esquema solo admite borde completo (`border-width`) o los lados superior e inferior. Además, el motor de Figma y la proyección solo implementaban el inferior.
- La sección actual necesita una variante por ítem, igual que la tab activa (ADR-0012).

## 4. Alternativas
**Borde lateral**
1. **Bordes por lado `border-{top,right,bottom,left}-width` en esquema, CSS, React Native, motor y proyección** (elegida).
2. Separar la nav del contenido solo por el color de fondo. En Light el contraste entre `surface-subtle` y `canvas` es casi nulo.
3. Un divisor como parte aparte. Agrega una capa sin contenido.

**Estructura**
1. **`SideNavItem` (átomo, enlace con `current`) + `SideNav` (organismo: marca y lista)** (elegida), con el mismo patrón que `Tab` + `Tabs`.
2. Reutilizar `Tab`. El aspecto y el uso son distintos (principal frente a secciones hermanas).

## 5. Decisión
- Esquema: `border-left-width` y `border-right-width`, junto a `border-top-width` y `border-bottom-width`. El motor de Figma pinta cualquier combinación de lados con `stroke<Lado>Weight` ligado a la variable, y la proyección espera `stroke-<lado>`.
- `SideNavItem` 0.1.0: `size.interactive.sm` (36 px, decisión de diseño), `inset.sm`, `radius.interactive`, `body-4` y `text.secondary`. Hover con `surface-secondary` y `text.primary`. Con `current`: `bg.brand-subtle`, `text.brand` (`#4F46E5`, decisión de diseño frente a `#4338CA`), `label-2` y `aria-current="page"`.
- `SideNav` 0.1.0 (organismo): `<nav aria-label="Principal">` con `surface-subtle`, `border-right-width` y `border.subtle`, padding `inset.md`/`inset.lg`, marca en `label-2` y lista con `stack.xs`.
- Alcance: escritorio, sin iconos ni grupos. El menú móvil queda pendiente de diseño; en React Native es el contenido del drawer de la app.

## 6. Consecuencias
- (+) La navegación de las 7 pantallas sale de un solo contrato.
- (+) Cualquier componente puede usar un borde de un solo lado sin un token nuevo.
- (−) La separación entre ítems es de 4 px (2 en Figma) y el alto de 36 (35).
- (−) La marca es un slot de texto. Un logo en imagen necesita su texto alternativo en el adaptador.

## 7. Otras consideraciones
- Relacionados: ADR-0010 (foco delegado), ADR-0012 (Tab/Tabs).

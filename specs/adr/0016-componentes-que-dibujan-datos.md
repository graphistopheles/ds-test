# ADR-0016 · Componentes que dibujan datos

## 1. Metadata
- Autor: Claude Code, a pedido del equipo de diseño
- Fecha: 2026-12-02
- Estado: Aceptado (2026-12-02)

## 2. Contexto
La pantalla Inicio de la app secundaria (Figma de la app secundaria) usa piezas cuya forma depende de un número:

| Pieza en Figma | Qué cambia con el dato |
|---|---|
| Progress Bar | El largo del relleno |
| Position Ring | El largo del arco |
| Line Chart | La posición de los puntos y la línea |
| Bar Chart | El alto de cada barra |

La app ya dibuja dos de ellas por su cuenta: `components/driver-home/rank-gauge.tsx` (anillo en SVG) y `components/driver-home/earnings-chart.tsx` (gráfico de ganancias con modos, gestos, vibración y proyecciones).

## 3. Problema
1. **Forma.** Un contrato describe valores fijos (ADR-0003). No hay dónde decir "el relleno mide lo que diga el dato". El esquema no tiene `fill`, `stroke` ni grosor de trazo para SVG.
2. **Color.** No hay tokens para datos. Los existentes no sirven en todos los temas:

| Color de datos (producto secundario) | Sobre blanco | Sobre `bg.canvas` claro | Sobre `bg.fill-muted` claro |
|---|---|---|---|
| `brand.500` `#FE9307` (Figma) | 2,24:1 | 2,14:1 | 1,82:1 |
| `brand.600` `#CE7919` | 3,29:1 | 3,16:1 | 2,69:1 |
| `brand.700` `#A26017` | 4,97:1 | 4,77:1 | 4,05:1 |

   Un gráfico necesita 3:1 (WCAG 1.4.11) en las partes que hacen falta para entenderlo. El ámbar 500 no llega en claro, así que el dibujo no puede ser la única forma de conocer el dato.
3. **Pista.** En oscuro, `bg.fill-muted` y `bg.surface-subtle` son el mismo color (`#374151`): la pista de una barra desaparece sobre una card.

## 4. Alternativas
1. **Dejarlo todo en cada app.** No cambia el sistema. Cada app repite colores, medidas y accesibilidad.
2. **Todo en el sistema, gráficos incluidos.** Un solo lugar. Obliga a escribir un motor de gráficos para seis frameworks, con gestos y proyecciones que hoy solo necesita una app.
3. **Dos niveles** (propuesta): las formas simples van al sistema; los gráficos quedan en la app y usan los colores del sistema.
4. **Adoptar una librería de gráficos** (por ejemplo Recharts, que ya es dependencia de la app). No cubre los seis frameworks.

## 5. Decisión
**Nivel 1, en el sistema: `ProgressBar` y `ProgressRing`.** Un solo valor, sin interacción.
- El contrato define pista, relleno, medidas y texto con tokens, como cualquier componente.
- El dato es la única medida que no es un token. El adaptador lo convierte en porcentaje entre 0 y 100: ancho en la barra y `stroke-dashoffset` con `pathLength="100"` en el anillo. El lint ya permite `%`.
- `value` y `max` llegan como texto numérico, porque el esquema no tiene tipo `number`. Agregarlo queda fuera de este ADR.
- En el anillo, el color del trazo sale de `currentColor` y `color`, así el esquema no necesita `stroke`. El grosor se fija en unidades del `viewBox`: es geometría, no una medida de diseño.
- Una parte que dibuja lleva `"drawing": true` en `anatomy`. `validate` rechaza `color.data.*` fuera de ellas, texto o interacción dentro de ellas, y un componente con dibujo sin texto visible obligatorio.
- Medidas elegidas (2026-12-02): anillo de 112 px (`size.112` → `size.data.ring`, nuevos) y barra de 8 px (`space.inset.xs` arriba y abajo, existente).
- `layout.overlay` (nuevo) pone el valor sobre el anillo.
- React Native no incluye SVG. `ProgressRing` no tendría adaptador allí hasta decidir si se agrega `react-native-svg`. La app secundaria no usa React Native.

**Nivel 2, en la app: Line Chart y Bar Chart.**
- El sistema entrega los colores y los requisitos, no el componente.
- La app elige cómo dibujarlos y sigue pasando `lint:consumption`.
- Pasan al sistema cuando una segunda app los necesite.

**Tokens semánticos nuevos: `color.data.*`.** Se separan de `icon` y `border` para que cambiar un gráfico no cambie un icono.

| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| `color.data.accent` | `brand.500` | `brand.300` (secundario: `brand.500`) | Línea, relleno, arco y barra activa |
| `color.data.accent-subtle` | `brand.200` | `brand.800` | Área bajo la línea y otras barras. Decorativo |
| `color.data.track` | `neutral.200` | `neutral.800` | Pista. Decorativa |

- Al depender de `brand.*`, cada producto recibe su marca: índigo en la marca principal, ámbar `#FE9307` en el producto secundario. En oscuro, el producto secundario sobrescribe `accent` con `brand.500` (`product/secundario.dark.json`), como `brand/primary` en Figma: 4,61:1 sobre `#374151` y 7,93:1 sobre `#111827`.
- **Decisión de diseño (2026-12-02): los datos usan el ámbar de Figma, `#FE9307`, también en claro.**
- En el producto secundario, en claro, `accent` da 2,24:1 sobre blanco, menos que 3:1. Por eso el dibujo es **decorativo**: ningún dato se puede conocer solo por él. `validate` no mide `color.data.*`; mide el texto que lo acompaña.
- `color.data.*` no se usa en textos, iconos, bordes de controles ni foco. El esquema solo los acepta en las partes de dibujo.
- Los degradados de Figma se mantienen como decoración: van de `accent-subtle` al fondo y no son la única señal del dato.

**Accesibilidad (MUST).**
- `ProgressBar` y `ProgressRing`: `role="img"` con un nombre que dice el valor ("Puesto 12 de 340"). No se usa `progressbar`, porque no es una tarea que avanza.
- El valor se muestra también como texto visible, con contraste de 4,5:1 o más. Es la condición para usar `#FE9307` en claro.
- Los gráficos de la app muestran **todos** sus datos en texto visible: cada valor rotulado, o una tabla junto al gráfico. Un texto oculto para lectores de pantalla no basta, porque el problema es de baja visión.
- Con `prefers-reduced-motion` no se anima el relleno.

## 6. Consecuencias
**A favor**
- Los números, colores y reglas de accesibilidad son iguales en todas las apps.
- No hay que mantener un motor de gráficos.
- `rank-gauge.tsx` se puede reemplazar por `ProgressRing`.

**En contra**
- En claro, la línea y el relleno no llegan a 3:1: se cumple solo mientras todo el dato esté también en texto visible.
- El gráfico de línea actual de Figma solo rotula un valor (`$441`). Hay que mostrar los demás antes de usarlo.
- El contraste del dibujo queda sin comprobación automática.
- Line Chart y Bar Chart pueden verse distintos si otra app los dibuja a su manera.
- El lint no detecta una medida literal escrita en unidades de `viewBox`: queda a cargo de la revisión.

**Cambios si se acepta**
- `specs/tokens/semantic/color.light.json` y `color.dark.json`: grupo `data` (minor).
- `specs/tokens/product/secundario.dark.json`: `color.data.accent` → `brand.500`.
- `specs/schema/component.schema.json` y `scripts/validate-specs.mjs`: `color.data.*` solo en partes de dibujo, sin medir su contraste.
- `scripts/figma-*` y `scripts/lib/figma-projection.mjs`: revisar que proyecten el grupo nuevo.
- Dos contratos nuevos, con requisitos, adaptadores y pruebas.

## 7. Otras consideraciones
- **Descartado: `brand.600` (`#CE7919`) en claro.** Daba 3,29:1 sobre blanco, pero se alejaba del ámbar de Figma. Si algún gráfico no puede mostrar todo su dato en texto, hay que volver a esta opción.
- **El anillo es un arco parcial**, como en el componente de Figma y en la app. En la pantalla original es un círculo completo. Con 0 % no se dibuja arco.
- **Medido en la marca principal:** `brand.500` da 6,29:1 sobre blanco en claro y `brand.300` da 4,50:1 sobre `#374151` en oscuro.
- Relacionados: ADR-0002 (capas), ADR-0003 (contrato y generación), ADR-0011 (Stat), ADR-0015 (modo de producto).

> **Nota de la plantilla:** este ADR se escribió para el primer cliente del sistema. En la plantilla, el producto de ejemplo se llama `secundario` y su marca es `#F59E0B`; las cifras de contraste de arriba se midieron con `#FE9307`. `npm run check` vuelve a medir con los valores reales.

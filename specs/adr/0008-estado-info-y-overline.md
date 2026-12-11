# ADR-0008 · Estado info, neutros fríos y estilo overline

## 1. Metadata
- Autor: diseño (propuesta asistida por Claude Code, origen: Figma de producto, 7 pantallas de Finanzas; bitácora de intake del archivo)
- Fecha: 2026-10-26
- Estado: Propuesto

## 2. Contexto
El intake de las pantallas de Finanzas del producto principal (ADR-0007) midió 1 822 nodos ligados a una biblioteca con otra nomenclatura. Tres hallazgos no tienen lugar en el sistema:
- **Estados de proceso**: los chips de liquidación usan seis tonos. Verde (Aprobada), ámbar (Por revisar) y rojo ya son `success`, `warning` (ADR-0006) y `error`. Azul (`#3B82F6`, "Calculando", nodo 1:365), violeta (`#8B5CF6`, "Versión 2 · reliquidada", 1:665) y gris ("Borrador", 1:940) no lo son.
- **Neutros**: el diseño usa grises fríos (`#111827` texto ×311, `#5B6472` ×259, `#E6E8EC` bordes ×362); la rampa `neutral` del repo es cálida.
- **Tracking de 6 %** en etiquetas en mayúsculas (×31: "RECAUDACIÓN", "FINANZAS / RESUMEN", 1:153); la escala `letter-spacing` llega a `wider` (0.02em).

## 3. Problema
- La regla 4 de `AGENTS.md` prohíbe usar paletas categóricas para estado: `category-blue` no puede comunicar "en curso". Sin un semántico, cada pantalla elige su azul.
- El sistema no tiene rampa violeta y añadirla solo para un estado (1 uso) abriría una séptima tonalidad de feedback.
- Un tracking sin token queda como valor suelto en los componentes.

## 4. Alternativas
**Estados en curso / rehecho**
1. **Rampa primitiva `info` desde `#3B82F6` y semánticos `color.*.info`** (elegida por diseño). El azul es el de Figma; "Reliquidada" usa `info` en vez de violeta.
2. Reutilizar la rampa `blue` (como ADR-0006 hizo con `amber`). Sin primitivos nuevos, pero `blue.500` es `#0084C6`, más cian que el diseño. Descartada por diseño.
3. Usar `category-blue`. Contradice la regla 4. Descartada.

**Borrador**
1. **Neutros existentes** (`color.bg.fill-muted`, `color.text.secondary`), como el badge default (elegida): un estado sin carga no necesita token propio.
2. Semántico `color.*.neutral`. Duplica valores que ya existen. Descartada.

**Neutros**
1. **Reemplazar los valores de `neutral` 50–950 por la rampa fría** sin renombrar pasos (elegida).
2. Conservar la rampa cálida y ajustar. Cambia el tono de todas las pantallas. Descartada por diseño.

**Tracking**
1. **Primitivo `letter-spacing.widest` = 0.06em y estilo `typography.overline-1`** (elegida).
2. Ajustar a `wider` (0.02em). Cambia la intención tipográfica. Descartada por diseño.

## 5. Decisión
- Marca: `brand` regenerada desde `#4F46E5` (OKLCH, `npm run init`); el hover de Figma `#4338CA` cae en `brand.600` (`#4237C6`).
- `neutral`: 50 `#FFFFFF` · 100 `#FAFAFB` · 150 `#F5F6F8` · 200 `#E6E8EC` · 300 `#D3D7DE` · 400 `#B4BAC4` · 500 `#9CA3AF` · 600 `#7D8593` · 700 `#6B7280` · 800 `#5B6472` · 900 `#374151` · 950 `#111827`.
- Primitivo `info` 50–950 desde `#3B82F6` en `specs/tokens/primitives/color.json`.
- Semánticos nuevos:

  | Token | Light | Dark |
  |---|---|---|
  | `color.bg.info` | `info.50` | `info.950` |
  | `color.text.info` | `info.700` | `info.300` |
  | `color.border.info` | `info.600` | `info.400` |
  | `color.icon.info` | `info.600` | `info.400` |

- Pares `text.info` / `bg.info` y `text.info` / `bg.surface-subtle` añadidos a `GLOBAL_PAIRS` en `scripts/validate-specs.mjs`.
- `letter-spacing.widest` = 0.06em y `typography.overline-1` (12 px, 500, `line-height.135`, `widest`) → text style `Overline/Overline 1`.
- `specs/requirements/general.md`: `info` es feedback y se consume solo por `color.*.info`; "borrador" usa neutros.
- Dark (derivado, sin diseño): `color.bg.fill-muted` pasa a `neutral.900` y `fill-muted-hover` a `neutral.800`, porque con la rampa fría `text.secondary` sobre `neutral.800` daba 4,14:1 en el badge neutro.

## 6. Consecuencias
- (+) Seis estados de liquidación con token y contraste verificado en Light y Dark.
- (+) Cambios aditivos en tokens (minor); ningún contrato de componente cambia de API.
- (−) Cambio visual en todo el sistema: marca índigo y grises fríos (patch de valores).
- (−) Dos ajustes impuestos por los gates sobre lo dibujado en Figma:
  - borde de input `#D3D7DE` da 1,44:1 sobre blanco (< 3:1, WCAG 1.4.11): los campos siguen con `color.border.field` (`neutral.600`, 3,72:1);
  - texto *muted* / placeholder `#8B93A1` da 2,97:1: pasa a `color.text.tertiary` (`neutral.700`, 4,63:1).
- (−) "Reliquidada" pierde el violeta; si se necesita distinguirla de "Calculando", irá con icono (F4, `Badge`).
- (−) Hay dos azules en el sistema: `info` (estado) y `blue` (categoría). La separación depende del nombre del semántico.

## 7. Otras consideraciones
- La variante `tone` de `Badge` con `info` y punto de estado llega en el PR de componentes (F4 del intake).
- Dark y mobile son derivados: quedan pendientes de revisión de diseño.
- Relacionados: ADR-0002, ADR-0004, ADR-0006, ADR-0007.

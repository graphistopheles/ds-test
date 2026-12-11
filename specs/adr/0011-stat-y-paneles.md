# ADR-0011 · Stat, sentido de una cifra y paneles

## 1. Metadata
- Autor: diseño (propuesta asistida por Claude Code, origen: Figma de producto, 16 tarjetas KPI y 8 paneles en 5 pantallas; bitácora de intake del archivo)
- Fecha: 2026-10-26
- Estado: Propuesto

## 2. Contexto
Finanzas muestra cifras clave en tarjetas: etiqueta en mayúsculas, cifra de 20 o 24 px, total ("/ 18") o nota opcional ("Recaudación" 1:192, "Liquidaciones" 1:465). Cuatro van destacadas con borde índigo o ámbar ("= Líquido a pagar" 1:213, "Aprobadas sin factura" 1:484). Las cifras con déficit van en rojo y las de superávit en verde (1:238, 1:243). Además hay 8 paneles con un título de 16 px y contenido libre (formularios y listas: "Crear bono" 1:1329, "Fechas" 1:1744).

## 3. Problema
- `Card` agrupa contenido con título, descripción y pie: no es una cifra con etiqueta.
- La regla 4 de `AGENTS.md` reserva `success` y `error` para correcto e incorrecto, y un déficit no es un error.
- No existe un borde de acento no interactivo: `color.border.focus` es solo para el foco.
- `typography.overline-1` (ADR-0008) no pone mayúsculas, y ni los tokens ni el esquema tienen `text-transform`.
- `Card` no tiene un slot de contenido libre ni un título más chico.

## 4. Alternativas
**Cifra clave**
1. **Componente nuevo `Stat`** (elegida): molécula con `label`, `value`, `total` y `caption`.
2. Variante de `Card`. Mezcla dos propósitos en un componente.

**Sentido de la cifra**
1. Semánticos `color.text.positive` / `negative` sobre las rampas success y error.
2. **Usar `color.text.success` / `error`, con la excepción escrita** (elegida por diseño).
3. Sin color, solo con el signo.

**Destacado**
1. **Borde de 1 px con `color.border.brand` o `color.border.warning`, más la etiqueta del mismo tono** (elegida por diseño).
2. Borde de 2 px con `border-width.emphasis` nuevo.

**Paneles**
1. **`Card` con slot `body`, `size=sm` (título `label-1`) y `padding=comfortable`** (elegida por diseño).
2. Describirlos como regiones de pantalla en F5.

## 5. Decisión
- `Stat` 0.1.0 (`proposed`, molécula). Props: `size` (`md` → `heading-h5`, padding `inset.md` · `lg` → `heading-h4`, `inset.comfortable`), `highlight` (`none | brand | warning`) y `trend` (`neutral | positive | negative` → `color.text.success | error`). Etiqueta con `overline-1` en mayúsculas.
- **Excepción a la regla 4**: `trend` puede usar `success` y `error` para el sentido de un saldo o variación, siempre con signo o palabra (WCAG 1.4.1). Queda escrita en `specs/requirements/general.md` y `stat.a11y.md`. Es la única excepción.
- Semántico nuevo `color.border.brand` (`brand.500` / Dark `brand.300`): borde de acento no interactivo.
- Mayúsculas como propiedad del estilo tipográfico: `$extensions: { "ds.text-case": "uppercase" }` en `typography.overline-1`. De ahí salen CSS `text-transform`, React Native `textTransform` y el `textCase` del text style de Figma. El texto se escribe en sentence case. (Enmienda del 2026-10-26: la primera versión usaba `layout.case` por componente, pero en Figma cambiar `textCase` en la capa desvincula el text style, así que se descartó.)
- `Card` 1.1.0 → 1.2.0 (minor): slot `body` (los adaptadores ya aceptaban `children`/`body`), `size` (`sm` → título `label-1`), `padding` suma `comfortable` (20 px).
- Dark (derivado): `color.text.brand` pasa a `brand.200` y `color.text.error` a `error.200`, porque sobre `surface-subtle` daban 4,50:1 y 3,79:1.

## 6. Consecuencias
- (+) Las 16 tarjetas KPI y los 8 paneles se expresan con el sistema, con contraste verificado en ambos temas.
- (+) Cambios aditivos: `Card` minor, `Stat` nuevo, un semántico.
- (−) La regla 4 tiene una excepción: un revisor debe comprobar que `trend` solo se use en cifras con signo.
- (−) El borde destacado mide 1 px (1,5 en Figma).
- (−) El título de los paneles pasa de Semi Bold a Medium (`label-1`, 500).
- (+) Como la mayúscula vive en el text style, el round trip la cubre: si alguien la cambia en una capa, el estilo se desvincula y el extractor lo reporta.

## 7. Otras consideraciones
- Los paneles grandes de "Detalle de liquidación" (1:699, 1:810: listas de líneas con subtotales) usan `Card` con `body`; sus filas son un patrón aparte (lista de importes) que se evalúa en F5.
- Relacionados: ADR-0004, ADR-0006, ADR-0008, ADR-0010.

# ADR-0009 · Badge: indicador de estado, tonos warning e info

## 1. Metadata
- Autor: diseño (propuesta asistida por Claude Code, origen: Figma de producto, `span.chip` en 7 pantallas; bitácora de intake del archivo)
- Fecha: 2026-10-26
- Estado: Propuesto

## 2. Contexto
El intake midió 31 chips en las pantallas de Finanzas. Los de estado ("Por revisar" 1:314, "Aprobada" 1:389, "Calculando" 1:365, "Pausado" 1:1489) llevan un punto de 6 px del color del tono y un borde al 18–25 % del mismo color. `Badge` 1.0.0 solo tiene `neutral`, `success`, `error` y `category`, sin indicador ni borde. Los tokens `warning` (ADR-0006) e `info` (ADR-0008) ya existen.

## 3. Problema
- Con `warning` e `info`, la prop `tone` tiene 6 valores y el esquema limita `variants` a 5 valores visuales por prop.
- El punto necesita color por tono, pero solo existen `color.icon.warning` e `color.icon.info`: faltan `success` y `error`.
- La escala de `size` empieza en 16 px: un punto de 6 px no tiene token.

## 4. Alternativas
**Límite de 5 valores**
1. **Estilos de `tone` en `compounds`** (elegida por diseño), como ya hace `category` con 7 valores. La API no cambia (minor).
2. Separar `tone` (feedback) y `category`. Más limpio, pero quitar `tone=category` es major.
3. Subir el límite del esquema a 6 con un ADR global.

**Punto de estado**
1. **Prop booleana `dot` y parte opcional `indicator`** (elegida por diseño), con caja `size.icon.sm` y el punto dibujado dentro como glifo. En Figma, la propiedad `show-indicator`.
2. Punto siempre en tonos de estado. Impide un estado sin punto.

**Borde suave**
1. **Sin borde** (elegida por diseño): el fondo sutil ya delimita el chip.
2. `color.border.{tono}` sólido o semánticos `-subtle` nuevos (10 tokens).

## 5. Decisión
- `Badge` 1.1.0: `tone` = `neutral | success | warning | info | error | category`; estilos de `tone` solo en `compounds` (excepción documentada al límite de 5).
- `warning` e `info` solo en `subtle`: con `solid` se muestran igual (no hay `bg.warning-solid`, ADR-0006). Figma no dibuja esas combinaciones (`render.prune`).
- Prop `dot` (boolean, default `false`) y parte `indicator` (`span`, opcional, `aria-hidden`): `size.icon.sm`, color `color.icon.{tono}`, y `color.text.on-brand` en `solid`. Cada adaptador dibuja el punto como un círculo de radio 3 en una caja de 16 (SVG; `●` en React Native).
- Semánticos nuevos: `color.icon.success` (`success.600` / Dark `success.400`) y `color.icon.error` (`error.500` / Dark `error.400`), los mismos pasos que sus bordes (≥ 3:1).
- Raíz con `gap: space.inline.xs` entre punto y texto.
- `specs/requirements/badge.a11y.md`: el punto es decorativo y nunca reemplaza al texto; las frases largas no son un badge.

## 6. Consecuencias
- (+) Los 14 chips de estado de Finanzas se expresan con el sistema, con contraste verificado.
- (+) Cambio minor: las apps que usan `Badge` no se rompen.
- (−) El borde al 18 % de Figma desaparece.
- (−) La caja del punto mide 16 px (el punto, 6 px): el chip queda en 24 px de alto, frente a 26 en Figma.
- (−) `tone` queda fuera de `variants`: el límite de 5 se aplica a los demás componentes, pero no aquí.

## 7. Otras consideraciones
- Siguen en la cola del intake: `Note` (frases informativas en línea, 5 pantallas) y la leyenda "1.ª / 2.ª / 3.ª" (1 pantalla, pendiente).
- Tras el merge: `/ds-specs-to-figma` regenera `Badge` con `show-indicator`.
- Relacionados: ADR-0003, ADR-0006, ADR-0008.

# ADR-0010 · Caja de campo y foco delegado

## 1. Metadata
- Autor: diseño (propuesta asistida por Claude Code, origen: Figma de producto, 28 campos en 6 pantallas; bitácora de intake del archivo)
- Fecha: 2026-10-26
- Estado: Propuesto

## 2. Contexto
Los campos de Finanzas llevan un icono dentro del borde (lupa en 4 búsquedas, calendario en 6 fechas) y los selects un chevron. En `Input` 1.0.1 el borde, el fondo y el foco están en el propio `<input>`. El esquema de layout no admite posicionamiento absoluto y los estados solo se aplican a la parte que los recibe (`.parte:focus-visible`), así que un icono no puede quedar dentro del borde.

## 3. Problema
- Sin una caja que envuelva al control, ni el icono de `Input` ni el chevron de `Select` pueden dibujarse dentro del campo.
- Si el borde pasa a una caja, el foco del control también debe verse en la caja. Hoy el validador exige que cada parte interactiva declare su propio `focus-visible`.

## 4. Alternativas
1. **La parte que envuelve directamente al control recibe sus estados `focus-visible` y `disabled`** (elegida). Se hace con `:has(> :focus-visible)` y `:has(> :disabled)` en `STATE_SELECTOR`, y el validador acepta el foco declarado en la parte padre (según `figma.tree`) si esa parte no es interactiva.
2. Estado nuevo `focus-within`. Más explícito, pero toca el esquema, el orden de estados, el motor de Figma y la resolución nativa, y también se activa con el ratón.
3. `position: absolute` en el layout para superponer el icono. Abre la puerta a layouts arbitrarios en los contratos y no resuelve el foco.

## 5. Decisión
- `scripts/lib/specs.mjs → STATE_SELECTOR`: `focus-visible` = `:focus-visible`, `:has(> :focus-visible)`; `disabled` = `:disabled`, `[aria-disabled="true"]`, `:has(> :disabled)`. Solo afecta a las partes que declaran ese estado.
- `scripts/validate-specs.mjs → checkFocus`: un control interactivo cumple si declara su foco **o** si su padre directo en `figma.tree` (que no sea `root` ni otro interactivo) declara `focus-visible` con el indicador del sistema. Hay una prueba adversarial en `tests/gates.test.mjs`.
- `Input` 1.1.0 (minor): partes nuevas `field` (caja: alto, padding, borde, fondo, foco) e `icon` (opcional, `aria-hidden`); `control` queda sin borde ni fondo propio. Prop `size` (`sm` = 36 px con `inset.compact`, `body-4` y `label-3`; `md` = 44 px). `type` suma `date` y `number` (con `inputmode="decimal"`).
- `Select` 0.1.0 (nuevo, `proposed`): `<select>` nativo con la misma caja, `size` e `invalid`, y un `chevron` decorativo. En React Native es un disparador accesible: la app abre su propia lista.
- React Native y Figma no cambian: la resolución nativa ya aplica `focus-visible` a todas las partes cuando el control tiene el foco, y el motor de Figma dibuja el estado sobre el componente.

## 6. Consecuencias
- (+) Iconos y chevrons dentro del campo, con el foco visible en la caja completa.
- (+) Cambios aditivos: `Input` minor, `Select` nuevo.
- (−) `:has()` necesita navegadores de 2023 en adelante (Chrome 105, Safari 15.4, Firefox 121). En uno anterior, la caja no muestra el foco.
- (−) Un `<input>` o `<select>` copiado de `Input` 1.0 que dependa de `.…__control` para el borde pierde el borde: el borde ahora está en `.…__field`.
- (−) `date` usa el calendario nativo: el formato lo decide el sistema, no "[dd/mm/aaaa]" de Figma.

## 7. Otras consideraciones
- Siguen en la cola del intake: multiselección ("Drivers seleccionados" 1:1353), `Textarea` (1 uso), `Checkbox` (con `Table`) y `SegmentedControl` (2 pantallas).
- Relacionados: ADR-0003 (contrato y generación), ADR-0004, ADR-0007.

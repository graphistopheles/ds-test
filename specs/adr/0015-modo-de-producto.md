# ADR-0015 · Modo de producto: un sistema, varias marcas

## 1. Metadata
- Autor: Claude Code, a pedido del equipo de diseño
- Fecha: 2026-11-26
- Estado: Aceptado (2026-12-02)

## 2. Contexto
El sistema nació del intake de un **producto principal** (back office web, marca índigo `#4F46E5`). Una **app secundaria** de la misma empresa (Next.js con export estático + Capacitor, marca ámbar `#FE9307`) va a consumir el mismo sistema. Comparten personas usuarias, tipografía, espaciado y componentes; solo cambia la marca.

## 3. Problema
Los modos existentes son `theme` (light/dark) y `breakpoint` (mobile). Un tercer `theme` llamado "secundario" no sirve: competiría con `dark` por los mismos tokens, y el oscuro del producto secundario no existiría. Además, el ámbar no admite texto blanco (2,15:1), y `color.text.on-brand` se usa también sobre los sólidos de error y de categoría del Badge: oscurecerlo para el producto secundario rompería esos sólidos.

## 4. Alternativas
1. **Instancia aparte del sistema** (otro repo, otro `ds.config.json`): duplica contratos, ADR y Figma; los dos sistemas derivan.
2. **Tercer modo `theme`**: choca con `dark` (ver Problema).
3. **Modo de producto ortogonal a los temas** (elegida): reasigna rampas de primitivos y sobrescribe pocos semánticos, por tema.

## 5. Decisión
- `ds.config.json → products.<nombre>`: `file` (sobrescrituras del claro), `selector` (`[data-product="…"]`), `palette` (rampa origen → destino) y `themes` opcional (sobrescrituras por tema).
- La rampa `brand-secundario` es un primitivo generado con el mismo algoritmo OKLCH que `npm run init`. En CSS, `--brand-*` pasa a valer `var(--brand-secundario-*)`: todos los semánticos que ya apuntan a `brand.*` siguen al producto en claro y en oscuro sin tocarse.
- Nuevo semántico **`color.text.on-primary`** / **`color.icon.on-primary`** (texto e icono sobre el CTA), separado de `on-brand`. Button (primary) y Checkbox (marca) pasan a usarlo: patch. Así un producto puede cambiar el CTA sin tocar los sólidos de feedback y categoría del Badge.
- **Fuente de verdad visual del producto secundario: Figma de la app secundaria** (decisión del 2026-11-26). Allí el CTA es neutro (`action/primary-bg`: negro en claro, blanco en oscuro) y el ámbar es acento (gráficos, pestaña activa, medidores). El producto sobrescribe `color.bg.fill-primary*` con la rampa neutral en `product/secundario.json` (claro) y `product/secundario.dark.json` (oscuro).
- Las sobrescrituras del producto cumplen las mismas reglas que un modo: solo valores que existen en la base y siempre alias a primitivos (`build.mjs` lo verifica).
- Especificidad: el producto se declara en `<html>`. `:root[data-product]` (0,2,0) va después de los temas; `:root[data-product][data-theme="dark"]` y su versión `prefers-color-scheme` (0,3,0) devuelven a cada token sobrescrito su valor del tema, así lo del claro no se filtra al oscuro.
- `validate` mide el contraste en cada producto × tema (`secundario·light`, `secundario·dark`) con los colores resueltos que escribe `tokens.json → products`.

## 6. Consecuencias
- Para el producto secundario, en claro: CTA `neutral.950` con texto blanco (hover 900, active 800); en oscuro, CTA `neutral.50` con texto oscuro (hover 150, active 200). Acentos ámbar en claro: `bg.brand` (banda sólida con texto blanco) 700, `text.brand` 800, enlaces 700/800, foco y bordes de acento 600, `icon.brand` 700 (el indicador de orden se mide como texto). En oscuro los acentos salen de la rampa reasignada sin sobrescribir nada.
- **Ámbar unificado con Figma (2026-11-26):** `brand-secundario.500` = `#FE9307`; el resto de la rampa la genera el algoritmo OKLCH del sistema. Solo el 500 coincide con Figma: la rampa `color/orange/*` de Figma no es monótona (400 `#FF8000` es más oscuro que 500) y sus otros pasos (50 `#FFF5E6`, 600 `#E07F00`…) difieren. Figma debe adoptar esta rampa al sincronizar (`/ds-specs-to-figma`).
- Una app activa el producto con `<html data-product="secundario">`. Sin el atributo, rige la marca principal.
- No hay sitio para un producto dentro de una zona de otro producto (atributo solo en `<html>`).

## 7. Otras consideraciones
- **Pendiente: Figma.** `figma-variables.json` todavía no proyecta productos. Propuesta: colección `Brand` con modos `Principal` / `Secundario` para la rampa, y las sobrescrituras como modos de `Semantic`. Hasta entonces, el round trip de Figma solo cubre la marca principal.
- **Pendiente: React Native.** `tokens.native.js` no exporta productos (la app secundaria no es React Native).
- **Pendiente: semver.** El repo no tenía git al aplicar este ADR, así que `npm run diff` no se pudo correr. Clasificación esperada: minor en tokens (rampa y semánticos nuevos), patch en Button 1.0.2 y Checkbox 0.1.1.

> **Nota de la plantilla:** este ADR se escribió para el primer cliente del sistema. En la plantilla, el producto de ejemplo se llama `secundario` y su marca es `#F59E0B`; las cifras de contraste de arriba se midieron con `#FE9307`. `npm run check` vuelve a medir con los valores reales.

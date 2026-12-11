---
name: ds-figma-bootstrap
description: Conecta un archivo de Figma (vacío o existente) con el repo: crea colecciones de variables, modos, text styles, effect styles y los component sets desde /specs, y verifica el round trip. Usar al dar de alta un cliente o cuando piden "conecta Figma", "monta el Figma" o "sube los tokens a Figma".
---

# Figma desde cero (borde specs → Figma, primera vez)

Requiere el MCP `figma-console` y el plugin **Desktop Bridge** abierto en el archivo (ver `docs/03-disenador.md`).

## 0. Comprobaciones
1. `figma_get_status`: si no hay conexión, pide a la persona que abra Figma Desktop, el archivo correcto y el plugin (Plugins → Development → Figma Desktop Bridge). No sigas sin conexión.
2. Confirma con la persona el nombre del archivo y que se puede escribir en él. Si ya tiene variables con los mismos nombres, se **actualizan** (no se borran): avisa.
3. Fuentes: deben estar instaladas en Figma las tres familias de `specs/tokens/primitives/typography.json` (sans = `ds.config.json → figma.font`, Inter por defecto; display y mono con el nombre de la pila sin " Variable", o el que indique `figma.fontMap`).

## 1. Payload
```bash
npm run figma:payload
```
Escribe `scripts/figma/.payload/` con los scripts en orden (lee su `README.md`). Cada archivo es un cuerpo de función completo: ejecútalo tal cual con `figma_execute` (sin reescribirlo; si es muy grande para una llamada, usa `01-install-engine.js` y luego invoca el motor desde `pluginData`).

## 2. Ejecutar en orden
1. `00-variables.js` → devuelve `{ created, updated, aliases, textStyles, effectStyles, orphans, warnings }`. Reporta `warnings` y `orphans` (variables que existen en Figma pero no en el repo: no se borran).
2. `01-install-engine.js` (opcional, recomendado).
3. `10-…` a `1N-render-<Componente>.js`: un component set por contrato, en la página `ds.config.json → figma.componentsPage`. Los que instancian a otros van después (el orden ya lo resuelve el payload).
4. `figma_take_screenshot` de la página de componentes y revisa: variantes en cuadrícula, nada flotando, textos legibles.

## 3. Verificar (round trip)
1. `90-extract-variables-digest.js` → guarda `{ "digest": <salida> }` en `scripts/figma/.roundtrip-tokens.json` → `npm run roundtrip:tokens` debe decir **Diff vacío**.
2. `91-extract-facts-hashes.js` → guarda la salida en `scripts/figma/.roundtrip-input.json` → `npm run roundtrip` debe decir **Diff vacío**.
3. `92-extract-facts-digest.js` → `scripts/figma/.roundtrip-digest.json` (lo usa `npm run coherence` para saber si la lectura sigue vigente).
Si algo difiere, no edites Figma a mano: corrige el contrato o el motor y vuelve a ejecutar el script del componente.

## 4. Registrar
Anota en cada `specs/components/*.spec.json → figma.nodeId` el id del component set (lo devuelve el render) y abre un PR `figma/bootstrap` con las capturas.

## Nunca
- Dibujar componentes a mano o ligar valores sueltos: todo sale del motor determinístico.
- Borrar variables, estilos o páginas que no creó este flujo sin confirmación explícita.

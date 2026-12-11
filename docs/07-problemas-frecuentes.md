# Problemas frecuentes

| Síntoma | Causa | Solución |
|---|---|---|
| `No existe packages/tokens/dist/tokens.json` | Falta construir tokens | `npm run tokens` (o `npm run check`) |
| CI: `El código generado no coincide con los specs` (o `npm test`: `Código generado desactualizado`) | Se cambió `specs/` sin regenerar, o se editó un archivo generado | `npm run generate` y commit; nunca edites `packages/*/src` |
| `contraste 3.9:1 < 4.5:1 … tema dark` | Un alias del tema oscuro no alcanza AA | Ajusta el alias en `specs/tokens/semantic/color.dark.json` |
| `El modo "dark" define …, que no existe en el modo base` | Un archivo de modo añade tokens | Los modos solo sobrescriben: crea primero el token en el archivo base |
| `✖ apps/web/src/App.tsx:12 #fff → color literal` | Valor suelto en una app | Usa un token semántico; si falta, propónlo (`/ds-code-to-specs`) |
| Angular CLI: `requires a minimum Node.js version` | Angular 22+ pide Node 22.22.3+ o 24.15+ | Actualiza Node (`.nvmrc` = 24). `add:app` usa Angular 21 automáticamente con un Node anterior |
| `Node.js v22.x is not supported by Astro!` | Astro 7+ pide Node 22.23.4+ | Actualiza a Node 24. `add:app` fija Astro 6 automáticamente con un Node anterior |
| Git Bash: `basePath has to start with a /, found "C:/Program Files/Git/…"` | Git Bash convierte `/repo/` en ruta de Windows | `MSYS_NO_PATHCONV=1 BASE_PATH=/repo/ …` (en CI no pasa) |
| Vite/Vue/React: estilos del componente no se ven | No se importó `ds.css` | `import '@ds/css/ds.css'` en el entry (lo hace `add:app`) |
| Botones con fondo gris del navegador | CSS de componentes antiguo | `npm run generate` (el reset de componentes llega con `components.css`) |
| React Native: `Unable to resolve "@ds/tokens/native"` | Metro sin soporte de `exports` o caché vieja | `npx expo start -c`; Expo SDK 52+ resuelve monorepos y `exports` sin configuración |
| `figma_get_status` no conecta | Plugin cerrado o en otro archivo | Abre Figma Desktop, el archivo correcto y el plugin Desktop Bridge |
| Token de Figma caducado (401/403) | Los tokens personales expiran | Crea uno nuevo y vuelve a ejecutar `claude mcp add …` (o actualiza la variable de entorno). No lo pegues en el chat |
| En Figma los textos salen con otra fuente | Falta instalar una de las familias (`figma.font` para la interfaz; Hanken Grotesk y JetBrains Mono para display y mono) o su nombre en Figma difiere | Instálala o corrige el nombre en `ds.config.json → figma.font` / `figma.fontMap` ("Inter Variable" no existe en Figma: se usa `Inter`) |
| line-height/letter-spacing no ligados a variables en Figma | Figma interpreta esas variables como px | Es intencional: los text styles llevan el valor en % |
| `roundtrip` dice "Figma cambió desde la última extracción" | Lectura vieja | Ejecuta `91-extract-facts-hashes.js` y guarda la salida (`npm run figma:payload` lo prepara) |
| `○ no medido` en el informe de coherencia | Figma no se mide en CI o la lectura es más vieja que los specs | Mide en local con la skill `ds-guardian` |
| `release.yml`: 403 al publicar | El scope no coincide con el dueño, o permisos de Actions | `npm run init -- --scope @<dueño>`; *Settings → Actions → Workflow permissions* |
| Protección de rama: `Upgrade to GitHub Pro` | Repo privado en cuenta gratuita | Repo público, plan Team, o reglas de revisión manuales |
| Windows: `src/app.css` desaparece tras crear la app | Sistema de archivos sin distinción de mayúsculas (`App.css` = `app.css`) | Corregido en `add:app` (quita la plantilla antes de copiar); si pasó, copia `adapters/_shared/app.css` |

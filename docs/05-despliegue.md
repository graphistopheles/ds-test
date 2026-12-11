# Despliegue

## GitHub Pages (incluido)
- Workflow: `.github/workflows/pages.yml`, en cada push a `main`.
- Qué publica: la app de `ds.config.json → github.pagesApp` (por defecto `playground`). La carpeta sale de `apps/<app>/package.json → ds.deployDir` (la escribe `add:app`).
- Ruta base: el workflow define `BASE_PATH=/<repo>/`. Las apps Vite la leen en `vite.config` (`base: process.env.BASE_PATH ?? '/'`), Astro en `astro.config.mjs` (`base`), Next.js en `next.config.ts` (`basePath` + `output: 'export'`); Angular usa el script `build:pages` (`ng build --base-href $BASE_PATH`).
- Activar: `npm run github:setup` (paso 2) o *Settings → Pages → Source: GitHub Actions*.
- URL: `https://<dueño>.github.io/<repo>/`.

| App | `deployDir` |
|---|---|
| playground, React, Vue, HTML (Vite), Astro | `dist` |
| Next.js | `out` (exportación estática, solo cuando hay `BASE_PATH`) |
| Angular | `dist/<app>/browser` |
| React Native | — (ver EAS) |

Para publicar varias apps, crea un workflow por app o usa Vercel/Netlify (un proyecto por app).

## Vercel
1. *Add New → Project* → importa el repo.
2. **Root Directory**: `apps/<app>`. Vercel detecta el monorepo y ejecuta `npm install` en la raíz.
3. Build command: `cd ../.. && npm run check && npm run build -w apps/<app>`. Output: `dist` (Angular: `dist/<app>/browser`).
4. Variables: ninguna obligatoria (`BASE_PATH` no aplica: Vercel sirve en `/`).
CLI: `npx vercel --cwd apps/<app>`.

## Netlify
`netlify.toml` en `apps/<app>`:
```toml
[build]
  base = "apps/<app>"
  command = "cd ../.. && npm run check && npm run build -w apps/<app>"
  publish = "dist"
```
CLI: `npx netlify deploy --dir apps/<app>/dist --prod`.

## Contenedor / servidor propio
Cualquier app web es estática tras el build:
```dockerfile
FROM node:24-alpine AS build
WORKDIR /repo
COPY . .
RUN npm ci && npm run check && npm run build -w apps/web
FROM nginx:alpine
COPY --from=build /repo/apps/web/dist /usr/share/nginx/html
```

## React Native (Expo)
```bash
cd apps/mobile
npx expo start                         # desarrollo (Expo Go o simulador)
npm install -g eas-cli && eas login
eas build:configure
eas build --platform all               # binarios en la nube de Expo
eas submit --platform ios|android      # a las tiendas
eas update                             # actualizaciones OTA (JS) sin pasar por la tienda
```
Web desde Expo (opcional): `npx expo install react-dom react-native-web @expo/metro-runtime` y `npx expo export --platform web` (salida `dist`; pon `"deployDir": "dist"` en `ds` para publicarla en Pages).

## Paquetes (GitHub Packages)
Para repos fuera del monorepo:
```bash
git tag v1.0.0 && git push origin v1.0.0
```
`release.yml`: gates → `scripts/set-version.mjs 1.0.0` → `npm publish` de `@<scope>/tokens`, `core`, `css`, `native` → release de GitHub con notas.
- El scope debe coincidir con el dueño del repo (`npm run init` lo configura).
- Consumidores: `.npmrc` con `@<scope>:registry=https://npm.pkg.github.com` y token con `read:packages`.
- Para npm público: cambia `registry-url` en `release.yml` a `https://registry.npmjs.org`, quita `publishConfig` de los paquetes y añade el secreto `NPM_TOKEN` como `NODE_AUTH_TOKEN`.

## Checklist antes de producción
- [ ] `npm run coherence` sin ✖ (Figma medido en una sesión con el plugin).
- [ ] Release taggeado y `specs/CHANGELOG.md` actualizado (`/ds-release`).
- [ ] Las apps consumen una versión fija de los paquetes (no `latest`).
- [ ] Fuentes web cargadas en cada app (el token solo declara la pila).

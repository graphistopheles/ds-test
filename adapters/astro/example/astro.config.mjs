import { defineConfig } from 'astro/config';

// BASE_PATH lo fija el workflow de GitHub Pages (/<repo>/); en local y en Vercel/Netlify queda en '/'.
// Sin "// @ts-check": `astro check` exigiría @types/node solo para leer process.env.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
});

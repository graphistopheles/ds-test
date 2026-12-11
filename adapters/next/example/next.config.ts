import type { NextConfig } from 'next';

// GitHub Pages: el workflow pages.yml define BASE_PATH (/<repo>/) y aquí se activa la exportación estática en out/.
// Sin BASE_PATH (desarrollo, Vercel, servidor Node) Next.js funciona normal, con SSR y rutas dinámicas.
const base = process.env.BASE_PATH?.replace(/\/$/, '');

const nextConfig: NextConfig =
  base === undefined
    ? {}
    : {
        output: 'export',
        basePath: base || undefined,
        images: { unoptimized: true },
      };

export default nextConfig;

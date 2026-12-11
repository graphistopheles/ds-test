// Layout raíz creado por `npm run add:app -- --framework next`. Los estilos del sistema se importan una sola vez aquí.
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@ds/css/ds.css';
import './app.css';

export const metadata: Metadata = {
  title: 'Design system · Next.js',
  description: 'Componentes del design system en Next.js (App Router).',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  // Sin data-theme el tema sigue al sistema (prefers-color-scheme); "light" o "dark" lo fuerzan.
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}

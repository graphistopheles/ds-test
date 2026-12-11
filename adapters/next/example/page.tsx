// Pantalla de ejemplo creada por `npm run add:app -- --framework next`. Es un Server Component: Badge, Button y Card
// no usan hooks y se renderizan en el servidor; el formulario (estado + Input con useId) es un componente cliente.
import Link from 'next/link';
import { Badge, Button, Card } from '@/ds';
import { ContactForm } from './contact-form';

export default function Home() {
  return (
    <>
      <a className="app-skip" href="#contenido">
        Saltar al contenido
      </a>
      <main id="contenido" className="app">
        <header className="app-stack">
          <Badge tone="category" category="blue">
            Next.js
          </Badge>
          <h1 className="app-title">Hola desde el design system</h1>
          <p className="app-lead">Estos componentes salen del mismo contrato que Figma y el resto de frameworks.</p>
        </header>
        <div className="app-grid">
          <Card headingLevel="h2" title="Tokens en 3 capas" description="Primitivos, semánticos y de componente." footer={<Button variant="outline" href="#contenido" linkAs={Link}>Ver tokens</Button>} />
          <Card headingLevel="h2" title="Contratos como fuente" description="Figma y código son superficies del mismo spec." footer={<Button variant="ghost">Ver contratos</Button>} />
        </div>
        <ContactForm />
      </main>
    </>
  );
}

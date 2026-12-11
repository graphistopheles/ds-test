// Pantalla de ejemplo creada por `npm run add:app`. Solo componentes del sistema + maquetación con tokens (app.css).
import { useState } from 'react';
import { Badge, Button, Card, Input } from './ds';
import './app.css';

export default function App() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <a className="app-skip" href="#contenido">
        Saltar al contenido
      </a>
      <main id="contenido" className="app">
        <header className="app-stack">
          <Badge tone="category" category="blue">
            React
          </Badge>
          <h1 className="app-title">Hola desde el design system</h1>
          <p className="app-lead">Estos componentes salen del mismo contrato que Figma y el resto de frameworks.</p>
        </header>
        <div className="app-grid">
          <Card headingLevel="h2" title="Tokens en 3 capas" description="Primitivos, semánticos y de componente." footer={<Button variant="outline">Ver tokens</Button>} />
          <Card headingLevel="h2" title="Contratos como fuente" description="Figma y código son superficies del mismo spec." footer={<Button variant="ghost">Ver contratos</Button>} />
        </div>
        <form
          className="app-stack"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <Input label="Correo de trabajo" name="email" type="email" helper="Te escribiremos solo para esta demo." required />
          <Button type="submit">Enviar</Button>
          {sent && (
            <Badge tone="success" emphasis="solid">
              Enviado
            </Badge>
          )}
        </form>
      </main>
    </>
  );
}

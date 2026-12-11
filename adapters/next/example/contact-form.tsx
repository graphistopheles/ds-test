'use client';
// Parte interactiva de la pantalla de ejemplo: estado local, por eso es un componente cliente.
import { useState } from 'react';
import { Badge, Button, Input } from '@/ds';

export function ContactForm() {
  const [sent, setSent] = useState(false);
  return (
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
  );
}

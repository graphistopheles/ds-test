// Pantalla de ejemplo creada por `npm run add:app`. Solo componentes del sistema + maquetación con tokens (app.css).
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DS_COMPONENTS } from './ds';

@Component({
  selector: 'app-ds-demo',
  standalone: true,
  imports: [...DS_COMPONENTS, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="app-skip" href="#contenido">Saltar al contenido</a>
    <main id="contenido" class="app">
      <header class="app-stack">
        <ds-badge tone="category" category="pink">Angular</ds-badge>
        <h1 class="app-title">Hola desde el design system</h1>
        <p class="app-lead">Estos componentes salen del mismo contrato que Figma y el resto de frameworks.</p>
      </header>
      <div class="app-grid">
        <ds-card headingLevel="h2" title="Tokens en 3 capas" description="Primitivos, semánticos y de componente." [hasFooter]="true">
          <ds-button footer variant="outline">Ver tokens</ds-button>
        </ds-card>
        <ds-card headingLevel="h2" title="Contratos como fuente" description="Figma y código son superficies del mismo spec." [hasFooter]="true">
          <ds-button footer variant="ghost">Ver contratos</ds-button>
        </ds-card>
      </div>
      <form class="app-stack" (submit)="$event.preventDefault(); sent.set(true)">
        <ds-input label="Correo de trabajo" name="email" type="email" helper="Te escribiremos solo para esta demo." [required]="true" [formControl]="email" />
        <ds-button type="submit">Enviar</ds-button>
        @if (sent()) {
          <ds-badge tone="success" emphasis="solid">Enviado a {{ email.value }}</ds-badge>
        }
      </form>
    </main>
  `,
})
export class DsDemo {
  readonly email = new FormControl('');
  readonly sent = signal(false);
}

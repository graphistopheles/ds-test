// Pantalla de ejemplo creada por `npm run add:app`. HTML puro con el adaptador vanilla (sin framework).
import '@ds/css/ds.css';
import './app.css';
import { renderBadge, renderButton, renderCard, renderInput, toElement } from './ds/index.js';

document.querySelector('#app').innerHTML = `
  <a class="app-skip" href="#contenido">Saltar al contenido</a>
  <main id="contenido" class="app">
    <header class="app-stack">
      ${renderBadge({ tone: 'category', category: 'yellow' }, { label: 'HTML puro' })}
      <h1 class="app-title">Hola desde el design system</h1>
      <p class="app-lead">Estos componentes salen del mismo contrato que Figma y el resto de frameworks.</p>
    </header>
    <div class="app-grid">
      ${renderCard({ headingLevel: 'h2' }, { title: 'Tokens en 3 capas', description: 'Primitivos, semánticos y de componente.', footer: renderButton({ variant: 'outline' }, { label: 'Ver tokens' }) })}
      ${renderCard({ headingLevel: 'h2' }, { title: 'Contratos como fuente', description: 'Figma y código son superficies del mismo spec.', footer: renderButton({ variant: 'ghost' }, { label: 'Ver contratos' }) })}
    </div>
    <form class="app-stack" id="form">
      ${renderInput({ label: 'Correo de trabajo', name: 'email', type: 'email', helper: 'Te escribiremos solo para esta demo.', required: true })}
      ${renderButton({ type: 'submit' }, { label: 'Enviar' })}
    </form>
  </main>`;

document.querySelector('#form').addEventListener('submit', (e) => {
  e.preventDefault();
  e.currentTarget.append(toElement(renderBadge({ tone: 'success', emphasis: 'solid' }, { label: 'Enviado' })));
});

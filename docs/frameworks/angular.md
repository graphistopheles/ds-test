# Angular

Adaptador: `adapters/angular/src` (componentes standalone `ds-button`, `ds-input`, `ds-card`, `ds-badge` y `DS_COMPONENTS`). Requiere Angular 17.1+ (signal inputs, control flow). Verificado con Angular 22 (Node 24) y Angular 21 (Node 22.17): `ng build`.

## Crear una app
```bash
npm run add:app -- --framework angular --name web
npm start -w apps/web           # http://localhost:4200
npm run build -w apps/web       # dist/web/browser
```
Qué hace: `npx @angular/cli@latest new web --defaults --skip-git --skip-install --style=css --ssr=false --routing=false` (Angular 21 si tu Node es anterior a 22.22.3/24.15; fuerza otra con `--cli-version 20`), copia el adaptador a `src/app/ds`, añade `src/app/ds-demo.ts` y lo usa en el componente raíz, escribe `src/styles.css` con `@import '@ds/css/ds.css'`, quita el `app.spec.ts` de la plantilla y añade el script `build:pages`.

## Proyecto existente
```bash
npm run add:app -- --framework angular --target ../mi-app        # copia a ../mi-app/src/app/ds
cd ../mi-app && npm install @<scope>/core @<scope>/css @<scope>/tokens
```
`src/styles.css`:
```css
@import '@<scope>/css/ds.css';
```
(o añade `node_modules/@<scope>/css/dist/ds.css` a `angular.json → styles`).

## Uso
```ts
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DS_COMPONENTS } from './ds';

@Component({
  selector: 'app-contacto',
  imports: [...DS_COMPONENTS, ReactiveFormsModule],
  template: `
    <ds-input label="Correo de trabajo" name="email" type="email" [formControl]="email" [invalid]="email.invalid && email.touched" helper="Nunca lo compartimos." />
    <ds-button variant="primary" (pressed)="save()">Guardar</ds-button>
    <ds-button href="/docs">Ver documentación <svg icon #icon …></svg></ds-button>
    <ds-card title="Tokens" description="Tres capas" [hasEyebrow]="true" [hasFooter]="true">
      <ds-badge eyebrow tone="category" category="pink">Nuevo</ds-badge>
      <ds-button footer variant="outline">Abrir</ds-button>
    </ds-card>
  `,
})
export class Contacto { email = new FormControl(''); save() {} }
```
- `ds-input` implementa `ControlValueAccessor`: funciona con `formControl`, `formControlName` y `ngModel`.
- El host usa `display: contents`: la raíz real es el `<button>`, `<a>`, `<article>`… del contrato. Para añadir clases a esa raíz usa `dsClass` (no `class`).
- Angular no puede saber si un `ng-content` llegó vacío: en `ds-card` indica `[hasEyebrow]` / `[hasFooter]`.

## Tema oscuro
`document.documentElement.dataset.theme = 'dark'` (o `Renderer2` en SSR).

## Pruebas
`ng test` con el runner de tu proyecto; axe-core sobre `fixture.nativeElement`.

## Deploy
Pages: `"pagesApp": "web"`; el workflow usa `build:pages` (`--base-href /<repo>/`) y publica `dist/web/browser`. Ver [05-despliegue.md](../05-despliegue.md).

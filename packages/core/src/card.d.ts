// GENERADO desde specs/components/card.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Agrupa contenido relacionado sobre una superficie delimitada para escanearlo como una unidad. */
export interface CardContract {
  /** comfortable (20px): paneles de formulario y listas en back-office. */
  padding?: 'md' | 'comfortable' | 'lg';
  /** sm: título de 16px para paneles dentro de una pantalla densa. md: título de 20px. */
  size?: 'sm' | 'md';
  /** auto se ajusta al contenido; full ocupa todo el ancho de su contenedor (reemplaza a class="w-full"). */
  width?: 'auto' | 'full';
  /** Toda la card es un enlace (requiere href). */
  interactive?: boolean;
  href?: string;
  /** Es la card elegida o actual. Cambia el color y el grosor del borde. */
  selected?: boolean;
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface CardContent {
  /** Badge o metadato superior. */
  eyebrow?: string;
  title: string;
  description?: string;
  /** Contenido libre del panel (formulario, lista, tabla). No se pinta en una card interactiva. */
  body?: string;
  footer?: string;
}

export type CardPart = 'root' | 'eyebrow' | 'title' | 'description' | 'footer';

export declare const cardMeta: {"name":"Card","version":"1.3.0","status":"stable","level":"molecule","block":"ds-card","spec":"specs/components/card.spec.json","requirements":["specs/requirements/general.md","specs/requirements/card.a11y.md"],"figma":"Card"};
export declare const cardDefaults: {"padding":"lg","size":"md","width":"auto","interactive":false,"selected":false};
export declare const cardParts: readonly CardPart[];
export declare const cardModifiers: readonly string[];
export declare const cardValues: Record<string, readonly string[]>;
export declare const cardSlots: Record<keyof CardContent, { required: boolean; description: string }>;
export declare const cardExamples: readonly Example[];
export declare function card(props?: Partial<CardContract>): Record<CardPart, string>;

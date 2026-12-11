// GENERADO desde specs/components/sectiontitle.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Titula un bloque de la pantalla y ofrece, si existe, el enlace al detalle. */
export interface SectionTitleContract {
  /** Nivel del encabezado según la jerarquía de la página. No cambia el aspecto. */
  level?: 'h2' | 'h3';
  /** Texto del enlace. Requiere actionHref. */
  actionLabel?: string;
  /** Destino del enlace. Requiere actionLabel. */
  actionHref?: string;
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface SectionTitleContent {
  /** Sentence case, sin punto final. */
  title: string;
}

export type SectionTitlePart = 'root' | 'title' | 'action';

export declare const sectionTitleMeta: {"name":"SectionTitle","version":"1.0.0","status":"stable","level":"molecule","block":"ds-section-title","spec":"specs/components/sectiontitle.spec.json","requirements":["specs/requirements/general.md","specs/requirements/sectiontitle.a11y.md"],"figma":"SectionTitle"};
export declare const sectionTitleDefaults: {"level":"h2"};
export declare const sectionTitleParts: readonly SectionTitlePart[];
export declare const sectionTitleModifiers: readonly string[];
export declare const sectionTitleValues: Record<string, readonly string[]>;
export declare const sectionTitleSlots: Record<keyof SectionTitleContent, { required: boolean; description: string }>;
export declare const sectionTitleExamples: readonly Example[];
export declare function sectionTitle(props?: Partial<SectionTitleContract>): Record<SectionTitlePart, string>;

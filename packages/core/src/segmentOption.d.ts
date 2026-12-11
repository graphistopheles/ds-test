// GENERADO desde specs/components/segmentoption.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Opción de un control segmentado que muestra si es la elegida. */
export interface SegmentOptionContract {
  /** Es la opción elegida (aria-pressed). */
  selected?: boolean;
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface SegmentOptionContent {
  /** 1 o 2 palabras, sentence case. */
  label: string;
}

export type SegmentOptionPart = 'root';

export declare const segmentOptionMeta: {"name":"SegmentOption","version":"1.0.0","status":"stable","level":"atom","block":"ds-segment-option","spec":"specs/components/segmentoption.spec.json","requirements":["specs/requirements/general.md","specs/requirements/segmentedcontrol.a11y.md"],"figma":"SegmentOption"};
export declare const segmentOptionDefaults: {"selected":false};
export declare const segmentOptionParts: readonly SegmentOptionPart[];
export declare const segmentOptionModifiers: readonly string[];
export declare const segmentOptionValues: Record<string, readonly string[]>;
export declare const segmentOptionSlots: Record<keyof SegmentOptionContent, { required: boolean; description: string }>;
export declare const segmentOptionExamples: readonly Example[];
export declare function segmentOption(props?: Partial<SegmentOptionContract>): Record<SegmentOptionPart, string>;

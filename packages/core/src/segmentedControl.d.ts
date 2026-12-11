// GENERADO desde specs/components/segmentedcontrol.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Cambia entre 2 o 3 formas de ver los mismos datos sin salir de la vista. */
export interface SegmentedControlContract {

}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface SegmentedControlContent {
  /** 2 o 3 opciones: [{ label, value, selected }]. Exactamente una con selected. */
  items: string;
}

export type SegmentedControlPart = 'root';

export declare const segmentedControlMeta: {"name":"SegmentedControl","version":"1.0.0","status":"stable","level":"molecule","block":"ds-segmented-control","spec":"specs/components/segmentedcontrol.spec.json","requirements":["specs/requirements/general.md","specs/requirements/segmentedcontrol.a11y.md"],"figma":"SegmentedControl"};
export declare const segmentedControlDefaults: {};
export declare const segmentedControlParts: readonly SegmentedControlPart[];
export declare const segmentedControlModifiers: readonly string[];
export declare const segmentedControlValues: Record<string, readonly string[]>;
export declare const segmentedControlSlots: Record<keyof SegmentedControlContent, { required: boolean; description: string }>;
export declare const segmentedControlExamples: readonly Example[];
export declare function segmentedControl(props?: Partial<SegmentedControlContract>): Record<SegmentedControlPart, string>;

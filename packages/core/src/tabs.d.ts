// GENERADO desde specs/components/tabs.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Agrupa los enlaces a las vistas hermanas de una sección para cambiar entre ellas sin perder el contexto. */
export interface TabsContract {

}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface TabsContent {
  /** Vistas de la sección: [{ label, href, current }]. Exactamente una con current. */
  items: string;
}

export type TabsPart = 'root' | 'list';

export declare const tabsMeta: {"name":"Tabs","version":"0.1.0","status":"proposed","level":"molecule","block":"ds-tabs","spec":"specs/components/tabs.spec.json","requirements":["specs/requirements/general.md","specs/requirements/tabs.a11y.md"],"figma":"Tabs"};
export declare const tabsDefaults: {};
export declare const tabsParts: readonly TabsPart[];
export declare const tabsModifiers: readonly string[];
export declare const tabsValues: Record<string, readonly string[]>;
export declare const tabsSlots: Record<keyof TabsContent, { required: boolean; description: string }>;
export declare const tabsExamples: readonly Example[];
export declare function tabs(props?: Partial<TabsContract>): Record<TabsPart, string>;

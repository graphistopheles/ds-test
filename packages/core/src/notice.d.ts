// GENERADO desde specs/components/notice.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Explica algo importante de la pantalla con un título y una frase. */
export interface NoticeContract {

}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface NoticeContent {
  /** De qué trata, en sentence case. */
  title: string;
  /** Una o dos frases. */
  body: string;
}

export type NoticePart = 'root' | 'title' | 'body';

export declare const noticeMeta: {"name":"Notice","version":"1.0.0","status":"stable","level":"molecule","block":"ds-notice","spec":"specs/components/notice.spec.json","requirements":["specs/requirements/general.md","specs/requirements/notice.a11y.md"],"figma":"Notice"};
export declare const noticeDefaults: {};
export declare const noticeParts: readonly NoticePart[];
export declare const noticeModifiers: readonly string[];
export declare const noticeValues: Record<string, readonly string[]>;
export declare const noticeSlots: Record<keyof NoticeContent, { required: boolean; description: string }>;
export declare const noticeExamples: readonly Example[];
export declare function notice(props?: Partial<NoticeContract>): Record<NoticePart, string>;

// GENERADO desde specs/components/avatar.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { Example } from './_runtime';

/** Identifica a una persona con sus iniciales. */
export interface AvatarContract {
  /** sm 32px, md 40px, lg 56px. */
  size?: 'sm' | 'md' | 'lg';
  /** Nombre completo: es el nombre accesible. */
  name: string;
}

/** Contenido (slots). Cada framework lo expresa a su manera: children, <slot>, <ng-content>, texto. */
export interface AvatarContent {
  /** Una o dos letras. */
  initials: string;
}

export type AvatarPart = 'root' | 'initials';

export declare const avatarMeta: {"name":"Avatar","version":"1.0.0","status":"stable","level":"atom","block":"ds-avatar","spec":"specs/components/avatar.spec.json","requirements":["specs/requirements/general.md","specs/requirements/avatar.a11y.md"],"figma":"Avatar"};
export declare const avatarDefaults: {"size":"sm"};
export declare const avatarParts: readonly AvatarPart[];
export declare const avatarModifiers: readonly string[];
export declare const avatarValues: Record<string, readonly string[]>;
export declare const avatarSlots: Record<keyof AvatarContent, { required: boolean; description: string }>;
export declare const avatarExamples: readonly Example[];
export declare function avatar(props?: Partial<AvatarContract>): Record<AvatarPart, string>;

// GENERADO desde specs/components/badge.spec.json por scripts/generate.mjs. No editar a mano:
// cambia el spec y ejecuta `npm run generate`.
import type { BadgeContract, BadgePart } from '@ds/core';
import type { Interaction, PartStyle, ThemeName } from './_runtime';
export declare const badgeNative: unknown;
export declare function badgeStyles(props?: Partial<BadgeContract>, interaction?: Interaction, theme?: ThemeName | Record<string, unknown>): Record<BadgePart, PartStyle>;

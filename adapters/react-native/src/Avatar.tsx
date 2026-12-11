// Adaptador React Native sobre specs/components/avatar.spec.json (specs/requirements/avatar.a11y.md).
import { Text, View } from 'react-native';
import { avatarStyles } from '@ds/native';
import type { AvatarContract } from '@ds/core';
import { useDsTheme } from './theme';

export interface AvatarProps extends AvatarContract {
  initials: string;
  /** El nombre ya está escrito al lado. */
  decorative?: boolean;
}

export function Avatar({ size, name, initials, decorative = false }: AvatarProps) {
  const c = avatarStyles({ size, name }, {}, useDsTheme());
  return (
    <View style={c.root.view} accessible={!decorative} accessibilityRole="image" accessibilityLabel={name} accessibilityElementsHidden={decorative} importantForAccessibility={decorative ? 'no-hide-descendants' : 'yes'}>
      <Text style={c.initials.text}>{initials}</Text>
    </View>
  );
}

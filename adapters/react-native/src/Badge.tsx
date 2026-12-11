// Adaptador React Native sobre specs/components/badge.spec.json (specs/requirements/badge.a11y.md).
import { Text, View } from 'react-native';
import { badgeStyles } from '@ds/native';
import type { BadgeContract } from '@ds/core';
import { useDsTheme } from './theme';

export interface BadgeProps extends BadgeContract {
  children: string;
}

export function Badge({ tone, category, emphasis, dot = false, children }: BadgeProps) {
  const c = badgeStyles({ tone, category, emphasis, dot }, {}, useDsTheme());
  return (
    <View style={c.root.view}>
      {dot && (
        <View style={c.indicator.view} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <Text style={c.indicator.text}>●</Text>
        </View>
      )}
      <Text style={c.root.text}>{children}</Text>
    </View>
  );
}

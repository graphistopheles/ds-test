// Adaptador React Native sobre specs/components/tabbaritem.spec.json (specs/requirements/tabbar.a11y.md).
import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { tabBarItemStyles } from '@ds/native';
import { useDsTheme } from './theme';

export interface TabBarItemProps {
  current?: boolean;
  onPress: () => void;
  /** Icono decorativo (oculto a lectores de pantalla). */
  icon?: ReactNode;
  children: string;
}

export function TabBarItem({ current = false, onPress, icon, children }: TabBarItemProps) {
  const theme = useDsTheme();
  const styles = (pressed: boolean) => tabBarItemStyles({ current, href: '' }, { pressed }, theme);
  return (
    <Pressable onPress={onPress} accessibilityRole="link" accessibilityState={{ selected: current }} style={({ pressed }) => styles(pressed).root.view}>
      {({ pressed }) => {
        const c = styles(pressed);
        return (
          <>
            {icon != null && (
              <View style={c.icon.view} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
                {icon}
              </View>
            )}
            <Text style={[c.root.text, c.label.text]}>{children}</Text>
          </>
        );
      }}
    </Pressable>
  );
}

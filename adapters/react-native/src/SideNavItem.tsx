// Adaptador React Native sobre specs/components/sidenavitem.spec.json (specs/requirements/sidenav.a11y.md).
import { Pressable, Text } from 'react-native';
import { sideNavItemStyles } from '@ds/native';
import { useDsTheme } from './theme';

export interface SideNavItemProps {
  current?: boolean;
  onPress: () => void;
  children: string;
}

export function SideNavItem({ current = false, onPress, children }: SideNavItemProps) {
  const theme = useDsTheme();
  return (
    <Pressable onPress={onPress} accessibilityRole="link" accessibilityState={{ selected: current }}>
      {({ pressed }) => {
        const c = sideNavItemStyles({ current, href: '' }, { pressed }, theme);
        return <Text style={[c.root.view, c.root.text]}>{children}</Text>;
      }}
    </Pressable>
  );
}

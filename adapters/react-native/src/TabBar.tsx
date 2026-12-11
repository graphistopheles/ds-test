// Adaptador React Native sobre specs/components/tabbar.spec.json (specs/requirements/tabbar.a11y.md).
import type { ReactNode } from 'react';
import { View } from 'react-native';
import { tabBarStyles } from '@ds/native';
import { useDsTheme } from './theme';
import { TabBarItem } from './TabBarItem';

export interface TabBarProps {
  ariaLabel?: string;
  items: { label: string; icon?: ReactNode; current?: boolean; onPress: () => void }[];
}

export function TabBar({ ariaLabel = 'Principal', items }: TabBarProps) {
  const c = tabBarStyles({}, {}, useDsTheme());
  return (
    <View style={c.root.view} accessibilityLabel={ariaLabel}>
      {items.map((item) => (
        <TabBarItem key={item.label} current={item.current} icon={item.icon} onPress={item.onPress}>
          {item.label}
        </TabBarItem>
      ))}
    </View>
  );
}

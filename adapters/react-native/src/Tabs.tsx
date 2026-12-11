// Adaptador React Native sobre specs/components/tabs.spec.json (specs/requirements/tabs.a11y.md).
import { View } from 'react-native';
import { tabsStyles } from '@ds/native';
import { useDsTheme } from './theme';
import { Tab } from './Tab';

export interface TabsProps {
  ariaLabel: string;
  items: { label: string; current?: boolean; onPress: () => void }[];
}

export function Tabs({ ariaLabel, items }: TabsProps) {
  const c = tabsStyles({}, {}, useDsTheme());
  return (
    <View style={c.root.view} accessibilityLabel={ariaLabel}>
      <View style={c.list.view}>
        {items.map((item) => (
          <Tab key={item.label} current={item.current} onPress={item.onPress}>
            {item.label}
          </Tab>
        ))}
      </View>
    </View>
  );
}

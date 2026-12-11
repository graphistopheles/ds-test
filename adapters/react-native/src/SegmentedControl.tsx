// Adaptador React Native sobre specs/components/segmentedcontrol.spec.json (specs/requirements/segmentedcontrol.a11y.md).
import { View } from 'react-native';
import { segmentedControlStyles } from '@ds/native';
import { useDsTheme } from './theme';
import { SegmentOption } from './SegmentOption';

export interface SegmentedControlProps {
  ariaLabel: string;
  items: { label: string; value: string; selected?: boolean }[];
  onChange: (value: string) => void;
}

export function SegmentedControl({ ariaLabel, items, onChange }: SegmentedControlProps) {
  const c = segmentedControlStyles({}, {}, useDsTheme());
  return (
    <View style={c.root.view} accessibilityLabel={ariaLabel}>
      {items.map((item) => (
        <SegmentOption key={item.value} selected={item.selected} onPress={() => onChange(item.value)}>
          {item.label}
        </SegmentOption>
      ))}
    </View>
  );
}

// Adaptador React Native sobre specs/components/stat.spec.json (specs/requirements/stat.a11y.md).
import { Text, View } from 'react-native';
import { statStyles } from '@ds/native';
import type { StatContract } from '@ds/core';
import { useDsTheme } from './theme';

export interface StatProps extends StatContract {
  label: string;
  value: string;
  total?: string;
  caption?: string;
}

export function Stat({ size, highlight, trend, label, value, total, caption }: StatProps) {
  const c = statStyles({ size, highlight, trend }, {}, useDsTheme());
  return (
    <View style={c.root.view} accessible accessibilityLabel={[label, value, total, caption].filter(Boolean).join(', ')}>
      <Text style={c.label.text}>{label}</Text>
      <View style={c.value.view}>
        <Text style={c.value.text}>{value}</Text>
        {total ? <Text style={c.total.text}>{total}</Text> : null}
      </View>
      {caption ? <Text style={c.caption.text}>{caption}</Text> : null}
    </View>
  );
}

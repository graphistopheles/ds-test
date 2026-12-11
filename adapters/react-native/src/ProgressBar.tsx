// Adaptador React Native sobre specs/components/progressbar.spec.json (specs/requirements/progressbar.a11y.md).
import { Text, View } from 'react-native';
import { progressBarStyles } from '@ds/native';
import { dataPercent, type ProgressBarContract } from '@ds/core';
import { useDsTheme } from './theme';

export interface ProgressBarProps extends ProgressBarContract {
  startText: string;
  endText?: string;
}

export function ProgressBar({ value, max, label, startText, endText }: ProgressBarProps) {
  const c = progressBarStyles({}, {}, useDsTheme());
  return (
    <View style={c.root.view}>
      <View style={c.track.view} accessible accessibilityRole="image" accessibilityLabel={label}>
        <View style={[c.fill.view, { width: `${dataPercent(value, max)}%` }]} />
      </View>
      <View style={c.labels.view}>
        <Text style={c.startText.text}>{startText}</Text>
        {endText ? <Text style={c.endText.text}>{endText}</Text> : null}
      </View>
    </View>
  );
}

// Adaptador React Native sobre specs/components/stepper.spec.json (specs/requirements/stepper.a11y.md).
import { View } from 'react-native';
import { stepperStyles } from '@ds/native';
import type { StepperContract } from '@ds/core';
import { Step } from './Step';
import { useDsTheme } from './theme';

export interface StepperProps extends StepperContract {
  ariaLabel: string;
  items: string[];
}

export function Stepper({ current, ariaLabel, items }: StepperProps) {
  const c = stepperStyles({ current }, {}, useDsTheme());
  const n = Number(current) || 1;
  return (
    <View style={c.root.view} accessibilityRole="list" accessibilityLabel={ariaLabel}>
      {items.map((label, i) => (
        <Step key={label} state={i + 1 < n ? 'done' : i + 1 === n ? 'current' : 'todo'} first={i === 0} last={i === items.length - 1}>
          {label}
        </Step>
      ))}
    </View>
  );
}

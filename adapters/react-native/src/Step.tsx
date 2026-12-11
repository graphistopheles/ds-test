// Adaptador React Native sobre specs/components/step.spec.json (specs/requirements/stepper.a11y.md).
import type { ReactNode } from 'react';
import { Text, View } from 'react-native';
import { stepStyles } from '@ds/native';
import type { StepContract } from '@ds/core';
import { useDsTheme } from './theme';

const STATUS = { done: 'Completado', current: 'En curso', todo: 'Pendiente' };

export interface StepProps extends StepContract {
  children: string;
  /** Marca de hecho: la entrega la app (React Native no incluye SVG). Por defecto, un carácter. */
  icon?: ReactNode;
}

export function Step({ state = 'todo', first = false, last = false, statusText, icon, children }: StepProps) {
  const c = stepStyles({ state, first, last }, {}, useDsTheme());
  return (
    <View style={[c.root.view, { flex: 1 }]} accessible accessibilityLabel={`${children}, ${statusText ?? STATUS[state]}`} accessibilityState={{ selected: state === 'current' }}>
      <View style={c.track.view}>
        <View style={[c.lineStart.view, { flex: 1 }]} />
        <View style={c.marker.view}>{state === 'done' ? (icon ?? <Text style={[c.label.text, c.icon.text]}>✓</Text>) : null}</View>
        <View style={[c.lineEnd.view, { flex: 1 }]} />
      </View>
      <Text style={c.label.text}>{children}</Text>
    </View>
  );
}

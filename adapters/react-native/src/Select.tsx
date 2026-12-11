// Adaptador React Native sobre specs/components/select.spec.json (specs/requirements/select.a11y.md).
// React Native no tiene <select>: el campo es un disparador accesible que muestra el valor elegido. La app abre su
// propia lista (ActionSheet, modal, @react-native-picker/picker) en onPress y devuelve el valor.
import { useId, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { selectStyles } from '@ds/native';
import type { SelectContract } from '@ds/core';
import { useDsTheme } from './theme';

export interface SelectProps extends Omit<SelectContract, 'name' | 'options'> {
  name?: string;
  /** Texto de la opción elegida. */
  value: string;
  onPress: () => void;
  testID?: string;
}

export function Select({ label, size, helper, invalid = false, required = false, disabled = false, value, onPress, testID }: SelectProps) {
  const labelId = useId();
  const [focused, setFocused] = useState(false);
  const c = selectStyles({ label, size, invalid, required, disabled }, { focused }, useDsTheme());
  return (
    <View style={c.root.view}>
      <Text style={c.label.text} nativeID={labelId}>
        {label}
      </Text>
      <Pressable
        testID={testID}
        style={c.field.view}
        onPress={onPress}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${value}`}
        accessibilityLabelledBy={labelId}
        accessibilityHint={helper}
        accessibilityState={{ disabled, expanded: false }}
        aria-invalid={invalid}
        aria-required={required}
      >
        <Text style={[c.control.view, c.control.text]} numberOfLines={1}>
          {value}
        </Text>
        <View style={c.chevron.view} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <Text style={c.chevron.text}>▾</Text>
        </View>
      </Pressable>
      {helper ? (
        <Text style={c.helper.text} accessibilityLiveRegion={invalid ? 'polite' : 'none'}>
          {helper}
        </Text>
      ) : null}
    </View>
  );
}

// Adaptador React Native sobre specs/components/input.spec.json (specs/requirements/input.a11y.md).
import { useId, useState, type ReactNode } from 'react';
import { Text, TextInput, View, type TextInputProps } from 'react-native';
import { inputStyles } from '@ds/native';
import type { InputContract } from '@ds/core';
import { useDsTheme } from './theme';

// input.a11y: teclado y autocompletado correctos según el type del contrato.
const KEYBOARD: Record<string, TextInputProps['keyboardType']> = { email: 'email-address', url: 'url', search: 'web-search', text: 'default', number: 'decimal-pad', date: 'numbers-and-punctuation' };
const AUTOCOMPLETE: Record<string, TextInputProps['autoComplete']> = { email: 'email', url: 'url', password: 'current-password' };

export interface InputProps extends Omit<InputContract, 'name'>, Pick<TextInputProps, 'value' | 'onChangeText' | 'onBlur' | 'testID'> {
  name?: string;
  /** Icono decorativo delante del valor. */
  icon?: ReactNode;
}

export function Input({ label, type = 'text', size, icon, placeholder, helper, invalid = false, required = false, disabled = false, value, onChangeText, onBlur, testID }: InputProps) {
  const theme = useDsTheme();
  const labelId = useId();
  const [focused, setFocused] = useState(false);
  const c = inputStyles({ label, type, size, invalid, required, disabled }, { focused }, theme);
  return (
    <View style={c.root.view}>
      <Text style={c.label.text} nativeID={labelId}>
        {label}
      </Text>
      <View style={c.field.view}>
        {icon != null && (
          <View style={c.icon.view} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            {icon}
          </View>
        )}
      <TextInput
        testID={testID}
        style={[c.control.view, c.control.text]}
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        placeholder={placeholder}
        placeholderTextColor={c.helper.text.color}
        editable={!disabled}
        keyboardType={KEYBOARD[type]}
        secureTextEntry={type === 'password'}
        autoComplete={AUTOCOMPLETE[type]}
        autoCapitalize={type === 'text' ? 'sentences' : 'none'}
        accessibilityLabel={label}
        accessibilityLabelledBy={labelId}
        accessibilityHint={helper}
        accessibilityState={{ disabled }}
        aria-invalid={invalid}
        aria-required={required}
      />
      </View>
      {helper ? (
        <Text style={c.helper.text} accessibilityLiveRegion={invalid ? 'polite' : 'none'}>
          {helper}
        </Text>
      ) : null}
    </View>
  );
}

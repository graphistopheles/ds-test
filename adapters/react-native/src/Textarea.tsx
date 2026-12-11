// Adaptador React Native sobre specs/components/textarea.spec.json (specs/requirements/textarea.a11y.md).
import { useId, useState } from 'react';
import { Text, TextInput, View, type TextInputProps } from 'react-native';
import { textareaStyles } from '@ds/native';
import type { TextareaContract } from '@ds/core';
import { useDsTheme } from './theme';

export interface TextareaProps extends Omit<TextareaContract, 'name'>, Pick<TextInputProps, 'value' | 'onChangeText' | 'onBlur' | 'testID'> {
  name?: string;
  counter?: string;
}

export function Textarea({ label, placeholder, helper, maxlength, counter, invalid = false, required = false, disabled = false, value, onChangeText, onBlur, testID }: TextareaProps) {
  const labelId = useId();
  const [focused, setFocused] = useState(false);
  const c = textareaStyles({ label, invalid, required, disabled }, { focused }, useDsTheme());
  return (
    <View style={c.root.view}>
      <Text style={c.label.text} nativeID={labelId}>
        {label}
      </Text>
      <View style={c.field.view}>
        <TextInput
          testID={testID}
          style={[c.control.view, c.control.text, { flexGrow: 1 }]}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          placeholder={placeholder}
          placeholderTextColor={c.helper.text.color}
          maxLength={maxlength ? Number(maxlength) : undefined}
          editable={!disabled}
          accessibilityLabel={label}
          accessibilityLabelledBy={labelId}
          accessibilityHint={[helper, counter].filter(Boolean).join('. ') || undefined}
          accessibilityState={{ disabled }}
          aria-invalid={invalid}
          aria-required={required}
        />
      </View>
      {helper || counter ? (
        <View style={c.footer.view}>
          <Text style={[c.helper.text, { flexShrink: 1 }]} accessibilityLiveRegion={invalid ? 'polite' : 'none'}>
            {helper}
          </Text>
          {counter ? <Text style={c.counter.text}>{counter}</Text> : null}
        </View>
      ) : null}
    </View>
  );
}

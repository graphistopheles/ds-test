// Adaptador React Native sobre specs/components/checkbox.spec.json (specs/requirements/checkbox.a11y.md).
import { Pressable, Text, View } from 'react-native';
import { checkboxStyles } from '@ds/native';
import { useDsTheme } from './theme';

export interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  indeterminate?: boolean;
  hideLabel?: boolean;
  disabled?: boolean;
  children: string;
}

export function Checkbox({ checked, onChange, indeterminate = false, hideLabel = false, disabled = false, children }: CheckboxProps) {
  const theme = useDsTheme();
  return (
    <Pressable
      onPress={() => onChange(!checked)}
      disabled={disabled}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: indeterminate ? 'mixed' : checked, disabled }}
      accessibilityLabel={children}
    >
      {({ pressed }) => {
        const c = checkboxStyles({ indeterminate, hideLabel, disabled, checked }, { pressed, checked }, theme);
        return (
          <View style={c.root.view}>
            <View style={c.box.view}>
              <Text style={[c.mark.view, c.mark.text]}>{indeterminate ? '–' : '✓'}</Text>
            </View>
            {hideLabel ? null : <Text style={c.root.text}>{children}</Text>}
          </View>
        );
      }}
    </Pressable>
  );
}

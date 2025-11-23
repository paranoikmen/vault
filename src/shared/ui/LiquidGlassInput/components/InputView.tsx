import React from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import {
  LiquidGlassView,
  isLiquidGlassSupported,
} from '@callstack/liquid-glass';
import { spacing } from '../../../config/theme';
import { useTheme } from '../../../../app/providers/theme-provider';
import { HelperText } from './HelperText';
import type { TronAddressValidationError } from '../TronAddressInput.types';

interface InputViewProps {
  value: string;
  isFocused: boolean;
  disabled: boolean;
  placeholder: string;
  containerStyle?: any;
  inputRef: React.RefObject<TextInput>;
  onChangeText: (text: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  onFocusInput: () => void;
  validation: { isValid: boolean; error: TronAddressValidationError };
  internalValue: string;
}

export const InputView: React.FC<InputViewProps> = ({
  value,
  isFocused,
  disabled,
  placeholder,
  containerStyle,
  inputRef,
  onChangeText,
  onFocus,
  onBlur,
  onFocusInput,
  validation,
  internalValue,
}) => {
  const { palette } = useTheme();
  const defaultFallbackColor =
    palette.background === '#FFFFFF'
      ? 'rgba(255,255,255,0.35)'
      : 'rgba(9,9,11,0.35)';

  const status = validation.error && value ? 'error' : 'default';
  const borderColor =
    status === 'error'
      ? palette.danger
      : isFocused
        ? palette.borderFocused
        : palette.borderNeutral;

  return (
    <View style={[styles.container, containerStyle]}>
      <Pressable
        onPress={onFocusInput}
        disabled={disabled}
        style={styles.pressable}
      >
        <View
          style={[
            styles.surfaceWrapper,
            {
              borderColor,
              opacity: disabled ? 0.7 : 1,
            },
          ]}
        >
          {isLiquidGlassSupported ? (
            <LiquidGlassView
              style={[styles.glass, styles.glassWithPadding]}
              interactive
            >
              <TextInput
                ref={inputRef}
                style={[
                  styles.input,
                  {
                    color: disabled
                      ? palette.disabledText
                      : palette.textPrimary,
                  },
                ]}
                value={value}
                onChangeText={onChangeText}
                onFocus={onFocus}
                onBlur={onBlur}
                editable={!disabled}
                placeholder={placeholder}
                placeholderTextColor={palette.textSecondary}
                selectionColor={palette.borderFocused}
              />
            </LiquidGlassView>
          ) : (
            <View
              style={[
                styles.glass,
                styles.glassWithPadding,
                styles.glassFallback,
                { backgroundColor: defaultFallbackColor },
              ]}
            >
              <TextInput
                ref={inputRef}
                style={[
                  styles.input,
                  {
                    color: disabled
                      ? palette.disabledText
                      : palette.textPrimary,
                  },
                ]}
                value={value}
                onChangeText={onChangeText}
                onFocus={onFocus}
                onBlur={onBlur}
                editable={!disabled}
                placeholder={placeholder}
                placeholderTextColor={palette.textSecondary}
                selectionColor={palette.borderFocused}
              />
            </View>
          )}
        </View>
      </Pressable>
      <HelperText
        mode="input"
        validation={validation}
        internalValue={internalValue}
        isFocused={isFocused}
        placeholder={placeholder}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
  },
  pressable: {
    width: '100%',
  },
  surfaceWrapper: {
    borderWidth: 1,
    borderRadius: 20,
    overflow: 'hidden',
  },
  glass: {
    borderRadius: 20,
    minHeight: 56,
    justifyContent: 'center',
  },
  glassWithPadding: {
    paddingHorizontal: spacing.md,
  },
  glassFallback: {},
  input: {
    flex: 1,
    paddingHorizontal: 0,
    fontSize: 16,
    paddingVertical: spacing.sm,
  },
});


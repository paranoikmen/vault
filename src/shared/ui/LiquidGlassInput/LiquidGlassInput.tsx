import {
  LiquidGlassView,
  isLiquidGlassSupported,
} from '@callstack/liquid-glass';
import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import {
  ColorValue,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  type TextInputProps,
  View,
} from 'react-native';
import { spacing, typography } from '../../config/theme';
import { useTheme } from '../../../app/providers/theme-provider';
import type {
  HelperTone,
  LiquidGlassInputProps,
  LiquidGlassInputStatus,
} from './types';
import { InputWithAccessories } from './components';

const getStatusColorMap = (palette: typeof import('../../config/theme').lightPalette): Record<LiquidGlassInputStatus, ColorValue> => ({
  default: palette.borderNeutral,
  error: palette.danger,
  success: palette.success,
});

const getHelperToneMap = (palette: typeof import('../../config/theme').lightPalette): Record<HelperTone, ColorValue> => ({
  neutral: palette.textSecondary,
  danger: palette.danger,
  success: palette.success,
});

export const LiquidGlassInput = forwardRef<TextInput, LiquidGlassInputProps>(
  (
    {
      label,
      helperText,
      helperTone,
      status = 'default',
      size = 'md',
      LeftAccessory,
      RightAccessory,
      containerStyle,
      surfaceStyle,
      inputStyle,
      helperStyle,
      glassEffect = 'regular',
      glassTintColor,
      glassColorScheme = 'system',
      glassInteractive = true,
      surfaceFallbackColor,
      disabled,
      editable,
      placeholderTextColor,
      onFocus,
      onBlur,
      ...rest
    },
    forwardedRef,
  ) => {
    const { palette } = useTheme();
    const internalRef = useRef<TextInput>(null);
    const [isFocused, setIsFocused] = useState(false);

    const statusColorMap = getStatusColorMap(palette);
    const helperToneMap = getHelperToneMap(palette);
    const resolvedPlaceholderTextColor = placeholderTextColor ?? palette.textSecondary;
    const resolvedFallbackColor = surfaceFallbackColor ?? (palette.background === '#FFFFFF' ? 'rgba(255,255,255,0.35)' : 'rgba(9,9,11,0.35)');

    useImperativeHandle(forwardedRef, () => internalRef.current as TextInput);

    const isDisabled = disabled ?? editable === false;
    const resolvedEditable = !isDisabled && editable !== false;
    const resolvedHelperTone: HelperTone =
      helperTone ??
      (status === 'error' ? 'danger' : status === 'success' ? 'success' : 'neutral');

    const handleFocus = useCallback<NonNullable<TextInputProps['onFocus']>>(
      event => {
        setIsFocused(true);
        onFocus?.(event);
      },
      [onFocus],
    );

    const handleBlur = useCallback<NonNullable<TextInputProps['onBlur']>>(
      event => {
        setIsFocused(false);
        onBlur?.(event);
      },
      [onBlur],
    );

    const focusInput = () => {
      if (isDisabled) {
        return;
      }
      internalRef.current?.focus();
    };

    const content = (
      <InputWithAccessories
        size={size}
        inputRef={internalRef}
        inputStyle={inputStyle}
        disabled={isDisabled}
        placeholderTextColor={resolvedPlaceholderTextColor}
        onFocus={handleFocus}
        onBlur={handleBlur}
        editable={resolvedEditable}
        selectionColor={palette.borderFocused}
        LeftAccessory={LeftAccessory}
        RightAccessory={RightAccessory}
        isFocused={isFocused}
        status={status}
        rest={rest}
      />
    );

    return (
      <View style={[styles.container, containerStyle]}>
        {label ? (
          <Text style={[styles.label, { color: palette.textSecondary }]}>
            {label}
          </Text>
        ) : null}

        <Pressable onPress={focusInput} disabled={isDisabled} style={styles.pressable}>
          <View
            style={[
              styles.surfaceWrapper,
              {
                borderColor: isFocused ? palette.borderFocused : statusColorMap[status],
                opacity: isDisabled ? 0.7 : 1,
              },
              surfaceStyle,
            ]}
          >
            {isLiquidGlassSupported ? (
              <LiquidGlassView
                style={styles.glass}
                effect={glassEffect}
                tintColor={glassTintColor}
                colorScheme={glassColorScheme}
                interactive={glassInteractive}
              >
                {content}
              </LiquidGlassView>
            ) : (
              <View
                  style={[
                    styles.glass,
                    styles.glassFallback,
                    { backgroundColor: resolvedFallbackColor },
                  ]}
              >
                {content}
              </View>
            )}
          </View>
        </Pressable>

        {helperText ? (
          <Text
            style={[
              styles.helper,
              { color: helperToneMap[resolvedHelperTone] },
              helperStyle,
            ]}
          >
            {helperText}
          </Text>
        ) : null}
      </View>
    );
  },
);

LiquidGlassInput.displayName = 'LiquidGlassInput';

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
  },
  label: {
    ...typography.label,
    textTransform: 'uppercase',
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
    paddingHorizontal: spacing.md,
  },
  helper: {
    ...typography.helper,
  },
  glassFallback: {
  },
});



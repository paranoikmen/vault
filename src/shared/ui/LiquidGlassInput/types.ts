import type { ComponentType } from 'react';
import type {
  ColorValue,
  StyleProp,
  TextInputProps,
  TextStyle,
  ViewStyle,
} from 'react-native';
import type { LiquidGlassViewProps } from '@callstack/liquid-glass';

export type LiquidGlassInputStatus = 'default' | 'error' | 'success';
export type LiquidGlassInputSize = 'md' | 'lg';
export type HelperTone = 'neutral' | 'danger' | 'success';

export type LiquidGlassInputAccessoryProps = {
  isFocused: boolean;
  status: LiquidGlassInputStatus;
  disabled: boolean;
};

export interface LiquidGlassInputProps extends Omit<TextInputProps, 'style'> {
  disabled?: boolean;
  label?: string;
  helperText?: string;
  helperTone?: HelperTone;
  status?: LiquidGlassInputStatus;
  size?: LiquidGlassInputSize;
  LeftAccessory?: ComponentType<LiquidGlassInputAccessoryProps>;
  RightAccessory?: ComponentType<LiquidGlassInputAccessoryProps>;
  containerStyle?: StyleProp<ViewStyle>;
  surfaceStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  helperStyle?: StyleProp<TextStyle>;
  glassEffect?: LiquidGlassViewProps['effect'];
  glassTintColor?: LiquidGlassViewProps['tintColor'];
  glassColorScheme?: LiquidGlassViewProps['colorScheme'];
  glassInteractive?: LiquidGlassViewProps['interactive'];
  surfaceFallbackColor?: ColorValue;
}



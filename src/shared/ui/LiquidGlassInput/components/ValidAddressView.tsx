import React from 'react';
import {
  Image,
  PlatformColor,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  LiquidGlassView,
  isLiquidGlassSupported,
} from '@callstack/liquid-glass';
import { spacing, typography } from '../../../config/theme';
import { useTheme } from '../../../../app/providers/theme-provider';
import useCopy from '../../../hooks/useCopy';
import { formatTronAddress } from '../tronAddressValidation';
import { HelperText } from './HelperText';
import type { TronAddressValidationError } from '../TronAddressInput.types';

interface ValidAddressViewProps {
  value: string;
  isFocused: boolean;
  disabled: boolean;
  showLabel: boolean;
  containerStyle?: any;
  onFocusInput: () => void;
  validation: { isValid: boolean; error: TronAddressValidationError };
  internalValue: string;
  placeholder: string;
}

export const ValidAddressView: React.FC<ValidAddressViewProps> = ({
  value,
  isFocused,
  disabled,
  showLabel,
  containerStyle,
  onFocusInput,
  validation,
  internalValue,
  placeholder,
}) => {
  const { palette } = useTheme();
  const { isCopied, onCopy } = useCopy(value);
  const defaultFallbackColor =
    palette.background === '#FFFFFF'
      ? 'rgba(255,255,255,0.35)'
      : 'rgba(9,9,11,0.35)';

  const renderContent = () => (
    <View style={styles.row}>
      <Text
        style={[
          styles.addressText,
          { color: PlatformColor('labelColor') },
        ]}
      >
        {formatTronAddress(value)}
      </Text>
      <TouchableOpacity onPress={onCopy}>
        <Image
          source={require('../../../images/CopyButton.png')}
          style={styles.copyIcon}
        />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={[styles.container, containerStyle]}>
      {showLabel && (
        <Text style={[styles.label, { color: palette.textSecondary }]}>
          Address
        </Text>
      )}
      <Pressable onPress={onFocusInput} disabled={disabled}>
        <View
          style={[
            styles.surfaceWrapper,
            {
              borderColor: isFocused
                ? palette.borderFocused
                : palette.success,
              opacity: disabled ? 0.7 : 1,
            },
          ]}
        >
          {isLiquidGlassSupported ? (
            <LiquidGlassView
              style={[styles.glass, styles.glassWithPadding]}
              interactive
              tintColor={isCopied ? '#474B511A' : undefined}
            >
              {renderContent()}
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
              {renderContent()}
            </View>
          )}
        </View>
      </Pressable>
      <HelperText
        mode="valid"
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
  label: {
    ...typography.label,
    textTransform: 'uppercase',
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  addressText: {
    flex: 1,
    fontSize: 16,
  },
  copyIcon: {
    width: 20,
    height: 20,
  },
});


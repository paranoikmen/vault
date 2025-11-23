import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { typography } from '../../../config/theme';
import { useTheme } from '../../../../app/providers/theme-provider';
import type { TronAddressValidationError } from '../TronAddressInput.types';

const TRON_ADDRESS_LENGTH = 34;

interface HelperTextProps {
  mode: 'input' | 'valid' | 'contact' | 'contact_compact';
  validation: { isValid: boolean; error: TronAddressValidationError };
  internalValue: string;
  isFocused: boolean;
  placeholder: string;
}

export const HelperText: React.FC<HelperTextProps> = ({
  mode,
  validation,
  internalValue,
  isFocused,
  placeholder,
}) => {
  const { palette } = useTheme();

  if (mode === 'valid' || mode === 'contact' || mode === 'contact_compact') {
    return (
      <View style={styles.helperRow}>
        <Text style={[styles.helper, { color: palette.success }]}>
          Address
        </Text>
        <Text style={[styles.helper, { color: palette.success }]}>✓</Text>
      </View>
    );
  }

  if (validation.error === 'too_short') {
    return (
      <Text style={[styles.helper, { color: palette.danger }]}>
        Address is <Text style={styles.bold}>too short</Text>{' '}
        {internalValue.length}/{TRON_ADDRESS_LENGTH}
      </Text>
    );
  }

  if (validation.error === 'too_long') {
    return (
      <Text style={[styles.helper, { color: palette.danger }]}>
        Address is <Text style={styles.bold}>too long</Text>{' '}
        {internalValue.length}/{TRON_ADDRESS_LENGTH}
      </Text>
    );
  }

  if (validation.error === 'invalid_format') {
    return (
      <Text style={[styles.helper, { color: palette.danger }]}>
        Not valid TRC-20 address
      </Text>
    );
  }

  if (!internalValue && !isFocused) {
    return (
      <Text style={[styles.helper, { color: palette.textSecondary }]}>
        {placeholder}
      </Text>
    );
  }

  return null;
};

const styles = StyleSheet.create({
  helper: {
    ...typography.helper,
  },
  helperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bold: {
    fontWeight: '600',
  },
});


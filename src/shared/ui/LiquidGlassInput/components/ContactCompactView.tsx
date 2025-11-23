import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  LiquidGlassView,
  isLiquidGlassSupported,
} from '@callstack/liquid-glass';
import { spacing } from '../../../config/theme';
import { useTheme } from '../../../../app/providers/theme-provider';
import type { TronContact } from '../TronAddressInput.types';
import { HelperText } from './HelperText';
import type { TronAddressValidationError } from '../TronAddressInput.types';

interface ContactCompactViewProps {
  contact: TronContact;
  isFocused: boolean;
  disabled: boolean;
  containerStyle?: any;
  onFocusInput: () => void;
  validation: { isValid: boolean; error: TronAddressValidationError };
  internalValue: string;
  placeholder: string;
}

export const ContactCompactView: React.FC<ContactCompactViewProps> = ({
  contact,
  isFocused,
  disabled,
  containerStyle,
  onFocusInput,
  validation,
  internalValue,
  placeholder,
}) => {
  const { palette, isDark } = useTheme();
  const defaultFallbackColor =
    palette.background === '#FFFFFF'
      ? 'rgba(255,255,255,0.35)'
      : 'rgba(9,9,11,0.35)';

  const renderContent = () => (
    <View style={styles.contactContentCompact}>
      <View style={styles.contactLeft}>
        {contact.avatar ? (
          <Image source={contact.avatar} style={styles.avatarSmall} />
        ) : (
          <View
            style={[
              styles.avatarSmall,
              styles.avatarPlaceholder,
              { backgroundColor: palette.borderNeutral },
            ]}
          >
            <Text
              style={[styles.avatarTextSmall, { color: palette.textPrimary }]}
            >
              {contact.name.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}
        <Text style={styles.contactNameCompact}>{contact.name}</Text>
      </View>
      <View
        style={[
          styles.tronTag,
          {
            backgroundColor: isDark
              ? 'rgba(245,245,247,0.08)'
              : 'rgba(15,15,18,0.08)',
          },
        ]}
      >
        <Text style={[styles.tronTagText, { color: palette.textSecondary }]}>
          TRON (TRC-20)
        </Text>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, containerStyle]}>
      <Pressable onPress={onFocusInput} disabled={disabled}>
        <View
          style={[
            styles.surfaceWrapper,
            {
              borderColor: isFocused
                ? palette.borderFocused
                : palette.borderNeutral,
              opacity: disabled ? 0.7 : 1,
            },
          ]}
        >
          {isLiquidGlassSupported ? (
            <LiquidGlassView
              style={[styles.glass, styles.contactGlassCompact]}
              interactive
              tintColor={undefined}
            >
              {renderContent()}
            </LiquidGlassView>
          ) : (
            <View
              style={[
                styles.glass,
                styles.contactGlassCompact,
                { backgroundColor: defaultFallbackColor },
              ]}
            >
              {renderContent()}
            </View>
          )}
        </View>
      </Pressable>
      <HelperText
        mode="contact_compact"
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
    gap: 8,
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
  contactGlassCompact: {
    padding: spacing.sm,
    minHeight: 56,
  },
  contactContentCompact: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  contactLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
  },
  contactNameCompact: {
    fontSize: 16,
    fontWeight: '600',
  },
  avatarSmall: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  avatarPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarTextSmall: {
    fontSize: 14,
    fontWeight: '600',
  },
  tronTag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
  },
  tronTagText: {
    fontSize: 11,
    fontWeight: '500',
    textTransform: 'uppercase',
  },
});


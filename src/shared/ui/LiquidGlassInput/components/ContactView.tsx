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
import { spacing } from '../../../config/theme';
import { useTheme } from '../../../../app/providers/theme-provider';
import useCopy from '../../../hooks/useCopy';
import { formatTronAddress } from '../tronAddressValidation';
import type { TronContact } from '../TronAddressInput.types';
import { HelperText } from './HelperText';
import type { TronAddressValidationError } from '../TronAddressInput.types';

interface ContactViewProps {
  contact: TronContact;
  isFocused: boolean;
  disabled: boolean;
  containerStyle?: any;
  onFocusInput: () => void;
  validation: { isValid: boolean; error: TronAddressValidationError };
  internalValue: string;
  placeholder: string;
}

export const ContactView: React.FC<ContactViewProps> = ({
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
  const { isCopied, onCopy } = useCopy(contact.address);
  const defaultFallbackColor =
    palette.background === '#FFFFFF'
      ? 'rgba(255,255,255,0.35)'
      : 'rgba(9,9,11,0.35)';

  const renderContent = () => (
    <View style={styles.contactContent}>
      <View style={styles.contactLeft}>
        {contact.avatar ? (
          <Image source={contact.avatar} style={styles.avatar} />
        ) : (
          <View
            style={[
              styles.avatar,
              styles.avatarPlaceholder,
              { backgroundColor: palette.borderNeutral },
            ]}
          >
            <Text style={[styles.avatarText, { color: palette.textPrimary }]}>
              {contact.name.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}
        <View style={styles.contactInfo}>
          <Text style={styles.contactName}>{contact.name}</Text>
          <Text
            style={[
              styles.contactAddress,
              { color: PlatformColor('labelColor') },
            ]}
          >
            {formatTronAddress(contact.address)}
          </Text>
        </View>
      </View>
      <View style={styles.contactRight}>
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
        <TouchableOpacity onPress={onCopy}>
          <Image
            source={require('../../../images/CopyButton.png')}
            style={styles.copyIcon}
          />
        </TouchableOpacity>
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
              style={[styles.glass, styles.contactGlass]}
              interactive
              tintColor={isCopied ? '#474B511A' : undefined}
            >
              {renderContent()}
            </LiquidGlassView>
          ) : (
            <View
              style={[
                styles.glass,
                styles.contactGlass,
                { backgroundColor: defaultFallbackColor },
              ]}
            >
              {renderContent()}
            </View>
          )}
        </View>
      </Pressable>
      <HelperText
        mode="contact"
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
  contactGlass: {
    padding: spacing.md,
    minHeight: 80,
  },
  contactContent: {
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
  contactRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  contactAddress: {
    fontSize: 14,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  avatarPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 20,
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
  copyIcon: {
    width: 20,
    height: 20,
  },
});


import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { LiquidGlassView } from '@callstack/liquid-glass';
import { useTheme } from '../../../../../app/providers/theme-provider';
import useCopy from "../../../../hooks/useCopy.ts";

interface WalletAddressRowProps {
  address: string;
}

export const WalletAddressRow: React.FC<WalletAddressRowProps> = ({
  address,
}) => {
  const { isCopied, onCopy } = useCopy(address);
  const { palette, isDark } = useTheme();

  return (
    <LiquidGlassView
      interactive
      tintColor={
        isCopied
          ? isDark
            ? 'rgba(245,245,247,0.1)'
            : 'rgba(15,15,18,0.1)'
          : undefined
      }
      style={[styles.mainContainer, styles.addressContainer]}
    >
      <Text
        style={[styles.walletAddress, { color: palette.textPrimary }]}
        numberOfLines={1}
      >
        {address}
      </Text>
      <TouchableOpacity onPress={() => onCopy()}>
        <Image source={require('../../../../images/CopyButton.png')} />
      </TouchableOpacity>
    </LiquidGlassView>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    borderRadius: 25,
    flexDirection: 'row',
    paddingHorizontal: 32,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  addressContainer: {
    height: 40,
    marginTop: 10,
  },
  walletAddress: {
    width: 140,
  },
});


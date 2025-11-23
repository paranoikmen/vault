import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LiquidGlassView } from '@callstack/liquid-glass';
import { useTheme } from '../../../../../app/providers/theme-provider';
import {WalletType} from "../../../../types/types.ts";

interface WalletListItemProps {
  wallet: WalletType;
  onPress: () => void;
}

export const WalletListItem: React.FC<WalletListItemProps> = ({
  wallet,
  onPress,
}) => {
  const { palette, isDark } = useTheme();

  return (
    <TouchableOpacity onPress={onPress}>
      <LiquidGlassView
        style={styles.walletItem}
        tintColor={
          wallet.chosen
            ? isDark
              ? 'rgba(245,245,247,0.15)'
              : 'rgba(15,15,18,0.15)'
            : undefined
        }
      >
        <View style={styles.walletItemLeft}>
          <Image source={require('../../../../images/Wallet.png')} />
          <View>
            <Text
              style={[styles.walletItemName, { color: palette.textPrimary }]}
            >
              {wallet.walletName}
            </Text>
            <Text
              numberOfLines={1}
              style={[styles.walletItemAddress, { color: palette.textSecondary }]}
            >
              {wallet.walletAddress}
            </Text>
          </View>
        </View>
        <View style={styles.walletItemRight}>
          <Text
            style={[styles.walletItemAmount, { color: palette.textPrimary }]}
          >
            {wallet.count}
          </Text>
          <Text style={{ color: palette.textSecondary }}>{wallet.currency}</Text>
          <TouchableOpacity>
            <Text style={[styles.moreButton, { color: palette.textPrimary }]}>
              ...
            </Text>
          </TouchableOpacity>
        </View>
      </LiquidGlassView>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  walletItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    borderRadius: 25,
    padding: 10,
  },
  walletItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  walletItemName: {
    fontWeight: 'bold',
  },
  walletItemAddress: {
    width: 100,
  },
  walletItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 120,
    justifyContent: 'space-between',
  },
  walletItemAmount: {
    fontWeight: 'bold',
  },
  moreButton: {
    fontSize: 30,
    flex: 1,
    lineHeight: 30,
  },
});


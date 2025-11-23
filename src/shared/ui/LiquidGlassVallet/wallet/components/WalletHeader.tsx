import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../../../../app/providers/theme-provider';
import {WalletType} from "../../../../types/types.ts";

interface WalletHeaderProps {
  wallet: WalletType;
  onPressArrow: () => void;
}

export const WalletHeader: React.FC<WalletHeaderProps> = ({
  wallet,
  onPressArrow,
}) => {
  const { palette } = useTheme();

  return (
    <View style={styles.headerRow}>
      <View style={styles.walletInfo}>
        <Image source={require('../../../../images/Wallet.png')} />
        <Text style={[styles.walletName, { color: palette.textPrimary }]}>
          {wallet.walletName}
        </Text>
      </View>
      <View style={styles.amountRow}>
        <Text style={[styles.amount, { color: palette.textPrimary }]}>
          {wallet.count}
        </Text>
        <Text style={{ color: palette.textSecondary }}>{wallet.currency}</Text>
        <TouchableOpacity onPress={onPressArrow}>
          <Text style={[styles.arrow, { color: palette.textPrimary }]}>
            &#8964;
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  walletInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  walletName: {
    fontWeight: 'bold',
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 120,
    justifyContent: 'space-between',
  },
  amount: {
    fontWeight: 'bold',
  },
  arrow: {
    fontSize: 30,
    flex: 1,
    lineHeight: 30,
  },
});


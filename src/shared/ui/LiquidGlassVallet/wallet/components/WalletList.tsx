import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../../../../app/providers/theme-provider';
import { WalletListItem } from './WalletListItem';
import {WalletType} from "../../../../types/types.ts";

interface WalletListProps {
  wallets: WalletType[];
  onWalletSelect: (wallet: WalletType) => void;
}

export const WalletList: React.FC<WalletListProps> = ({
  wallets,
  onWalletSelect,
}) => {
  const { palette } = useTheme();

  return (
    <>
      <View style={[styles.divider, { backgroundColor: palette.borderNeutral }]} />
      <View style={styles.walletsList}>
        {wallets.map((wallet, index) => (
          <WalletListItem
            key={index}
            wallet={wallet}
            onPress={() => onWalletSelect(wallet)}
          />
        ))}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  divider: {
    height: 1,
    marginTop: 10,
  },
  walletsList: {
    marginTop: 10,
  },
});


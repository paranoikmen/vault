import React from 'react';
import { LiquidGlassView } from '@callstack/liquid-glass';
import { StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { WalletType } from '../../../types/types';
import {
  WalletHeader,
  WalletAddressRow,
  WalletList,
} from './components';

export interface FullOpenedWalletProps {
  wallets: WalletType[];
  onPressArrow: () => void;
  mainWallet: WalletType;
  setMainWallet: (wallet: WalletType) => void;
  style?: StyleProp<ViewStyle>;
}

const FullOpenedWallet: React.FC<FullOpenedWalletProps> = ({
  wallets,
  onPressArrow,
  mainWallet,
  setMainWallet,
  style,
}) => {
  return (
    <LiquidGlassView style={[styles.container, style]}>
      <WalletHeader wallet={mainWallet} onPressArrow={onPressArrow} />
      <WalletAddressRow address={mainWallet.walletAddress} />
      <WalletList wallets={wallets} onWalletSelect={setMainWallet} />
    </LiquidGlassView>
  );
};

export default FullOpenedWallet;

const styles = StyleSheet.create({
  container: {
    padding: 10,
    borderRadius: 25,
  },
});

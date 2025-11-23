import { useState } from 'react';
import { StyleSheet } from 'react-native';
import LiquidGlassWallet from '../../../../shared/ui/LiquidGlassVallet/LiquidGlassWallet';
import DefaultWallet from '../../../../shared/ui/LiquidGlassVallet/wallet/DefaultWallet';
import OpenedWalled from '../../../../shared/ui/LiquidGlassVallet/wallet/OpenedWalled';
import FullOpenedWallet from '../../../../shared/ui/LiquidGlassVallet/wallet/FullOpenedWallet';
import { WalletType } from '../../../../shared/types/types';
import { SectionTitle } from './SectionTitle';
import { SubsectionTitle } from './SubsectionTitle';

const demoWallets: WalletType[] = [
  {
    walletName: 'Main Wallet',
    walletAddress: 'TQn9Y2khEsLMWDm2XGXKpGXKpGXKpGXKpG',
    currency: 'USDT',
    count: 123.321,
    chosen: true,
  },
  {
    walletName: 'Secondary Wallet',
    walletAddress: 'TQn9Y2khEsLMWDm2XGXKpGXKpGXKpGXKpG',
    currency: 'USDT',
    count: 343.434,
    chosen: false,
  },
  {
    walletName: 'Trading Wallet',
    walletAddress: 'TQn9Y2khEsLMWDm2XGXKpGXKpGXKpGXKpG',
    currency: 'USD',
    count: 321.123,
    chosen: false,
  }
];

export function WalletDemo() {
  const [mainWallet] = useState(demoWallets[0]);

  return (
    <>
      <SectionTitle>Интерактивный кошелёк</SectionTitle>
      <LiquidGlassWallet />

      <SectionTitle>Состояния кошелька</SectionTitle>

      <SubsectionTitle>Default (закрытый)</SubsectionTitle>
      <DefaultWallet
        walletAddress="TQn9Y2khEsLMWDm2XGXKpGXKpGXKpGXKpG"
        onPressArrow={() => {}}
        style={styles.defaultWalletStyle}
      />

      <SubsectionTitle>Opened (открытый)</SubsectionTitle>
      <OpenedWalled
        walletAddress="TQn9Y2khEsLMWDm2XGXKpGXKpGXKpGXKpG"
        walletName="Main Wallet"
        count={123.321}
        currency="USDT"
        onPressArrow={() => {}}
        style={styles.openedWalletStyle}
      />

      <SubsectionTitle>Full Opened (полностью открытый)</SubsectionTitle>
      <FullOpenedWallet
        wallets={demoWallets}
        mainWallet={mainWallet}
        setMainWallet={() => {}}
        onPressArrow={() => {}}
      />
    </>
  );
}

const styles = StyleSheet.create({
  defaultWalletStyle: {
    height: 40,
  },
  openedWalletStyle: {
    height: 110,
  },
});


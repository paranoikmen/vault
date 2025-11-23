import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { ThemeToggleButton } from '../../../shared/ui/ThemeToggleButton';
import { useTheme } from '../../../app/providers/theme-provider';
import {
  DemoSection,
  TronAddressInputDemo,
  WalletDemo,
} from './components';

export function DemoScreen() {
  const { palette } = useTheme();

  return (
    <ImageBackground
      style={[styles.imageBackground, { backgroundColor: palette.background }]}
    >
      <View style={styles.toggleButtonContainer}>
        <ThemeToggleButton />
      </View>
      <ScrollView
        contentContainerStyle={styles.contentContainer}
        keyboardShouldPersistTaps="handled"
      >
        <DemoSection
          title="LiquidGlassTronAddressInput"
          subtitle="Специализированный инпут для TRON адресов"
        >
          <TronAddressInputDemo />
        </DemoSection>

        <DemoSection
          title="LiquidGlassWallet"
          subtitle="Компонент кошелька со стеклянным эффектом"
        >
          <WalletDemo />
        </DemoSection>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  imageBackground: {
    height: '100%',
    borderWidth: 1,
  },
  toggleButtonContainer: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 1000,
  },
  contentContainer: {
    flexGrow: 1,
    gap: 20,
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
});



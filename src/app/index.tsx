import type { PropsWithChildren } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { AppSafeAreaProvider } from './providers/safe-area-provider';
import { ThemeProvider, useTheme } from './providers/theme-provider';
import { DemoScreen } from '../pages/demo';

export function AppContainer({ children }: PropsWithChildren) {
  const { palette } = useTheme();
  return <View style={[styles.screen, { backgroundColor: palette.background }]}>{children}</View>;
}

function AppContent() {
  const { isDark } = useTheme();

  return (
    <AppSafeAreaProvider>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <AppContainer>
        <DemoScreen />
      </AppContainer>
    </AppSafeAreaProvider>
  );
}

export function AppRoot() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
});

export default AppRoot;



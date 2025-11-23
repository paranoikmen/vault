import React from 'react';
import { TouchableOpacity, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../../app/providers/theme-provider';

export function ThemeToggleButton() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <TouchableOpacity
      style={[styles.button, isDark ? styles.buttonDark : styles.buttonLight]}
      onPress={toggleTheme}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <Text style={[styles.icon, isDark ? styles.iconDark : styles.iconLight]}>
          {isDark ? '🌙' : '☀️'}
        </Text>
        <Text style={[styles.text, isDark ? styles.textDark : styles.textLight]}>
          {isDark ? 'Тёмная тема' : 'Светлая тема'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minWidth: 140,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonLight: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(15, 15, 18, 0.1)',
  },
  buttonDark: {
    backgroundColor: 'rgba(15, 15, 18, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(245, 245, 247, 0.1)',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  icon: {
    fontSize: 20,
  },
  iconLight: {
    // Light mode icon
  },
  iconDark: {
    // Dark mode icon
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
  },
  textLight: {
    color: '#0F0F12',
  },
  textDark: {
    color: '#F5F5F7',
  },
});


import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../../../app/providers/theme-provider';

interface DemoSectionProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export const DemoSection: React.FC<DemoSectionProps> = ({
  title,
  subtitle,
  children,
}) => {
  const { palette } = useTheme();
  
  return (
    <View style={styles.section}>
      <Text style={[styles.title, { color: palette.textPrimary }]}>{title}</Text>
      {subtitle && <Text style={[styles.subtitle, { color: palette.textSecondary }]}>{subtitle}</Text>}
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: 32,
    gap: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    opacity: 0.8,
    marginBottom: 16,
  },
});


import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { useTheme } from '../../../../app/providers/theme-provider';

interface SectionTitleProps {
  children: React.ReactNode;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ children }) => {
  const { palette } = useTheme();
  
  return (
    <Text style={[styles.sectionTitle, { color: palette.textPrimary }]}>{children}</Text>
  );
};

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 8,
  },
});


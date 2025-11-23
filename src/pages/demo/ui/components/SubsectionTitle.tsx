import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { useTheme } from '../../../../app/providers/theme-provider';

interface SubsectionTitleProps {
  children: React.ReactNode;
}

export const SubsectionTitle: React.FC<SubsectionTitleProps> = ({
  children,
}) => {
  const { palette } = useTheme();
  
  return (
    <Text style={[styles.subsectionTitle, { color: palette.textSecondary }]}>{children}</Text>
  );
};

const styles = StyleSheet.create({
  subsectionTitle: {
    fontSize: 14,
    fontWeight: '500',
    marginTop: 12,
    marginBottom: 8,
    opacity: 0.7,
  },
});


import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../../../app/providers/theme-provider';

interface AccessoryBadgeProps {
  label: string;
}

export const AccessoryBadge: React.FC<AccessoryBadgeProps> = ({ label }) => {
  const { palette, isDark } = useTheme();
  
  return (
    <View style={[styles.badge, { backgroundColor: isDark ? 'rgba(245,245,247,0.08)' : 'rgba(0,0,0,0.08)' }]}>
      <Text style={[styles.badgeLabel, { color: palette.textPrimary }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    borderRadius: 999,
    height: 28,
    justifyContent: 'center',
    minWidth: 28,
    paddingHorizontal: 8,
  },
  badgeLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
});


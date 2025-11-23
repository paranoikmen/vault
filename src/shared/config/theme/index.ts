export type ThemeMode = 'light' | 'dark' | 'system';

export const lightPalette = {
  background: '#FFFFFF',
  textPrimary: '#0F0F12',
  textSecondary: 'rgba(15,15,18,0.6)',
  textOnGlass: '#0F0F12',
  borderNeutral: 'rgba(15,15,18,0.08)',
  borderFocused: 'rgba(80, 110, 255, 0.7)',
  success: '#16A34A',
  danger: '#DC2626',
  disabledText: 'rgba(15,15,18,0.3)',
};

export const darkPalette = {
  background: '#09090B',
  textPrimary: '#F5F5F7',
  textSecondary: 'rgba(245,245,247,0.6)',
  textOnGlass: '#f5f5f7',
  borderNeutral: 'rgba(245,245,247,0.08)',
  borderFocused: 'rgba(80, 110, 255, 0.7)',
  success: '#16A34A',
  danger: '#DC2626',
  disabledText: 'rgba(245,245,247,0.3)',
};

export const palette = darkPalette;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
};

export const typography = {
  label: {
    fontSize: 13,
    fontWeight: '500' as const,
  },
  helper: {
    fontSize: 12,
    lineHeight: 16,
  },
};




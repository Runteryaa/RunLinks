export type ThemeMode = 'light' | 'dark' | 'system';

export const lightTheme = {
  colors: {
    primary: '#6C5CE7',
    primaryDark: '#5F3DC4',
    secondary: '#00B894',
    background: '#F8F9FA',
    surface: '#FFFFFF',
    surfaceHover: '#F1F3F5',
    border: '#E9ECEF',
    text: '#212529',
    textSecondary: '#6C757D',
    textLight: '#ADB5BD',
    success: '#00B894',
    error: '#FF6B6B',
    warning: '#FFA502',
    gradient1: '#6C5CE7',
    gradient2: '#A29BFE',
    overlay: 'rgba(0, 0, 0, 0.5)',
    modalOverlay: 'rgba(0, 0, 0, 0.6)',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 40,
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    full: 999,
  },
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 28,
  },
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 4,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.15,
      shadowRadius: 16,
      elevation: 8,
    },
  },
};

export const darkTheme = {
  ...lightTheme,
  colors: {
    primary: '#8B7FF4',
    primaryDark: '#6C5CE7',
    secondary: '#00D9A5',
    background: '#0F0F0F',
    surface: '#1A1A1A',
    surfaceHover: '#252525',
    border: '#2A2A2A',
    text: '#FFFFFF',
    textSecondary: '#A0A0A0',
    textLight: '#707070',
    success: '#00D9A5',
    error: '#FF7B7B',
    warning: '#FFB347',
    gradient1: '#8B7FF4',
    gradient2: '#B5AEFF',
    overlay: 'rgba(0, 0, 0, 0.7)',
    modalOverlay: 'rgba(0, 0, 0, 0.8)',
  },
};

export type Theme = typeof lightTheme;

// Legacy export for backward compatibility
export const theme = lightTheme;

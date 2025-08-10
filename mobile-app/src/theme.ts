import { MD3LightTheme as DefaultTheme } from 'react-native-paper';

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#1DB584', // Heritage Teal
    secondary: '#CD8B7A', // Desert Clay
    tertiary: '#2DD4BF', // Digital Turquoise
    surface: '#FFFFFF',
    background: '#F8FAFC',
    error: '#EF4444',
    success: '#10B981',
    warning: '#F59E0B',
    info: '#3B82F6',
    
    // Custom colors
    heritageTeal: '#1DB584',
    desertClay: '#CD8B7A',
    digitalTurquoise: '#2DD4BF',
    warmSand: '#F4E6D1',
    traditionalBrown: '#8B4513',
  },
  fonts: {
    ...DefaultTheme.fonts,
    default: {
      fontFamily: 'System',
    },
    medium: {
      fontFamily: 'System',
    },
    bold: {
      fontFamily: 'System',
    },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    full: 9999,
  },
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
      elevation: 4,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 8,
    },
  },
};

export type Theme = typeof theme;
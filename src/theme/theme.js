export const theme = {
  colors: {
    primary: '#0F172A', // Deep Navy
    onPrimary: '#FFFFFF',
    primaryContainer: '#131B2E',
    
    secondary: '#006C49', // Success/Emerald Green from Stitch
    onSecondary: '#FFFFFF',
    secondaryContainer: '#6CF8BB',
    
    tertiary: '#F59E0B', // Warning/Amber from Stitch
    onTertiary: '#FFFFFF',
    tertiaryContainer: '#2A1700',
    
    success: '#10B981',
    warning: '#F59E0B',
    error: '#BA1A1A',
    onError: '#FFFFFF',
    
    background: '#F8F9FF',
    onBackground: '#0B1C30',
    
    surface: '#FFFFFF',
    surfaceVariant: '#D3E4FE',
    onSurface: '#0B1C30',
    onSurfaceVariant: '#45464D',
    
    outline: '#76777D',
    outlineVariant: '#C6C6CD',
    
    slate: {
      50: '#F8FAFC',
      100: '#F1F5F9',
      200: '#E2E8F0',
      300: '#CBD5E1',
      400: '#94A3B8',
      500: '#64748B',
    }
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    container: 16,
  },
  roundness: {
    sm: 4,
    md: 8,
    lg: 16,
    full: 9999,
  },
  typography: {
    h1: {
      fontFamily: 'HankenGrotesk-Bold',
      fontSize: 32,
      lineHeight: 40,
    },
    h2: {
      fontFamily: 'HankenGrotesk-SemiBold',
      fontSize: 24,
      lineHeight: 32,
    },
    title: {
      fontFamily: 'Inter-SemiBold',
      fontSize: 18,
      lineHeight: 24,
    },
    body: {
      fontFamily: 'Inter-Regular',
      fontSize: 16,
      lineHeight: 24,
    },
    bodySm: {
      fontFamily: 'Inter-Regular',
      fontSize: 14,
      lineHeight: 20,
    },
    label: {
      fontFamily: 'Inter-Bold',
      fontSize: 12,
      lineHeight: 16,
      textTransform: 'uppercase',
      letterSpacing: 0.6,
    },
    numeric: {
      fontFamily: 'Inter-SemiBold',
      fontSize: 16,
      lineHeight: 24,
      fontVariant: ['tabular-nums'],
    }
  },
  shadows: {
    soft: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 8,
      elevation: 2,
    },
    medium: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 4,
    }
  }
};

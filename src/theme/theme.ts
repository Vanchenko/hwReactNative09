import type { Theme as NavigationTheme } from '@react-navigation/native';

export type ThemeMode = 'light' | 'dark';

export type AppTheme = {
  mode: ThemeMode;
  isDark: boolean;
  colors: {
    background: string;
    backgroundAlt: string;
    surface: string;
    surfaceMuted: string;
    surfaceAccent: string;
    card: string;
    cardStrong: string;
    text: string;
    textMuted: string;
    textSoft: string;
    textInverse: string;
    textOnPrimary: string;
    border: string;
    borderStrong: string;
    primary: string;
    primarySoft: string;
    primaryMuted: string;
    accent: string;
    accentSoft: string;
    accentText: string;
    warning: string;
    warningText: string;
    overlay: string;
    imageOverlay: string;
    success: string;
    danger: string;
    tabBar: string;
    tabBarInactive: string;
    drawerOverlay: string;
    inputPlaceholder: string;
  };
};

export const lightTheme: AppTheme = {
  mode: 'light',
  isDark: false,
  colors: {
    background: '#F4F7F2',
    backgroundAlt: '#F8F8F4',
    surface: '#FFFFFF',
    surfaceMuted: '#F6F8F4',
    surfaceAccent: '#EEF2FF',
    card: '#FFFFFF',
    cardStrong: '#3A3A40',
    text: '#253048',
    textMuted: '#5E6470',
    textSoft: '#7B8596',
    textInverse: '#FFFFFF',
    textOnPrimary: '#F4F6FF',
    border: '#D9DDE5',
    borderStrong: '#5269C4',
    primary: '#4E66B7',
    primarySoft: '#EEF1FF',
    primaryMuted: '#324B9B',
    accent: '#FF6B3D',
    accentSoft: '#FFF3EE',
    accentText: '#B54F34',
    warning: '#E7F000',
    warningText: '#333333',
    overlay: 'rgba(29, 34, 48, 0.32)',
    imageOverlay: 'rgba(0, 0, 0, 0.72)',
    success: '#2E8B57',
    danger: '#D9534F',
    tabBar: '#4E66B7',
    tabBarInactive: '#FFFFFF',
    drawerOverlay: 'rgba(29, 34, 48, 0.32)',
    inputPlaceholder: '#8D96A7',
  },
};

export const darkTheme: AppTheme = {
  mode: 'dark',
  isDark: true,
  colors: {
    background: '#111418',
    backgroundAlt: '#0C0F13',
    surface: '#1A2028',
    surfaceMuted: '#202733',
    surfaceAccent: '#24314A',
    card: '#161C23',
    cardStrong: '#202733',
    text: '#F3F6FA',
    textMuted: '#BAC3D0',
    textSoft: '#95A0AF',
    textInverse: '#FFFFFF',
    textOnPrimary: '#E4EBFF',
    border: '#2B3645',
    borderStrong: '#6E88E8',
    primary: '#5C79D8',
    primarySoft: '#273556',
    primaryMuted: '#AFC2FF',
    accent: '#FF7A4F',
    accentSoft: '#3B241D',
    accentText: '#FFB29A',
    warning: '#E8E46A',
    warningText: '#2E2D13',
    overlay: 'rgba(2, 6, 12, 0.62)',
    imageOverlay: 'rgba(5, 9, 17, 0.76)',
    success: '#52B788',
    danger: '#FF7A7A',
    tabBar: '#111A29',
    tabBarInactive: '#D7DEEA',
    drawerOverlay: 'rgba(2, 6, 12, 0.62)',
    inputPlaceholder: '#8E9AAF',
  },
};

export const createNavigationTheme = (theme: AppTheme): NavigationTheme => ({
  dark: theme.isDark,
  colors: {
    primary: theme.colors.primary,
    background: theme.colors.background,
    card: theme.colors.surface,
    text: theme.colors.text,
    border: theme.colors.border,
    notification: theme.colors.accent,
  },
  fonts: {
    regular: {
      fontFamily: 'System',
      fontWeight: '400',
    },
    medium: {
      fontFamily: 'System',
      fontWeight: '500',
    },
    bold: {
      fontFamily: 'System',
      fontWeight: '700',
    },
    heavy: {
      fontFamily: 'System',
      fontWeight: '800',
    },
  },
});

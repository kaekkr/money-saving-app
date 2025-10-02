/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#4a90e2';
const tintColorDark = '#67d391';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#f8fafc',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    primary: '#4a90e2',
    secondary: '#48bb78',
    accent: '#9f7aea',
    warning: '#f56565',
    cardBackground: '#ffffff',
    gradientStart: '#f8fafc',
    gradientEnd: '#e2e8f0',
  },
  dark: {
    text: '#ECEDEE',
    background: '#0f172a',
    tint: tintColorDark,
    icon: '#94a3b8',
    tabIconDefault: '#64748b',
    tabIconSelected: tintColorDark,
    primary: '#60a5fa',
    secondary: '#34d399',
    accent: '#a78bfa',
    warning: '#f87171',
    cardBackground: '#1e293b',
    gradientStart: '#0f172a',
    gradientEnd: '#1e293b',
  },
};

export const AppTheme = {
  shadows: {
    small: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 3,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 5,
    },
    large: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.15,
      shadowRadius: 12,
      elevation: 8,
    },
  },
  gradients: {
    primary: ['#4a90e2', '#357abd'],
    success: ['#48bb78', '#38a169'],
    warning: ['#f56565', '#e53e3e'],
    accent: ['#9f7aea', '#805ad5'],
    background: {
      light: ['#f8fafc', '#e2e8f0'],
      dark: ['#0f172a', '#1e293b'],
    },
  },
};

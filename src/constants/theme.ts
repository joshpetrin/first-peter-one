/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#1C1612',
    background: '#F4EFE6',
    backgroundElement: '#FFFBF5',
    backgroundSelected: '#EADFCF',
    textSecondary: '#6B5E52',
    border: '#E0D3C2',
    accent: '#6E2E2A',
    onAccent: '#F8F3EA',
    learned: '#1E5C40',
    learning: '#8A5A12',
  },
  dark: {
    text: '#F4EFE6',
    background: '#161310',
    backgroundElement: '#241E19',
    backgroundSelected: '#332A23',
    textSecondary: '#C4B5A4',
    border: '#3C322A',
    accent: '#E4B2A6',
    onAccent: '#1C1612',
    learned: '#8FCBB0',
    learning: '#E2C07A',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80, web: 96 }) ?? 96;
export const MaxContentWidth = 800;

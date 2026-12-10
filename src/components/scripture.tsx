import { Text, type TextStyle } from 'react-native';

import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export function useScriptureStyle(color?: string): TextStyle {
  const theme = useTheme();
  return {
    fontFamily: Fonts.serif,
    fontSize: 22,
    lineHeight: 34,
    color: color ?? theme.text,
  };
}

export function Scripture({ children }: { children: string }) {
  const style = useScriptureStyle();
  return (
    <Text selectable style={style}>
      {children}
    </Text>
  );
}

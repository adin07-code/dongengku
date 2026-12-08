import React from 'react';
import { StyleSheet, Text as RNText, TextProps, TextStyle } from 'react-native';

/**
 * Drop-in replacement for react-native Text that uses the playful Fredoka font.
 * Maps fontWeight to the matching loaded font file (required for custom fonts).
 */
function resolveFamily(weight: TextStyle['fontWeight']): string {
  switch (weight) {
    case '500':
      return 'Fredoka_500Medium';
    case '600':
      return 'Fredoka_600SemiBold';
    case '700':
    case '800':
    case '900':
    case 'bold':
      return 'Fredoka_700Bold';
    default:
      return 'Fredoka_400Regular';
  }
}

export function Text({ style, ...rest }: TextProps) {
  const flat = (StyleSheet.flatten(style) || {}) as TextStyle;
  const { fontWeight, fontStyle, ...others } = flat;
  return (
    <RNText
      {...rest}
      style={[others, { fontFamily: resolveFamily(fontWeight) }]}
    />
  );
}

import React, { useMemo } from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { useThemeContext } from '../../theme/ThemeContext';
import { ControlButtonProps } from './ControlButton.types.ts';
import { createStyles } from './ControlButton.styles.ts';

export const ControlButton = ({ title, onPress, style }: ControlButtonProps) => {
  const { theme } = useThemeContext();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.container, style]}
      activeOpacity={0.6}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

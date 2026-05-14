import React, { useMemo } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useThemeContext } from '../../theme/ThemeContext';
import { ErrorMessageProps } from './ErrorMessage.types';
import { createStyles } from './ErrorMessage.styles';

export const ErrorMessage = ({
  message,
  actionLabel,
  onAction,
  containerStyle,
  messageStyle,
}: ErrorMessageProps) => {
  const { theme } = useThemeContext();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={[styles.message, messageStyle]}>{message}</Text>

      {actionLabel && onAction ? (
        <Pressable style={styles.actionButton} onPress={onAction}>
          <Text style={styles.actionButtonText}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
};

import React, { useMemo } from 'react';
import Icon from '@react-native-vector-icons/ionicons';
import { Pressable, TextInput, View } from 'react-native';
import { useThemeContext } from '../../theme/ThemeContext';
import { InputTextProps } from './InputText.types';
import { createStyles } from './InputText.styles';

export const InputText = ({
  label,
  value,
  onInput,
  style,
  showClearButton = false,
  onClear,
}: InputTextProps) => {
  const { theme } = useThemeContext();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const isClearVisible = showClearButton && value.trim().length > 0;

  return (
    <View style={styles.container}>
      <TextInput
        style={[styles.input, isClearVisible && styles.inputWithClear, style]}
        placeholder={label}
        value={value}
        onChangeText={onInput}
        placeholderTextColor={theme.colors.inputPlaceholder}
      />

      {isClearVisible ? (
        <Pressable
          style={styles.clearButton}
          onPress={onClear ?? (() => onInput(''))}
          hitSlop={8}
        >
          <Icon name="close-circle" size={20} color={theme.colors.textSoft} />
        </Pressable>
      ) : null}
    </View>
  );
};

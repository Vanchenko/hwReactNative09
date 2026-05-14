import React, { useMemo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Icon from '@react-native-vector-icons/ionicons';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { useThemeContext } from '../../theme/ThemeContext';

export function HeaderMenuButton() {
  const navigation = useNavigation();
  const { theme } = useThemeContext();
  const styles = useMemo(() => createStyles(), []);

  return (
    <Pressable
      style={styles.button}
      onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
      hitSlop={10}
    >
      <Icon name="menu-outline" size={28} color={theme.colors.text} />
    </Pressable>
  );
}

const createStyles = () => StyleSheet.create({
  button: {
    width: 42,
    height: 42,
    marginLeft: 12,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

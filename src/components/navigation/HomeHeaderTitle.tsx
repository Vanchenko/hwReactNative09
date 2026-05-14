import React, { useMemo } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useThemeContext } from '../../theme/ThemeContext';

export function HomeHeaderTitle() {
  const { theme } = useThemeContext();
  const styles = useMemo(() => createStyles(theme.colors.accent), [theme.colors.accent]);

  return (
    <View style={styles.container}>
      <Image
        source={require('../../../assets/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />
      <Text style={styles.text}>RecipeHUB</Text>
    </View>
  );
}

const createStyles = (accent: string) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logo: {
    width: 36,
    height: 36,
  },
  text: {
    fontSize: 24,
    fontWeight: '800',
    color: accent,
    letterSpacing: 0.2,
  },
});

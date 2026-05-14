import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeContext } from '../theme/ThemeContext';

const SettingsScreen = () => {
  const { theme, themeMode, toggleTheme } = useThemeContext();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>App Overview</Text>
          <Text style={styles.sectionText}>
            The app is focused on simple recipe discovery with visual cards,
            ingredients, instructions and a clean mobile-first navigation flow.
          </Text>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.themeRow}>
            <View style={styles.themeCopy}>
              <Text style={styles.sectionTitle}>Theme</Text>
              <Text style={styles.sectionText}>
                Switch between light and dark appearance for the whole app.
              </Text>
            </View>

            <Switch
              value={themeMode === 'dark'}
              onValueChange={toggleTheme}
              trackColor={{
                false: theme.colors.primarySoft,
                true: theme.colors.primary,
              }}
              thumbColor={theme.colors.textInverse}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const createStyles = (theme: ReturnType<typeof useThemeContext>['theme']) =>
  StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.backgroundAlt,
  },
  screen: {
    flex: 1,
    backgroundColor: theme.colors.backgroundAlt,
  },
  contentContainer: {
    padding: 20,
    gap: 14,
  },
  infoCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.text,
    marginBottom: 8,
  },
  sectionText: {
    fontSize: 15,
    lineHeight: 23,
    color: theme.colors.textMuted,
  },
  themeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  themeCopy: {
    flex: 1,
  },
});

export default SettingsScreen;

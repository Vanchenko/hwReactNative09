import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ThemeMode } from '../theme/theme';

const THEME_MODE_KEY = '@recipehub/themeMode';

export const loadThemeMode = async (): Promise<ThemeMode | null> => {
  const storedValue = await AsyncStorage.getItem(THEME_MODE_KEY);

  return storedValue === 'light' || storedValue === 'dark' ? storedValue : null;
};

export const saveThemeMode = async (themeMode: ThemeMode) => {
  await AsyncStorage.setItem(THEME_MODE_KEY, themeMode);
};

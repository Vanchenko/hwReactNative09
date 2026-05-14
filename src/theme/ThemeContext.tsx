import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { loadThemeMode, saveThemeMode } from '../storage/themeStorage';
import { darkTheme, lightTheme, type AppTheme, type ThemeMode } from './theme';

type ThemeContextValue = {
  theme: AppTheme;
  themeMode: ThemeMode;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

type ThemeProviderProps = {
  children: React.ReactNode;
};

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');
  const [isThemeHydrated, setIsThemeHydrated] = useState(false);

  const toggleTheme = () => {
    setThemeMode(currentTheme =>
      currentTheme === 'light' ? 'dark' : 'light',
    );
  };

  useEffect(() => {
    let isMounted = true;

    const hydrateThemeMode = async () => {
      try {
        const savedThemeMode = await loadThemeMode();

        if (isMounted && savedThemeMode) {
          setThemeMode(savedThemeMode);
        }
      } finally {
        if (isMounted) {
          setIsThemeHydrated(true);
        }
      }
    };

    hydrateThemeMode();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isThemeHydrated) {
      return;
    }

    saveThemeMode(themeMode);
  }, [isThemeHydrated, themeMode]);

  const value = useMemo(
    () => ({
      theme: themeMode === 'dark' ? darkTheme : lightTheme,
      themeMode,
      toggleTheme,
    }),
    [themeMode],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useThemeContext = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useThemeContext must be used inside ThemeProvider.');
  }

  return context;
};

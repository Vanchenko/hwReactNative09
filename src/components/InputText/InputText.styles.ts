import { StyleSheet, Platform } from 'react-native';
import type { AppTheme } from '../../theme/theme';

export const createStyles = (theme: AppTheme) => StyleSheet.create({
  container: {
    width: '100%',
    position: 'relative',
    justifyContent: 'center',
  },
  input: {
    color: Platform.select({android: theme.colors.text, ios: theme.colors.text}),
    fontFamily: 'montserrat',
    fontSize: 16,
    borderWidth: 2,
    borderRadius: 48,
    width: '100%',
    paddingLeft: 25,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  inputWithClear: {
    paddingRight: 48,
  },
  clearButton: {
    position: 'absolute',
    right: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

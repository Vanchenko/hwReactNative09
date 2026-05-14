import { StyleSheet, Platform } from 'react-native';
import type { AppTheme } from '../../theme/theme';
// import { SIZE } from '../../constants/style.ts';

export const createStyles = (theme: AppTheme) => StyleSheet.create({
  container: {
    padding: 12,
    borderRadius: 48,
    backgroundColor: Platform.select({ios: theme.colors.primary, android: theme.colors.primary}),
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  text: {
    color: Platform.select({android: theme.colors.textInverse, ios: theme.colors.textInverse}),
    fontFamily: 'montserrat',
    fontSize: 16,
  }
});

import React, { useMemo } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import DetailsScreen from '../screens/DetailsScreen';
import { ROUTES } from '../constants/routes';
import { createNavigationTheme } from '../theme/theme';
import { useThemeContext } from '../theme/ThemeContext';
import MainDrawerNavigator from './MainDrawerNavigator';
import { RootStackParamList } from './types';

const Stack = createStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const { theme } = useThemeContext();
  const navigationTheme = useMemo(() => createNavigationTheme(theme), [theme]);

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator initialRouteName={ROUTES.MAIN_DRAWER}>
        <Stack.Screen
          name={ROUTES.MAIN_DRAWER}
          component={MainDrawerNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ROUTES.DETAILS}
          component={DetailsScreen}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

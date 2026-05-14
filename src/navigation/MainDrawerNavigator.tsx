import React, { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import {
  DrawerNavigationOptions,
  createDrawerNavigator,
} from '@react-navigation/drawer';
import Icon from '@react-native-vector-icons/ionicons';
import { ROUTES } from '../constants/routes';
import MainTabNavigator from './MainTabNavigator';
import SettingsScreen from '../screens/SettingsScreen';
import { DrawerContent, HeaderMenuButton } from '../components';
import { useThemeContext } from '../theme/ThemeContext';
import { MainDrawerParamList } from './types';

const Drawer = createDrawerNavigator<MainDrawerParamList>();

const renderHomeDrawerIcon = ({
  color,
  size,
}: {
  color: string;
  size: number;
}) => <Icon name="home-outline" size={size} color={color} />;

const renderSettingsDrawerIcon = ({
  color,
  size,
}: {
  color: string;
  size: number;
}) => <Icon name="settings-outline" size={size} color={color} />;

export default function MainDrawerNavigator() {
  const { theme } = useThemeContext();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const screenOptions = useMemo<DrawerNavigationOptions>(
    () => ({
      drawerType: 'front',
      overlayColor: theme.colors.drawerOverlay,
      drawerActiveTintColor: theme.colors.accent,
      drawerInactiveTintColor: theme.colors.textMuted,
      drawerActiveBackgroundColor: theme.colors.accentSoft,
      drawerLabelStyle: styles.drawerLabel,
      drawerStyle: styles.drawer,
      sceneStyle: styles.scene,
      headerStyle: styles.header,
      headerShadowVisible: false,
      headerTitleStyle: styles.headerTitle,
      headerLeft: HeaderMenuButton,
    }),
    [styles, theme],
  );

  return (
    <Drawer.Navigator
      initialRouteName={ROUTES.MAIN_TABS}
      drawerContent={DrawerContent}
      screenOptions={screenOptions}
    >
      <Drawer.Screen
        name={ROUTES.MAIN_TABS}
        component={MainTabNavigator}
        options={{
          title: 'Home',
          headerShown: false,
          drawerIcon: renderHomeDrawerIcon,
        }}
      />
      <Drawer.Screen
        name={ROUTES.SETTINGS}
        component={SettingsScreen}
        options={{
          title: 'Settings',
          drawerIcon: renderSettingsDrawerIcon,
        }}
      />
    </Drawer.Navigator>
  );
}

const createStyles = (theme: ReturnType<typeof useThemeContext>['theme']) =>
  StyleSheet.create({
  scene: {
    backgroundColor: theme.colors.backgroundAlt,
  },
  header: {
    backgroundColor: theme.colors.surface,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: theme.colors.text,
  },
  drawer: {
    width: 292,
    backgroundColor: theme.colors.backgroundAlt,
  },
  drawerLabel: {
    fontSize: 15,
    fontWeight: '600',
    marginLeft: -8,
  },
});

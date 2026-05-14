import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Icon from '@react-native-vector-icons/ionicons';
import { ROUTES } from '../../constants/routes';
import { MainTabParamList } from '../../navigation/types';
import { useThemeContext } from '../../theme/ThemeContext';

type TabRouteName = keyof MainTabParamList;
type TabIconName =
  | 'home'
  | 'home-outline'
  | 'search'
  | 'heart'
  | 'heart-outline';

type TabBarIconProps = {
  color: string;
  focused: boolean;
  routeName: TabRouteName;
  size?: number;
};

const TAB_META: Record<
  TabRouteName,
  {
    label: string;
    activeIcon: TabIconName;
    inactiveIcon: TabIconName;
  }
> = {
  [ROUTES.HOME]: {
    label: 'Home',
    activeIcon: 'home',
    inactiveIcon: 'home-outline',
  },
  [ROUTES.SEARCH]: {
    label: 'Search',
    activeIcon: 'search',
    inactiveIcon: 'search',
  },
  [ROUTES.FAVORITES]: {
    label: 'Favorites',
    activeIcon: 'heart',
    inactiveIcon: 'heart-outline',
  },
};

export function TabBarIcon({
  color,
  focused,
  routeName,
  size = 22,
}: TabBarIconProps) {
  const { theme } = useThemeContext();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const meta = TAB_META[routeName];
  const iconName = focused ? meta.activeIcon : meta.inactiveIcon;

  return (
    <View
      style={[
        styles.tabVisual,
        focused ? styles.tabVisualActive : styles.tabVisualInactive,
      ]}
    >
      <View style={focused ? styles.activeOuterCircle : styles.iconSlot}>
        <View style={focused ? styles.activeInnerCircle : styles.iconWrapper}>
          <Icon
            name={iconName}
            size={size}
            color={focused ? theme.colors.textInverse : color}
          />
        </View>
      </View>

      <Text
        style={[
          styles.tabLabel,
          focused ? styles.tabLabelActive : styles.tabLabelInactive,
        ]}
      >
        {meta.label}
      </Text>
    </View>
  );
}

const createStyles = (theme: ReturnType<typeof useThemeContext>['theme']) =>
  StyleSheet.create({
  tabVisual: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    minWidth: 84,
  },
  tabVisualInactive: {
    gap: 1,
    paddingTop: 8,
  },
  tabVisualActive: {
    gap: 2,
    paddingTop: 2,
  },
  iconSlot: {
    width: 62,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeOuterCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: theme.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -5,
    marginBottom: 2,
  },
  activeInnerCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  tabLabelInactive: {
    color: theme.colors.tabBarInactive,
    opacity: 0.92,
  },
  tabLabelActive: {
    color: theme.colors.tabBarInactive,
    fontWeight: '700',
  },
});

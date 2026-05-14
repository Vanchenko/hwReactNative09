/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';

jest.mock('../src/navigation/AppNavigator', () => {
  const ReactNative = require('react-native');
  const { Text } = ReactNative;
  const MockNavigator = () => <Text>Mock App Navigator</Text>;

  return MockNavigator;
});

jest.mock('../src/store', () => ({
  store: {
    getState: () => ({}),
    subscribe: () => () => {},
    dispatch: jest.fn(),
  },
}));

jest.mock('../src/store/favoritesSlice', () => ({
  setFavoriteRecipeIds: (payload: string[]) => ({
    type: 'favorites/setFavoriteRecipeIds',
    payload,
  }),
  setFavoritesHydrated: (payload: boolean) => ({
    type: 'favorites/setFavoritesHydrated',
    payload,
  }),
}));

jest.mock('../src/storage/favoritesStorage', () => ({
  loadFavoriteRecipeIds: jest.fn().mockResolvedValue([]),
}));

jest.mock('../src/storage/themeStorage', () => ({
  loadThemeMode: jest.fn().mockResolvedValue('light'),
  saveThemeMode: jest.fn(),
}));

import App from '../App';

test('renders correctly', async () => {
  await ReactTestRenderer.act(async () => {
    ReactTestRenderer.create(<App />);
    await Promise.resolve();
  });
});

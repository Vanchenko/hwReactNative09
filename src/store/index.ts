import { configureStore } from '@reduxjs/toolkit';
import favoritesReducer from './favoritesSlice';
import recipesReducer from './recipesSlice';

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
    recipes: recipesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

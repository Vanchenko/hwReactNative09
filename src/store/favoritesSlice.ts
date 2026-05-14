import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type FavoritesState = {
  ids: string[];
  isHydrated: boolean;
};

const initialState: FavoritesState = {
  ids: [],
  isHydrated: false,
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    setFavoriteRecipeIds(state, action: PayloadAction<string[]>) {
      state.ids = Array.from(new Set(action.payload));
    },
    addFavoriteRecipeId(state, action: PayloadAction<string>) {
      if (!state.ids.includes(action.payload)) {
        state.ids.push(action.payload);
      }
    },
    removeFavoriteRecipeId(state, action: PayloadAction<string>) {
      state.ids = state.ids.filter(id => id !== action.payload);
    },
    setFavoritesHydrated(state, action: PayloadAction<boolean>) {
      state.isHydrated = action.payload;
    },
  },
});

export const {
  setFavoriteRecipeIds,
  addFavoriteRecipeId,
  removeFavoriteRecipeId,
  setFavoritesHydrated,
} = favoritesSlice.actions;

export default favoritesSlice.reducer;

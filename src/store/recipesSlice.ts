import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Recipe } from '../api';

type RecipesState = {
  items: Recipe[];
  isLoading: boolean;
  isLoadingMore: boolean;
  errorMessage: string;
  loadMoreErrorMessage: string;
};

const initialState: RecipesState = {
  items: [],
  isLoading: false,
  isLoadingMore: false,
  errorMessage: '',
  loadMoreErrorMessage: '',
};

const recipesSlice = createSlice({
  name: 'recipes',
  initialState,
  reducers: {
    setRecipes(state, action: PayloadAction<Recipe[]>) {
      state.items = action.payload;
    },
    appendRecipes(state, action: PayloadAction<Recipe[]>) {
      state.items = [...state.items, ...action.payload];
    },
    setIsLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    setIsLoadingMore(state, action: PayloadAction<boolean>) {
      state.isLoadingMore = action.payload;
    },
    setErrorMessage(state, action: PayloadAction<string>) {
      state.errorMessage = action.payload;
    },
    setLoadMoreErrorMessage(state, action: PayloadAction<string>) {
      state.loadMoreErrorMessage = action.payload;
    },
    clearRecipeErrors(state) {
      state.errorMessage = '';
      state.loadMoreErrorMessage = '';
    },
  },
});

export const {
  setRecipes,
  appendRecipes,
  setIsLoading,
  setIsLoadingMore,
  setErrorMessage,
  setLoadMoreErrorMessage,
  clearRecipeErrors,
} = recipesSlice.actions;

export default recipesSlice.reducer;

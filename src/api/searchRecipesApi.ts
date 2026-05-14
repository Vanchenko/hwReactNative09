import { fetchMealDb } from './mealDbClient';
import {
  mapMealDbCategoryToRecipeCategory,
  mapMealToRecipeListItem,
  normalizeIngredientFilter,
} from './recipeApi.utils';
import type {
  MealDbCategoriesResponse,
  MealDbFilterResponse,
  MealDbResponse,
} from './recipeApi.types';

// categories.php returns rich category metadata, including thumbnails.
export const fetchCategories = async () => {
  const response = await fetchMealDb<MealDbCategoriesResponse>('categories.php');

  return (response.categories ?? []).map(mapMealDbCategoryToRecipeCategory);
};

// filter.php returns lightweight list items for catalog/search grids.
export const fetchRecipesByCategory = async (category: string) => {
  const response = await fetchMealDb<MealDbFilterResponse>(
    `filter.php?c=${encodeURIComponent(category)}`,
  );

  return (response.meals ?? []).map(mapMealToRecipeListItem);
};

// TheMealDB expects ingredient filters with underscores instead of spaces.
export const fetchRecipesByIngredient = async (ingredient: string) => {
  const normalizedIngredient = normalizeIngredientFilter(ingredient);

  if (!normalizedIngredient) {
    return [];
  }

  const response = await fetchMealDb<MealDbFilterResponse>(
    `filter.php?i=${encodeURIComponent(normalizedIngredient)}`,
  );

  return (response.meals ?? []).map(mapMealToRecipeListItem);
};

// Name search can return full meals, but SearchScreen only needs list-card fields.
export const searchRecipesByName = async (query: string) => {
  const normalizedQuery = query.trim();

  if (!normalizedQuery) {
    return [];
  }

  const response = await fetchMealDb<MealDbResponse>(
    `search.php?s=${encodeURIComponent(normalizedQuery)}`,
  );

  return (response.meals ?? []).map(mapMealToRecipeListItem);
};

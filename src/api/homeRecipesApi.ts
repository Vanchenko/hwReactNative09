import { MealDbApiError } from './apiErrors';
import { fetchMealDb } from './mealDbClient';
import { mapMealDbMealToRecipe } from './recipeApi.utils';
import type { MealDbResponse, Recipe } from './recipeApi.types';

const HOME_RECIPES_COUNT = 10;
const HOME_MIN_RANDOM_REQUESTS = 5;
const HOME_MAX_RANDOM_REQUESTS = 12;

// Collects a batch of random meals and tries to avoid duplicates already shown on Home.
export const fetchHomeRecipes = async (
  excludedRecipeIds: string[] = [],
  recipesCount = HOME_RECIPES_COUNT,
) => {
  const excludedIdsSet = new Set(excludedRecipeIds);
  const uniqueRecipes = new Map<string, Recipe>();
  const fetchedRecipes: Recipe[] = [];
  let requestsCount = 0;
  const maxRandomRequests = Math.max(HOME_MAX_RANDOM_REQUESTS, recipesCount + 4);

  while (
    uniqueRecipes.size < recipesCount &&
    requestsCount < maxRandomRequests
  ) {
    const remainingMinimumRequests = Math.max(
      HOME_MIN_RANDOM_REQUESTS - requestsCount,
      0,
    );
    const remainingUniqueRecipes = recipesCount - uniqueRecipes.size;
    const batchSize = Math.max(remainingMinimumRequests, remainingUniqueRecipes);

    // random.php returns one meal per request, so we batch multiple calls in parallel.
    const batchResults = await Promise.allSettled(
      Array.from({ length: batchSize }, () =>
        fetchMealDb<MealDbResponse>('random.php'),
      ),
    );

    requestsCount += batchSize;

    batchResults.forEach(result => {
      const meal = result.status === 'fulfilled' ? result.value.meals?.[0] : null;

      if (!meal) {
        return;
      }

      const recipe = mapMealDbMealToRecipe(meal);

      if (excludedIdsSet.has(recipe.id)) {
        return;
      }

      fetchedRecipes.push(recipe);

      if (!uniqueRecipes.has(recipe.id)) {
        uniqueRecipes.set(recipe.id, recipe);
      }
    });
  }

  const nextRecipes = Array.from(uniqueRecipes.values()).slice(
    0,
    recipesCount,
  );

  if (nextRecipes.length === recipesCount) {
    return nextRecipes;
  }

  if (fetchedRecipes.length >= recipesCount) {
    return fetchedRecipes.slice(0, recipesCount);
  }

  if (fetchedRecipes.length > 0) {
    return fetchedRecipes;
  }

  throw new MealDbApiError(
    'empty',
    'No recipes were returned by TheMealDB random endpoint.',
  );
};

// Details always uses lookup-by-id so the screen gets the full recipe payload.
export const fetchRecipeById = async (recipeId: string) => {
  const response = await fetchMealDb<MealDbResponse>(
    `lookup.php?i=${encodeURIComponent(recipeId)}`,
  );
  const meal = response.meals?.[0];

  return meal ? mapMealDbMealToRecipe(meal) : null;
};

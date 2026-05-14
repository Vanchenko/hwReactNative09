import type {
  Difficulty,
  MealDbCategoryItem,
  MealDbFilterMeal,
  MealDbMeal,
  Recipe,
  RecipeCategory,
  RecipeIngredient,
  RecipeListItem,
} from './recipeApi.types';

const FALLBACK_RECIPE_IMAGE = require('../../assets/img_recipe1.png');

const AUTHOR_PROFILES = [
  {
    name: 'Kelly Mayer',
    avatar: require('../../assets/ava_kelly_mayer.png'),
  },
  {
    name: 'Dave Robert',
    avatar: require('../../assets/ava_dave_robert.png'),
  },
  {
    name: 'Rick Dolynsky',
    avatar: require('../../assets/ava_rick_dolynsky.png'),
  },
] as const;

export const normalizeValue = (value: string | null | undefined) =>
  value?.trim() ?? '';

const normalizeInstructions = (value: string | null | undefined) =>
  normalizeValue(value).replace(/\r\n/g, '\n').replace(/\n{2,}/g, '\n');

// Ingredient images are served by TheMealDB through a predictable file-name pattern.
const createIngredientImageSource = (ingredientName: string) => {
  const normalizedIngredientName = ingredientName
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '_');

  return {
    uri: `https://www.themealdb.com/images/ingredients/${encodeURIComponent(normalizedIngredientName)}-small.png`,
  };
};

const extractIngredients = (meal: MealDbMeal) => {
  const items: RecipeIngredient[] = [];

  for (let index = 1; index <= 20; index += 1) {
    const ingredient = normalizeValue(meal[`strIngredient${index}`]);
    const measure = normalizeValue(meal[`strMeasure${index}`]);

    if (!ingredient) {
      continue;
    }

    items.push({
      name: ingredient,
      measure,
      image: createIngredientImageSource(ingredient),
    });
  }

  return items;
};

// Ratings are synthetic in this UI, so we derive stable values from idMeal.
const createStableRating = (id: string, minimum: number, maximum: number) => {
  const totalSteps = Math.round((maximum - minimum) * 10);
  const numericId = Number.parseInt(id, 10) || 0;
  const step = numericId % (totalSteps + 1);

  return Number((minimum + step / 10).toFixed(1));
};

const deriveDifficulty = (ingredientsCount: number): Difficulty => {
  if (ingredientsCount >= 9) {
    return 'Hard';
  }

  if (ingredientsCount >= 6) {
    return 'Medium';
  }

  return 'Easy';
};

const deriveDuration = (
  ingredientsCount: number,
  instructions: string,
  id: string,
) => {
  const numericId = Number.parseInt(id, 10) || 0;
  const stepsCount = instructions.split(/\n+/).filter(Boolean).length || 1;
  const estimatedMinutes =
    12 + ingredientsCount * 3 + stepsCount * 4 + (numericId % 4) * 5;

  return `${Math.min(estimatedMinutes, 95)} Min`;
};

const createDescription = (
  instructions: string,
  category: string | null,
  area: string | null,
) => {
  const firstSentence = instructions
    .split(/(?<=[.!?])\s+/)[0]
    ?.replace(/\n/g, ' ')
    .trim();

  if (firstSentence) {
    return firstSentence;
  }

  const fallbackMeta = [category, area].filter(Boolean).join(' ');

  return fallbackMeta
    ? `${fallbackMeta} recipe from TheMealDB.`
    : 'Recipe from TheMealDB.';
};

const createRecipeImageSource = (value: string | null | undefined) =>
  normalizeValue(value) ? { uri: normalizeValue(value) } : FALLBACK_RECIPE_IMAGE;

export const normalizeIngredientFilter = (ingredient: string) =>
  ingredient.trim().replace(/\s+/g, '_');

// Converts filter/search list payloads into the lightweight card model used in grids.
export const mapMealToRecipeListItem = (
  meal: Pick<MealDbFilterMeal, 'idMeal' | 'strMeal' | 'strMealThumb'>,
): RecipeListItem => ({
  id: meal.idMeal,
  title: normalizeValue(meal.strMeal) || 'Untitled recipe',
  image: createRecipeImageSource(meal.strMealThumb),
  imageRating: createStableRating(meal.idMeal, 4.1, 4.9),
});

// Converts a full lookup/search meal into the richer app model used by Home and Details.
export const mapMealDbMealToRecipe = (meal: MealDbMeal): Recipe => {
  const instructions =
    normalizeInstructions(meal.strInstructions) ||
    'Recipe instructions are not available yet.';
  const ingredients = extractIngredients(meal);
  const numericId = Number.parseInt(meal.idMeal, 10) || 0;
  const authorProfile = AUTHOR_PROFILES[numericId % AUTHOR_PROFILES.length];

  return {
    id: meal.idMeal,
    title: normalizeValue(meal.strMeal) || 'Untitled recipe',
    author: authorProfile.name,
    description: createDescription(
      instructions,
      meal.strCategory,
      meal.strArea,
    ),
    image: createRecipeImageSource(meal.strMealThumb),
    authorAvatar: authorProfile.avatar,
    rating: createStableRating(meal.idMeal, 3.9, 4.9),
    imageRating: createStableRating(meal.idMeal, 4.1, 4.9),
    duration: deriveDuration(ingredients.length, instructions, meal.idMeal),
    difficulty: deriveDifficulty(ingredients.length),
    instructions,
    ingredients,
  };
};

export const mapMealDbCategoryToRecipeCategory = (
  category: MealDbCategoryItem,
): RecipeCategory => ({
  id: category.idCategory,
  name: normalizeValue(category.strCategory) || 'Unknown category',
  description: normalizeValue(category.strCategoryDescription),
  thumbnail: createRecipeImageSource(category.strCategoryThumb),
});

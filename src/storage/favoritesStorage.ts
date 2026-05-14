import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITE_RECIPE_IDS_KEY = '@recipehub/favoriteRecipeIds';

export const loadFavoriteRecipeIds = async () => {
  const storedValue = await AsyncStorage.getItem(FAVORITE_RECIPE_IDS_KEY);

  if (!storedValue) {
    return [];
  }

  try {
    const parsedValue = JSON.parse(storedValue);

    return Array.isArray(parsedValue)
      ? parsedValue.filter((item): item is string => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
};

export const saveFavoriteRecipeIds = async (recipeIds: string[]) => {
  await AsyncStorage.setItem(
    FAVORITE_RECIPE_IDS_KEY,
    JSON.stringify(Array.from(new Set(recipeIds))),
  );
};

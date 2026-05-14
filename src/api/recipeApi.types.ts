import type { ImageSourcePropType } from 'react-native';

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface RecipeIngredient {
  name: string;
  measure: string;
  image: ImageSourcePropType;
}

export interface Recipe {
  id: string;
  title: string;
  author: string;
  description: string;
  image: ImageSourcePropType;
  authorAvatar: ImageSourcePropType;
  rating: number;
  imageRating: number;
  duration: string;
  difficulty: Difficulty;
  instructions: string;
  ingredients: RecipeIngredient[];
}

export interface RecipeListItem {
  id: string;
  title: string;
  image: ImageSourcePropType;
  imageRating: number;
}

export interface RecipeCategory {
  id: string;
  name: string;
  description: string;
  thumbnail: ImageSourcePropType;
}

export type MealDbMeal = {
  idMeal: string;
  strMeal: string;
  strInstructions: string | null;
  strMealThumb: string | null;
  strCategory: string | null;
  strArea: string | null;
  [key: `strIngredient${number}`]: string | null | undefined;
  [key: `strMeasure${number}`]: string | null | undefined;
};

export type MealDbResponse = {
  meals: MealDbMeal[] | null;
};

export type MealDbFilterMeal = {
  idMeal: string;
  strMeal: string | null;
  strMealThumb: string | null;
};

export type MealDbFilterResponse = {
  meals: MealDbFilterMeal[] | null;
};

export type MealDbCategoryItem = {
  idCategory: string;
  strCategory: string | null;
  strCategoryThumb: string | null;
  strCategoryDescription: string | null;
};

export type MealDbCategoriesResponse = {
  categories: MealDbCategoryItem[] | null;
};

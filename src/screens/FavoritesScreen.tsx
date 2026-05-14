import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { StackScreenProps } from '@react-navigation/stack';
import { useDispatch, useSelector } from 'react-redux';
import Icon from '@react-native-vector-icons/ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  fetchRecipeById,
  getApiErrorMessage,
  type Recipe,
} from '../api';
import { ErrorMessage } from '../components';
import { RecipeCard } from '../components/RecipeCard';
import { ROUTES } from '../constants/routes';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';
import type { AppDispatch, RootState } from '../store';
import { removeFavoriteRecipeId } from '../store/favoritesSlice';
import { saveFavoriteRecipeIds } from '../storage/favoritesStorage';
import { useThemeContext } from '../theme/ThemeContext';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, typeof ROUTES.FAVORITES>,
  StackScreenProps<RootStackParamList>
>;

const FavoritesScreen = ({ navigation }: Props) => {
  const dispatch = useDispatch<AppDispatch>();
  const { theme } = useThemeContext();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { ids: favoriteRecipeIds, isHydrated: isFavoritesHydrated } = useSelector(
    (state: RootState) => state.favorites,
  );
  const [favoriteRecipes, setFavoriteRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const loadFavoriteRecipes = useCallback(async () => {
    if (!isFavoritesHydrated) {
      return;
    }

    if (favoriteRecipeIds.length === 0) {
      setFavoriteRecipes([]);
      setErrorMessage('');
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setErrorMessage('');

    try {
      const results = await Promise.allSettled(
        favoriteRecipeIds.map(recipeId => fetchRecipeById(recipeId)),
      );

      const nextFavoriteRecipes = results.flatMap(result =>
        result.status === 'fulfilled' && result.value ? [result.value] : [],
      );

      if (nextFavoriteRecipes.length === 0) {
        setFavoriteRecipes([]);
        setErrorMessage('We could not load your favorite recipes right now.');
        return;
      }

      setFavoriteRecipes(nextFavoriteRecipes);
    } catch (error) {
      setFavoriteRecipes([]);
      setErrorMessage(getApiErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }, [favoriteRecipeIds, isFavoritesHydrated]);

  useEffect(() => {
    loadFavoriteRecipes();
  }, [loadFavoriteRecipes]);

  const handleRemoveFavorite = useCallback(
    async (recipeId: string) => {
      const nextFavoriteRecipeIds = favoriteRecipeIds.filter(id => id !== recipeId);

      try {
        await saveFavoriteRecipeIds(nextFavoriteRecipeIds);
        dispatch(removeFavoriteRecipeId(recipeId));
        setFavoriteRecipes(currentRecipes =>
          currentRecipes.filter(recipe => recipe.id !== recipeId),
        );
      } catch {
        Alert.alert(
          'Favorites update failed',
          'We could not remove this recipe from favorites right now. Please try again.',
        );
      }
    },
    [dispatch, favoriteRecipeIds],
  );

  const handleRemoveFavoritePress = useCallback(
    (recipeId: string) => {
      handleRemoveFavorite(recipeId);
    },
    [handleRemoveFavorite],
  );

  if (!isFavoritesHydrated || isLoading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.stateContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text style={styles.stateText}>Loading favorites...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (errorMessage && favoriteRecipes.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.stateContainer}>
          <ErrorMessage
            message={errorMessage}
            actionLabel="Try again"
            onAction={loadFavoriteRecipes}
            messageStyle={styles.stateText}
          />
        </View>
      </SafeAreaView>
    );
  }

  if (favoriteRecipeIds.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.emptyCard}>
          <Text style={styles.title}>Favorite recipes</Text>
          <Text style={styles.text}>
            Save recipes from the details screen, and they will appear here for quick access.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <View style={styles.headerCard}>
          <Text style={styles.title}>Favorite recipes</Text>
          <Text style={styles.subtitle}>
            Open a recipe or remove it from your saved list.
          </Text>
        </View>

        {favoriteRecipes.map(recipe => (
          <View key={recipe.id} style={styles.recipeCardWrapper}>
            <RecipeCard
              title={recipe.title}
              author={recipe.author}
              description={recipe.description}
              image={recipe.image}
              authorAvatar={recipe.authorAvatar}
              rating={recipe.rating}
              imageRating={recipe.imageRating}
              duration={recipe.duration}
              difficulty={recipe.difficulty}
              onPress={() =>
                navigation.navigate(ROUTES.DETAILS, { recipeId: recipe.id })
              }
            />

            <Pressable
              style={styles.removeButton}
              onPress={() => handleRemoveFavoritePress(recipe.id)}
            >
              <Icon
                name="heart-dislike"
                size={18}
                color={theme.colors.textInverse}
              />
            </Pressable>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const createStyles = (theme: ReturnType<typeof useThemeContext>['theme']) =>
  StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 28,
    gap: 14,
  },
  stateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 16,
  },
  stateText: {
    fontSize: 16,
    lineHeight: 22,
    color: theme.colors.textMuted,
    textAlign: 'center',
  },
  headerCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  emptyCard: {
    marginHorizontal: 20,
    marginTop: 12,
    backgroundColor: theme.colors.surface,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: theme.colors.text,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: theme.colors.textMuted,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: theme.colors.textMuted,
  },
  recipeCardWrapper: {
    position: 'relative',
  },
  removeButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: theme.colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#9E3D22',
    shadowOpacity: 0.22,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 6,
  },
});

export default FavoritesScreen;

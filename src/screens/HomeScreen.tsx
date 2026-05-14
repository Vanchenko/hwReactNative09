import React, { useCallback, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { StackScreenProps } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fetchHomeRecipes, getApiErrorMessage } from '../api';
import { ROUTES } from '../constants/routes';
import { ErrorMessage } from '../components';
import { RecipeCard } from '../components/RecipeCard';
import { MainTabParamList, RootStackParamList } from '../navigation/types';
import type { AppDispatch, RootState } from '../store';
import { useThemeContext } from '../theme/ThemeContext';
import {
  appendRecipes,
  clearRecipeErrors,
  setErrorMessage,
  setIsLoading,
  setIsLoadingMore,
  setLoadMoreErrorMessage,
  setRecipes,
} from '../store/recipesSlice';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, typeof ROUTES.HOME>,
  StackScreenProps<RootStackParamList>
>;

const HomeScreen = ({ navigation }: Props) => {
  const dispatch = useDispatch<AppDispatch>();
  const { theme } = useThemeContext();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const {
    items: recipes,
    isLoading,
    isLoadingMore,
    errorMessage,
    loadMoreErrorMessage,
  } = useSelector((state: RootState) => state.recipes);

  const loadRecipes = useCallback(async () => {
    dispatch(setIsLoading(true));
    dispatch(clearRecipeErrors());

    try {
      const nextRecipes = await fetchHomeRecipes();
      dispatch(setRecipes(nextRecipes));
    } catch (error) {
      dispatch(setErrorMessage(getApiErrorMessage(error)));
    } finally {
      dispatch(setIsLoading(false));
    }
  }, [dispatch]);

  useEffect(() => {
    loadRecipes();
  }, [loadRecipes]);

  const handleLoadMore = useCallback(async () => {
    dispatch(setIsLoadingMore(true));
    dispatch(setLoadMoreErrorMessage(''));

    try {
      const nextRecipes = await fetchHomeRecipes(recipes.map(recipe => recipe.id));

      if (nextRecipes.length === 0) {
        dispatch(
          setLoadMoreErrorMessage(
            'No more unique recipes were returned right now.',
          ),
        );
        return;
      }

      dispatch(appendRecipes(nextRecipes));
    } catch (error) {
      dispatch(setLoadMoreErrorMessage(getApiErrorMessage(error)));
    } finally {
      dispatch(setIsLoadingMore(false));
    }
  }, [dispatch, recipes]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.stateContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text style={styles.stateText}>Loading recipes...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (errorMessage && recipes.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.stateContainer}>
          <ErrorMessage
            message={errorMessage}
            actionLabel="Try again"
            onAction={loadRecipes}
            messageStyle={styles.stateText}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        {recipes.map(recipe => (
          <RecipeCard
            key={recipe.id}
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
        ))}

        {loadMoreErrorMessage ? (
          <ErrorMessage
            message={loadMoreErrorMessage}
            containerStyle={styles.loadMoreErrorContainer}
            messageStyle={styles.loadMoreErrorText}
          />
        ) : null}

        <Pressable
          style={[
            styles.loadMoreButton,
            isLoadingMore && styles.loadMoreButtonDisabled,
          ]}
          onPress={handleLoadMore}
          disabled={isLoadingMore}
        >
          {isLoadingMore ? (
            <ActivityIndicator size="small" color={theme.colors.textInverse} />
          ) : (
            <Text style={styles.loadMoreButtonText}>Load more</Text>
          )}
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

const createStyles = (theme: ReturnType<typeof useThemeContext>['theme']) =>
  StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.backgroundAlt,
  },
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    paddingLeft: 24,
    paddingRight: 24,
    paddingTop: 12,
    paddingBottom: 20,
  },
  stateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 16,
  },
  stateText: {
    color: theme.colors.textMuted,
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
  },
  loadMoreButton: {
    width: '100%',
    backgroundColor: theme.colors.accent,
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  loadMoreButtonDisabled: {
    opacity: 0.72,
  },
  loadMoreButtonText: {
    color: theme.colors.textInverse,
    fontSize: 16,
    fontWeight: '700',
  },
  loadMoreErrorText: {
    color: theme.colors.accentText,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  loadMoreErrorContainer: {
    gap: 0,
  },
});

export default HomeScreen;

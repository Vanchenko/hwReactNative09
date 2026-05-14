import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { StackScreenProps } from '@react-navigation/stack';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ErrorMessage, InputText, RecipeCardSmall } from '../components';
import { ROUTES } from '../constants/routes';
import {
  fetchCategories,
  fetchRecipesByCategory,
  fetchRecipesByIngredient,
  getApiErrorMessage,
  type RecipeCategory,
  type RecipeListItem,
  searchRecipesByName,
} from '../api';
import { MainTabParamList, RootStackParamList } from '../navigation/types';
import { useThemeContext } from '../theme/ThemeContext';

const SEARCH_MODE = {
  NAME: 'name',
  CATEGORIES: 'categories',
  INGREDIENTS: 'ingredients',
} as const;

type SearchMode = (typeof SEARCH_MODE)[keyof typeof SEARCH_MODE];

const SEARCH_MODE_OPTIONS: Array<{ key: SearchMode; label: string }> = [
  { key: SEARCH_MODE.NAME, label: 'Name' },
  { key: SEARCH_MODE.CATEGORIES, label: 'Categories' },
  { key: SEARCH_MODE.INGREDIENTS, label: 'Ingredients' },
];

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, typeof ROUTES.SEARCH>,
  StackScreenProps<RootStackParamList>
>;

const SearchScreen = ({ navigation }: Props) => {
  const { theme } = useThemeContext();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const [mode, setMode] = useState<SearchMode>(SEARCH_MODE.CATEGORIES);
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [categories, setCategories] = useState<RecipeCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [ingredientQuery, setIngredientQuery] = useState('');
  const [debouncedIngredientQuery, setDebouncedIngredientQuery] = useState('');
  const [results, setResults] = useState<RecipeListItem[]>([]);
  const [isLoadingFilters, setIsLoadingFilters] = useState(true);
  const [isLoadingResults, setIsLoadingResults] = useState(false);
  const [filtersErrorMessage, setFiltersErrorMessage] = useState('');
  const [resultsErrorMessage, setResultsErrorMessage] = useState('');
  const [reloadToken, setReloadToken] = useState(0);
  const resultsRequestIdRef = useRef(0);

  const isNameMode = mode === SEARCH_MODE.NAME;
  const isCategoriesMode = mode === SEARCH_MODE.CATEGORIES;
  const isIngredientsMode = mode === SEARCH_MODE.INGREDIENTS;

  const loadBrowseMetadata = useCallback(async () => {
    setIsLoadingFilters(true);
    setFiltersErrorMessage('');

    const [categoriesResult] = await Promise.allSettled([fetchCategories()]);

    if (categoriesResult.status === 'fulfilled') {
      setCategories(categoriesResult.value);
      setSelectedCategory(current =>
        current || categoriesResult.value[0]?.name || '',
      );
    } else {
      setCategories([]);
    }

    if (categoriesResult.status === 'rejected') {
      setFiltersErrorMessage(getApiErrorMessage(categoriesResult.reason));
    }

    setIsLoadingFilters(false);
  }, []);

  useEffect(() => {
    loadBrowseMetadata();
  }, [loadBrowseMetadata]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 450);

    return () => clearTimeout(timeoutId);
  }, [query]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedIngredientQuery(ingredientQuery.trim());
    }, 450);

    return () => clearTimeout(timeoutId);
  }, [ingredientQuery]);

  useEffect(() => {
    const requestId = resultsRequestIdRef.current + 1;
    resultsRequestIdRef.current = requestId;

    const applyResults = async () => {
      setResultsErrorMessage('');

      if (isNameMode) {
        if (debouncedQuery.length < 2) {
          setResults([]);
          setIsLoadingResults(false);
          return;
        }

        setIsLoadingResults(true);

        try {
          const nextResults = await searchRecipesByName(debouncedQuery);

          if (resultsRequestIdRef.current !== requestId) {
            return;
          }

          setResults(nextResults);
        } catch (error) {
          if (resultsRequestIdRef.current !== requestId) {
            return;
          }

          setResults([]);
          setResultsErrorMessage(getApiErrorMessage(error));
        } finally {
          if (resultsRequestIdRef.current === requestId) {
            setIsLoadingResults(false);
          }
        }

        return;
      }

      if (isCategoriesMode) {
        if (!selectedCategory) {
          setResults([]);
          setIsLoadingResults(false);
          return;
        }

        setIsLoadingResults(true);

        try {
          const nextResults = await fetchRecipesByCategory(selectedCategory);

          if (resultsRequestIdRef.current !== requestId) {
            return;
          }

          setResults(nextResults);
        } catch (error) {
          if (resultsRequestIdRef.current !== requestId) {
            return;
          }

          setResults([]);
          setResultsErrorMessage(getApiErrorMessage(error));
        } finally {
          if (resultsRequestIdRef.current === requestId) {
            setIsLoadingResults(false);
          }
        }

        return;
      }

      if (debouncedIngredientQuery.length < 2) {
        setResults([]);
        setIsLoadingResults(false);
        return;
      }

      setIsLoadingResults(true);

      try {
        const nextResults = await fetchRecipesByIngredient(
          debouncedIngredientQuery,
        );

        if (resultsRequestIdRef.current !== requestId) {
          return;
        }

        setResults(nextResults);
      } catch (error) {
        if (resultsRequestIdRef.current !== requestId) {
          return;
        }

        setResults([]);
        setResultsErrorMessage(getApiErrorMessage(error));
      } finally {
        if (resultsRequestIdRef.current === requestId) {
          setIsLoadingResults(false);
        }
      }
    };

    applyResults();
  }, [
    debouncedIngredientQuery,
    debouncedQuery,
    isCategoriesMode,
    isIngredientsMode,
    isNameMode,
    reloadToken,
    selectedCategory,
  ]);

  const handleRetry = useCallback(() => {
    if (!isNameMode) {
      loadBrowseMetadata();
    }

    setReloadToken(current => current + 1);
  }, [isNameMode, loadBrowseMetadata]);

  const resultsTitle = useMemo(() => {
    if (isNameMode) {
      return debouncedQuery.length >= 2
        ? `Found ${results.length} recipes`
        : 'Search results';
    }

    if (isCategoriesMode) {
      return selectedCategory ? `${selectedCategory} recipes` : 'Category recipes';
    }

    return debouncedIngredientQuery.length >= 2
      ? `${debouncedIngredientQuery} recipes`
      : 'Ingredient recipes';
  }, [
    debouncedIngredientQuery,
    debouncedQuery.length,
    isCategoriesMode,
    isNameMode,
    results.length,
    selectedCategory,
  ]);

  const emptyStateText = useMemo(() => {
    if (resultsErrorMessage) {
      return resultsErrorMessage;
    }

    if (!isNameMode && filtersErrorMessage && !results.length) {
      return filtersErrorMessage;
    }

    if (isNameMode) {
      if (debouncedQuery.length < 2) {
        return 'Type at least 2 characters to search by recipe name.';
      }

      return 'No recipes found for this search.';
    }

    if (isCategoriesMode) {
      return selectedCategory
        ? 'No recipes found for this category.'
        : 'Choose a category to see recipes.';
    }

    if (debouncedIngredientQuery.length < 2) {
      return 'Type at least 2 characters to search by ingredient.';
    }

    return 'No recipes found for this ingredient.';
  }, [
    debouncedIngredientQuery.length,
    debouncedQuery.length,
    filtersErrorMessage,
    isCategoriesMode,
    isNameMode,
    results.length,
    resultsErrorMessage,
    selectedCategory,
  ]);

  const headerContent = useMemo(
    () => (
      <View style={styles.headerBlock}>
        <View style={styles.modeCard}>
          <View style={styles.modeRow}>
            {SEARCH_MODE_OPTIONS.map(option => {
              const isActive = mode === option.key;

              return (
                <Pressable
                  key={option.key}
                  style={[styles.modeChip, isActive && styles.modeChipActive]}
                  onPress={() => setMode(option.key)}
                >
                  <Text
                    style={[
                      styles.modeChipText,
                      isActive && styles.modeChipTextActive,
                    ]}
                  >
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {isNameMode ? (
            <View style={styles.sectionCard}>
              <Text style={styles.sectionTitle}>Search by name</Text>
              <Text style={styles.sectionText}>
                Start typing at least 2 letters and we&apos;ll look up matching
                meals.
              </Text>

              <InputText
                label="Search recipes..."
                value={query}
                onInput={setQuery}
                showClearButton
                onClear={() => setQuery('')}
                style={styles.searchInput}
              />
            </View>
          ) : null}

          {isCategoriesMode ? (
            <View style={styles.sectionCard}>
              <Text style={styles.sectionTitle}>Browse categories</Text>
              <Text style={styles.sectionText}>
                Pick a category and we&apos;ll show matching meals from TheMealDB.
              </Text>

              {isLoadingFilters && categories.length === 0 ? (
                <View style={styles.inlineLoader}>
                  <ActivityIndicator size="small" color={theme.colors.primary} />
                </View>
              ) : (
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.categoriesRow}
                >
                  {categories.map(category => {
                    const isSelected = category.name === selectedCategory;

                    return (
                      <Pressable
                        key={category.id}
                        style={[
                          styles.categoryCard,
                          isSelected && styles.categoryCardActive,
                        ]}
                        onPress={() => setSelectedCategory(category.name)}
                      >
                        <Image
                          source={category.thumbnail}
                          style={styles.categoryImage}
                          resizeMode="cover"
                        />

                        <Text
                          style={[
                            styles.categoryName,
                            isSelected && styles.categoryNameActive,
                          ]}
                          numberOfLines={2}
                        >
                          {category.name}
                        </Text>
                      </Pressable>
                    );
                  })}
                </ScrollView>
              )}
            </View>
          ) : null}

          {isIngredientsMode ? (
            <View style={styles.sectionCard}>
              <Text style={styles.sectionTitle}>Search by ingredient</Text>
              <Text style={styles.sectionText}>
                Try ingredients like chicken, salmon, beef, avocado or tomato.
              </Text>

              <InputText
                label="Search ingredients..."
                value={ingredientQuery}
                onInput={setIngredientQuery}
                showClearButton
                onClear={() => setIngredientQuery('')}
                style={styles.searchInput}
              />
            </View>
          ) : null}
        </View>

        <View style={styles.resultsHeader}>
          <Text style={styles.resultsTitle}>{resultsTitle}</Text>
          <Text style={styles.resultsCount}>
            {isLoadingResults ? 'Loading...' : `${results.length} items`}
          </Text>
        </View>
      </View>
    ),
    [
      categories,
      isCategoriesMode,
      isLoadingFilters,
      isLoadingResults,
      isIngredientsMode,
      isNameMode,
      mode,
      ingredientQuery,
      query,
      results.length,
      resultsTitle,
      selectedCategory,
      styles,
      theme.colors.primary,
    ],
  );

  const emptyContent = useMemo(() => {
    if (isLoadingResults) {
      return (
        <View style={styles.stateCard}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text style={styles.stateText}>Loading recipes...</Text>
        </View>
      );
    }

    if (resultsErrorMessage || filtersErrorMessage) {
      return (
        <View style={styles.stateCard}>
          <ErrorMessage
            message={emptyStateText}
            actionLabel="Try again"
            onAction={handleRetry}
            messageStyle={styles.stateText}
          />
        </View>
      );
    }

    return (
      <View style={styles.stateCard}>
        <Text style={styles.stateText}>{emptyStateText}</Text>
      </View>
    );
  }, [
    emptyStateText,
    filtersErrorMessage,
    handleRetry,
    isLoadingResults,
    resultsErrorMessage,
    styles,
    theme.colors.primary,
  ]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={results}
        keyExtractor={item => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <View style={styles.resultItem}>
            <RecipeCardSmall
              title={item.title}
              image={item.image}
              imageRating={item.imageRating}
              onPress={() =>
                navigation.navigate(ROUTES.DETAILS, { recipeId: item.id })
              }
            />
          </View>
        )}
        ListHeaderComponent={headerContent}
        ListEmptyComponent={emptyContent}
        columnWrapperStyle={styles.resultsRow}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />
    </SafeAreaView>
  );
};

const createStyles = (theme: ReturnType<typeof useThemeContext>['theme']) =>
  StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  listContent: {
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 28,
    flexGrow: 1,
  },
  headerBlock: {
    marginBottom: 18,
  },
  modeCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 22,
    padding: 14,
    gap: 14,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  modeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  modeChip: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingVertical: 11,
    alignItems: 'center',
    backgroundColor: theme.colors.surfaceAccent,
  },
  modeChipActive: {
    backgroundColor: theme.colors.accent,
    borderColor: theme.colors.accent,
  },
  modeChipText: {
    color: theme.colors.textMuted,
    fontSize: 14,
    fontWeight: '600',
  },
  modeChipTextActive: {
    color: theme.colors.textInverse,
  },
  sectionCard: {
    backgroundColor: theme.colors.surfaceMuted,
    borderRadius: 18,
    padding: 14,
  },
  sectionTitle: {
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
  },
  sectionText: {
    color: theme.colors.textMuted,
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 14,
  },
  searchInput: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    paddingVertical: 13,
    paddingHorizontal: 18,
  },
  inlineLoader: {
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoriesRow: {
    gap: 12,
    paddingRight: 12,
  },
  categoryCard: {
    width: 118,
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    padding: 8,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  categoryCardActive: {
    borderColor: theme.colors.borderStrong,
    backgroundColor: theme.colors.primarySoft,
  },
  categoryImage: {
    width: '100%',
    height: 84,
    borderRadius: 12,
    marginBottom: 10,
  },
  categoryName: {
    color: theme.colors.text,
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 18,
  },
  categoryNameActive: {
    color: theme.colors.primaryMuted,
  },
  areasWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  areaChip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  areaChipActive: {
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.borderStrong,
  },
  areaChipText: {
    color: theme.colors.textMuted,
    fontSize: 14,
    fontWeight: '600',
  },
  areaChipTextActive: {
    color: theme.colors.primaryMuted,
  },
  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 18,
    paddingHorizontal: 4,
  },
  resultsTitle: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  resultsCount: {
    color: theme.colors.textSoft,
    fontSize: 18,
    fontWeight: '600',
  },
  resultsRow: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  resultItem: {
    width: '48.5%',
    alignItems: 'center',
  },
  stateCard: {
    flex: 1,
    minHeight: 240,
    backgroundColor: theme.colors.surface,
    borderRadius: 22,
    paddingHorizontal: 20,
    paddingVertical: 28,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  stateText: {
    color: theme.colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
});

export default SearchScreen;

import React, { useMemo } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import Icon from '@react-native-vector-icons/ionicons';
import { useThemeContext } from '../../theme/ThemeContext';
import { RecipeCardSmallProps } from './RecipeCardSmall.types';
import { createStyles } from './RecipeCardSmall.styles';

export const RecipeCardSmall = ({
  title,
  image,
  imageRating,
  onPress,
}: RecipeCardSmallProps) => {
  const { theme } = useThemeContext();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
      <Pressable style={styles.imageWrapper} onPress={onPress}>
        <Image source={image} style={styles.image} resizeMode="cover" />

        <View style={styles.topBadge}>
          <Icon
            name="star-outline"
            size={13}
            color={theme.colors.textInverse}
          />
          <Text style={styles.topBadgeText}>{imageRating }</Text>
        </View>

        <View style={styles.bottomMeta}>
          <Text style={styles.bottomMetaText} numberOfLines={2}>{title}</Text>
        </View>
      </Pressable>
  );
};

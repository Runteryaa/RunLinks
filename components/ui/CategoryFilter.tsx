import React from 'react';
import { ScrollView, Text, Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { lightTheme } from '../../constants/theme';

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {categories.map((category) => {
          const isSelected = category === selectedCategory;
          return (
            <Pressable
              key={category}
              style={({ pressed }) => [
                styles.chip,
                {
                  backgroundColor: isSelected ? theme.colors.primary : theme.colors.surface,
                  borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                },
                pressed && styles.chipPressed,
              ]}
              onPress={() => onSelectCategory(category)}
            >
              <Text
                style={[
                  styles.chipText,
                  {
                    color: isSelected ? theme.colors.surface : theme.colors.text,
                    fontWeight: isSelected ? lightTheme.fontWeight.semibold : lightTheme.fontWeight.medium,
                  },
                ]}
              >
                {category}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    minHeight: 44,
    paddingVertical: lightTheme.spacing.sm,
  },
  scrollContent: {
    paddingHorizontal: lightTheme.spacing.md,
    gap: lightTheme.spacing.sm,
    alignItems: 'center',
  },
  chip: {
    height: 36,
    paddingHorizontal: lightTheme.spacing.md,
    borderRadius: lightTheme.borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  chipPressed: {
    opacity: 0.7,
  },
  chipText: {
    fontSize: lightTheme.fontSize.sm,
  },
});

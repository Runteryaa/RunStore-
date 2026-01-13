import React, { memo, useCallback } from "react";
import { ScrollView, TouchableOpacity, Text } from "react-native";
import { Category } from "../types";
import { categories } from "../data/mockApps";

interface CategoryFilterProps {
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
}

function CategoryFilterComponent({
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  const handleCategoryPress = useCallback(
    (category: Category) => {
      onSelectCategory(category);
    },
    [onSelectCategory]
  );

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="px-4 py-3"
    >
      {categories.map((category) => {
        const isSelected = category === selectedCategory;
        return (
          <TouchableOpacity
            key={category}
            onPress={() => handleCategoryPress(category)}
            activeOpacity={0.7}
            className={`mr-2 rounded-full px-4 py-2 ${
              isSelected ? "bg-green-600" : "bg-gray-100"
            }`}
          >
            <Text
              className={`text-sm font-medium ${
                isSelected ? "text-white" : "text-gray-700"
              }`}
            >
              {category}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

export const CategoryFilter = memo(CategoryFilterComponent);

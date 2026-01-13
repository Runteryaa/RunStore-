import React, { useCallback } from "react";
import { View, TouchableOpacity } from "react-native";
import { Star } from "lucide-react-native";

interface StarRatingInputProps {
  rating: number;
  onRatingChange: (rating: number) => void;
  size?: number;
  disabled?: boolean;
}

export function StarRatingInput({
  rating,
  onRatingChange,
  size = 32,
  disabled = false,
}: StarRatingInputProps) {
  const handleStarPress = useCallback(
    (starIndex: number) => {
      if (!disabled) {
        onRatingChange(starIndex);
      }
    },
    [disabled, onRatingChange]
  );

  return (
    <View className="flex-row items-center justify-center gap-2">
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const isFilled = starIndex <= rating;
        return (
          <TouchableOpacity
            key={starIndex}
            onPress={() => handleStarPress(starIndex)}
            disabled={disabled}
            activeOpacity={0.7}
            hitSlop={{ top: 8, bottom: 8, left: 4, right: 4 }}
          >
            <Star
              size={size}
              color={isFilled ? "#facc15" : "#d1d5db"}
              fill={isFilled ? "#facc15" : "transparent"}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

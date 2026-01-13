import React, { memo, useCallback } from "react";
import { View, FlatList, Dimensions, ListRenderItem } from "react-native";
import { Image } from "expo-image";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const SCREENSHOT_WIDTH = SCREEN_WIDTH * 0.55;
const SCREENSHOT_HEIGHT = SCREENSHOT_WIDTH * 1.78; // ~16:9 portrait aspect ratio

interface ScreenshotCarouselProps {
  screenshots: string[];
}

interface ScreenshotItemProps {
  uri: string;
  index: number;
  isLast: boolean;
}

const ScreenshotItem = memo(function ScreenshotItem({
  uri,
  index,
  isLast,
}: ScreenshotItemProps) {
  return (
    <View
      className={`overflow-hidden rounded-xl ${isLast ? "mr-4" : "mr-3"}`}
      style={{ width: SCREENSHOT_WIDTH, height: SCREENSHOT_HEIGHT }}
    >
      <Image
        source={{ uri }}
        style={{ width: SCREENSHOT_WIDTH, height: SCREENSHOT_HEIGHT }}
        className="rounded-xl bg-gray-200"
        contentFit="cover"
        transition={300}
        placeholder={{ blurhash: "L6PZfSi_.AyE_3t7t7R**0o#DgR4" }}
      />
    </View>
  );
});

function ScreenshotCarouselComponent({ screenshots }: ScreenshotCarouselProps) {
  const renderItem: ListRenderItem<string> = useCallback(
    ({ item, index }) => (
      <ScreenshotItem
        uri={item}
        index={index}
        isLast={index === screenshots.length - 1}
      />
    ),
    [screenshots.length]
  );

  const keyExtractor = useCallback(
    (item: string, index: number) => `screenshot-${index}-${item}`,
    []
  );

  if (!screenshots || screenshots.length === 0) {
    return null;
  }

  return (
    <FlatList
      data={screenshots}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16 }}
      snapToInterval={SCREENSHOT_WIDTH + 12}
      decelerationRate="fast"
      removeClippedSubviews
    />
  );
}

export const ScreenshotCarousel = memo(ScreenshotCarouselComponent);

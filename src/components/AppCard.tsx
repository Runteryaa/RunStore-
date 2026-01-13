import React, { memo } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Star } from "lucide-react-native";
import { useRouter } from "expo-router";
import { App } from "../types";

interface AppCardProps {
  app: App;
  variant?: "horizontal" | "vertical";
}

function formatDownloads(downloads: number): string {
  if (downloads >= 1000000) {
    return `${(downloads / 1000000).toFixed(1)}M`;
  }
  if (downloads >= 1000) {
    return `${(downloads / 1000).toFixed(0)}K`;
  }
  return downloads.toString();
}

function AppCardComponent({ app, variant = "vertical" }: AppCardProps) {
  const router = useRouter();

  const handlePress = () => {
    router.push(`/app/${app.id}`);
  };

  if (variant === "horizontal") {
    return (
      <TouchableOpacity
        onPress={handlePress}
        activeOpacity={0.7}
        className="mr-4 w-32"
      >
        <Image
          source={{ uri: app.iconUrl }}
          className="h-32 w-32 rounded-2xl bg-gray-200"
          contentFit="cover"
          transition={200}
        />
        <Text
          className="mt-2 text-sm font-medium text-gray-900"
          numberOfLines={1}
        >
          {app.title}
        </Text>
        <Text className="text-xs text-gray-500" numberOfLines={1}>
          {app.category}
        </Text>
        <View className="mt-1 flex-row items-center">
          <Star size={12} color="#facc15" fill="#facc15" />
          <Text className="ml-1 text-xs text-gray-600">
            {app.rating.toFixed(1)}
          </Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.7}
      className="mb-3 flex-row items-center rounded-xl bg-white p-3"
    >
      <Image
        source={{ uri: app.iconUrl }}
        className="h-16 w-16 rounded-xl bg-gray-200"
        contentFit="cover"
        transition={200}
      />
      <View className="ml-3 flex-1">
        <Text className="text-base font-semibold text-gray-900" numberOfLines={1}>
          {app.title}
        </Text>
        <Text className="text-sm text-gray-500" numberOfLines={1}>
          {app.category} - {app.developer}
        </Text>
        <View className="mt-1 flex-row items-center">
          <Star size={14} color="#facc15" fill="#facc15" />
          <Text className="ml-1 text-sm text-gray-600">
            {app.rating.toFixed(1)}
          </Text>
          <Text className="mx-2 text-gray-300">|</Text>
          <Text className="text-sm text-gray-500">
            {formatDownloads(app.downloads)} downloads
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export const AppCard = memo(AppCardComponent);

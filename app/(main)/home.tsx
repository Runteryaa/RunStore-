import React, { useState, useMemo, useCallback, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Search } from "lucide-react-native";
import { AppCard } from "../../src/components/AppCard";
import { CategoryFilter } from "../../src/components/CategoryFilter";
import { getAllApps } from "../../src/services/appService";
import { Category, App } from "../../src/types";

export default function HomeScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [apps, setApps] = useState<App[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchApps = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const fetchedApps = await getAllApps();
        setApps(fetchedApps);
      } catch (err) {
        console.error("Error fetching apps:", err);
        setError("Failed to load apps. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchApps();
  }, []);

  const featuredApps = useMemo(() => {
    return apps.filter((app) => app.rating >= 4.5).slice(0, 5);
  }, [apps]);

  const categoryApps = useMemo(() => {
    if (selectedCategory === "All") return apps;
    return apps.filter((app) => app.category === selectedCategory);
  }, [apps, selectedCategory]);

  const handleCategoryChange = useCallback((category: Category) => {
    setSelectedCategory(category);
  }, []);

  const renderFeaturedItem = useCallback(
    ({ item }: { item: App }) => <AppCard app={item} variant="horizontal" />,
    []
  );

  const renderAppItem = useCallback(
    ({ item }: { item: App }) => <AppCard app={item} variant="vertical" />,
    []
  );

  const keyExtractor = useCallback((item: App) => item.id, []);

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#16a34a" />
          <Text className="mt-4 text-sm text-gray-500">Loading apps...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
        <View className="flex-1 items-center justify-center px-8">
          <Text className="text-center text-lg font-medium text-gray-900">
            Something went wrong
          </Text>
          <Text className="mt-2 text-center text-sm text-gray-500">
            {error}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (apps.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
        <View className="flex-1">
          {/* Header */}
          <View className="bg-white px-4 py-4">
            <Text className="text-2xl font-bold text-gray-900">RunStore</Text>
            <Text className="mt-1 text-sm text-gray-500">
              Discover amazing apps
            </Text>
          </View>
          <View className="flex-1 items-center justify-center px-8">
            <Text className="text-center text-lg font-medium text-gray-900">
              No apps available
            </Text>
            <Text className="mt-2 text-center text-sm text-gray-500">
              Go to Profile and tap "Seed Database" to add sample apps.
            </Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      <View className="flex-1">
        {/* Header */}
        <View className="bg-white px-4 py-4">
          <Text className="text-2xl font-bold text-gray-900">RunStore</Text>
          <Text className="mt-1 text-sm text-gray-500">
            Discover amazing apps
          </Text>
        </View>

        {/* Search Bar Trigger */}
        <TouchableOpacity
          className="mx-4 mb-4 flex-row items-center rounded-xl bg-gray-100 px-4 py-3"
          onPress={() => router.push("/(main)/search")}
        >
          <Search size={20} color="#9ca3af" />
          <Text className="ml-3 text-sm text-gray-500">
            Search for apps and games
          </Text>
        </TouchableOpacity>

        {/* Category Filter */}
        <View className="bg-white">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategoryChange}
          />
        </View>

        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
          contentContainerClassName="pb-4"
        >
          {/* Featured Section */}
          {featuredApps.length > 0 && (
            <View className="mt-4">
              <Text className="mb-3 px-4 text-lg font-semibold text-gray-900">
                Featured
              </Text>
              <FlatList
                data={featuredApps}
                renderItem={renderFeaturedItem}
                keyExtractor={keyExtractor}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerClassName="px-4"
                scrollEnabled={true}
              />
            </View>
          )}

          {/* All Apps Section */}
          <View className="mt-6 px-4">
            <Text className="mb-3 text-lg font-semibold text-gray-900">
              {selectedCategory === "All" ? "All Apps" : selectedCategory}
            </Text>
            {categoryApps.length > 0 ? (
              categoryApps.map((app) => (
                <AppCard key={app.id} app={app} variant="vertical" />
              ))
            ) : (
              <View className="items-center py-8">
                <Text className="text-sm text-gray-500">
                  No apps in this category
                </Text>
              </View>
            )}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

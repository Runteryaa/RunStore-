import React, { useState, useMemo, useCallback, useEffect } from "react";
import { View, Text, FlatList, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Search as SearchIcon } from "lucide-react-native";
import { Input } from "../../src/components/Input";
import { AppCard } from "../../src/components/AppCard";
import { getAllApps } from "../../src/services/appService";
import { App } from "../../src/types";

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const [apps, setApps] = useState<App[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchApps = async () => {
      try {
        setIsLoading(true);
        const fetchedApps = await getAllApps();
        setApps(fetchedApps);
      } catch (error) {
        console.error("Error fetching apps:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchApps();
  }, []);

  const searchResults = useMemo(() => {
    const lowerQuery = query.toLowerCase().trim();
    if (!lowerQuery) {
      return [];
    }
    return apps.filter(
      (app) =>
        app.title.toLowerCase().includes(lowerQuery) ||
        app.developer.toLowerCase().includes(lowerQuery) ||
        app.category.toLowerCase().includes(lowerQuery)
    );
  }, [query, apps]);

  const handleQueryChange = useCallback((text: string) => {
    setQuery(text);
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: App }) => <AppCard app={item} variant="vertical" />,
    []
  );

  const keyExtractor = useCallback((item: App) => item.id, []);

  const renderEmptyComponent = useCallback(() => {
    if (isLoading) {
      return (
        <View className="flex-1 items-center justify-center px-8 pt-20">
          <ActivityIndicator size="large" color="#16a34a" />
          <Text className="mt-4 text-center text-sm text-gray-500">
            Loading apps...
          </Text>
        </View>
      );
    }

    if (!query.trim()) {
      return (
        <View className="flex-1 items-center justify-center px-8 pt-20">
          <SearchIcon size={64} color="#d1d5db" />
          <Text className="mt-4 text-center text-lg font-medium text-gray-400">
            Search for apps
          </Text>
          <Text className="mt-2 text-center text-sm text-gray-400">
            Find apps by name, developer, or category
          </Text>
        </View>
      );
    }
    return (
      <View className="flex-1 items-center justify-center px-8 pt-20">
        <Text className="text-center text-lg font-medium text-gray-500">
          No results found
        </Text>
        <Text className="mt-2 text-center text-sm text-gray-400">
          Try searching with different keywords
        </Text>
      </View>
    );
  }, [query, isLoading]);

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      <View className="flex-1">
        {/* Header */}
        <View className="bg-white px-4 py-4">
          <Text className="text-2xl font-bold text-gray-900">Search</Text>
        </View>

        {/* Search Input */}
        <View className="bg-white px-4 pb-4">
          <Input
            placeholder="Search apps..."
            value={query}
            onChangeText={handleQueryChange}
            leftIcon={<SearchIcon size={20} color="#9ca3af" />}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
          />
        </View>

        {/* Results */}
        <FlatList
          data={searchResults}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          contentContainerClassName="px-4 pt-4 pb-4"
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={renderEmptyComponent}
          keyboardShouldPersistTaps="handled"
        />
      </View>
    </SafeAreaView>
  );
}

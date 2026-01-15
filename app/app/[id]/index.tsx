import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Share,
  Linking,
  FlatList,
  Alert,
} from "react-native";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter, Stack, useFocusEffect } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLeft,
  Share2,
  Download,
  Star,
  Clock,
  HardDrive,
  Calendar,
} from "lucide-react-native";
import { format } from "date-fns";
import { getAppById } from "@/src/services/appService";
import { getReviews } from "@/src/services/reviewService";
import { App, Review } from "@/src/types";
import { Button } from "@/src/components";
import { useAuthStore } from "@/src/store/authStore";

export default function AppDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [app, setApp] = useState<App | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    if (!id) return;
    try {
      setIsLoading(true);
      setError(null);
      const [fetchedApp, fetchedReviews] = await Promise.all([
        getAppById(id),
        getReviews(id),
      ]);

      if (!fetchedApp) {
        setError("App not found");
      } else {
        setApp(fetchedApp);
        setReviews(fetchedReviews);
      }
    } catch (err) {
      console.error("Error fetching app details:", err);
      setError("Failed to load app details");
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [fetchData])
  );

  const handleShare = async () => {
    if (!app) return;
    try {
      await Share.share({
        message: `Check out ${app.title} on RunStore!`,
        url: app.apkUrl, // iOS only
        title: app.title,
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleDownload = async () => {
    if (!app?.apkUrl) return;
    try {
      const supported = await Linking.canOpenURL(app.apkUrl);
      if (supported) {
        await Linking.openURL(app.apkUrl);
      } else {
        Alert.alert("Error", "Cannot open download link");
      }
    } catch (error) {
      Alert.alert("Error", "Failed to start download");
    }
  };

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#16a34a" />
      </View>
    );
  }

  if (error || !app) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-lg font-medium text-gray-900">{error || "App not found"}</Text>
          <Button
            title="Go Back"
            onPress={() => router.back()}
            variant="secondary"
            className="mt-4"
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View className="flex-1 bg-white">
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView edges={["top"]} className="flex-1">
        {/* Header */}
        <View className="flex-row items-center justify-between px-4 py-2">
          <TouchableOpacity
            onPress={() => router.back()}
            className="rounded-full bg-gray-100 p-2"
          >
            <ArrowLeft size={24} color="#374151" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleShare}
            className="rounded-full bg-gray-100 p-2"
          >
            <Share2 size={24} color="#374151" />
          </TouchableOpacity>
        </View>

        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {/* App Info Header */}
          <View className="px-6 pb-6 pt-4">
            <View className="flex-row items-start">
              <Image
                source={{ uri: app.iconUrl }}
                className="h-24 w-24 rounded-2xl bg-gray-200"
                contentFit="cover"
              />
              <View className="ml-4 flex-1">
                <Text className="text-2xl font-bold text-gray-900 leading-tight">
                  {app.title}
                </Text>
                <Text className="mt-1 text-base font-medium text-green-600">
                  {app.developer}
                </Text>
                <Text className="text-sm text-gray-500">{app.category}</Text>
              </View>
            </View>

            {/* Stats */}
            <View className="mt-6 flex-row justify-between rounded-xl bg-gray-50 px-4 py-4">
              <View className="items-center">
                <View className="flex-row items-center">
                  <Text className="text-lg font-bold text-gray-900">
                    {app.rating.toFixed(1)}
                  </Text>
                  <Star size={14} color="#facc15" fill="#facc15" className="ml-1" />
                </View>
                <Text className="text-xs text-gray-500">Rating</Text>
              </View>
              <View className="h-full w-[1px] bg-gray-200" />
              <View className="items-center">
                <Text className="text-lg font-bold text-gray-900">{app.size}</Text>
                <Text className="text-xs text-gray-500">Size</Text>
              </View>
              <View className="h-full w-[1px] bg-gray-200" />
              <View className="items-center">
                <Text className="text-lg font-bold text-gray-900">
                  {formatDownloads(app.downloads)}
                </Text>
                <Text className="text-xs text-gray-500">Downloads</Text>
              </View>
            </View>

            {/* Download Button */}
            <View className="mt-6">
              <Button
                title="Download APK"
                onPress={handleDownload}
                leftIcon={<Download size={20} color="white" />}
                variant="primary"
              />
            </View>
          </View>

          {/* Screenshots */}
          <View className="mt-2">
            <Text className="mb-3 px-6 text-lg font-bold text-gray-900">
              Screenshots
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerClassName="px-6 gap-4"
            >
              {app.screenshots.map((url, index) => (
                <Image
                  key={index}
                  source={{ uri: url }}
                  className="h-64 w-36 rounded-xl bg-gray-200 border border-gray-100"
                  contentFit="cover"
                />
              ))}
            </ScrollView>
          </View>

          {/* About */}
          <View className="mt-8 px-6">
            <Text className="mb-2 text-lg font-bold text-gray-900">
              About this app
            </Text>
            <Text className="text-base leading-6 text-gray-600">
              {app.description}
            </Text>

            <View className="mt-4 flex-row flex-wrap gap-4">
              <View className="flex-row items-center rounded-lg bg-gray-100 px-3 py-1.5">
                <Text className="text-xs font-medium text-gray-600">
                  Version {app.version}
                </Text>
              </View>
              <View className="flex-row items-center rounded-lg bg-gray-100 px-3 py-1.5">
                <Text className="text-xs font-medium text-gray-600">
                  Updated {new Date(app.releaseDate).toLocaleDateString()}
                </Text>
              </View>
            </View>
          </View>

          {/* Reviews */}
          <View className="mt-8 pb-8 px-6">
            <View className="mb-4 flex-row items-center justify-between">
              <Text className="text-lg font-bold text-gray-900">
                Reviews ({reviews.length})
              </Text>
              <TouchableOpacity onPress={() => router.push({ pathname: "/app/[id]/write-review", params: { id: app.id } })}>
                <Text className="font-semibold text-green-600">Write a Review</Text>
              </TouchableOpacity>
            </View>

            {reviews.length > 0 ? (
              reviews.map((review) => (
                <View key={review.id} className="mb-4 rounded-xl bg-gray-50 p-4">
                  <View className="mb-2 flex-row items-center justify-between">
                    <Text className="font-semibold text-gray-900">
                      {review.userName}
                    </Text>
                    <Text className="text-xs text-gray-500">
                       {new Date(review.createdAt).toLocaleDateString()}
                    </Text>
                  </View>
                  <View className="mb-2 flex-row">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={14}
                        color={star <= review.rating ? "#facc15" : "#e5e7eb"}
                        fill={star <= review.rating ? "#facc15" : "none"}
                        className="mr-0.5"
                      />
                    ))}
                  </View>
                  <Text className="text-gray-600">{review.content}</Text>
                </View>
              ))
            ) : (
              <View className="items-center rounded-xl bg-gray-50 p-6">
                <Text className="text-gray-500">No reviews yet</Text>
                <Text className="text-xs text-gray-400">
                  Be the first to review this app!
                </Text>
              </View>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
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

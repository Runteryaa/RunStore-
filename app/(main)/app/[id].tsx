import React, { useMemo, useState, useCallback, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Pressable,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams, useRouter, Stack } from "expo-router";
import { Image } from "expo-image";
import * as Linking from "expo-linking";
import {
  Star,
  Download,
  HardDrive,
  Shield,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  User,
} from "lucide-react-native";

import { getAppById } from "../../../src/services/appService";
import { ScreenshotCarousel } from "../../../src/components/ScreenshotCarousel";
import { WriteReviewModal } from "../../../src/components/WriteReviewModal";
import { App, Review } from "../../../src/types";
import { getReviews } from "../../../src/services/reviewService";
import { useAuthStore } from "../../../src/store/authStore";

function formatDownloads(downloads: number): string {
  if (downloads >= 1000000) {
    return `${(downloads / 1000000).toFixed(1)}M+`;
  }
  if (downloads >= 1000) {
    return `${(downloads / 1000).toFixed(0)}K+`;
  }
  return downloads.toString();
}

function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function RatingStars({ rating, size = 14 }: { rating: number; size?: number }) {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;

  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      stars.push(
        <Star key={i} size={size} color="#facc15" fill="#facc15" />
      );
    } else if (i === fullStars && hasHalfStar) {
      stars.push(
        <Star key={i} size={size} color="#facc15" fill="#facc15" />
      );
    } else {
      stars.push(<Star key={i} size={size} color="#d1d5db" />);
    }
  }

  return <View className="flex-row">{stars}</View>;
}

function StatItem({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <View className="flex-1 items-center">
      <View className="flex-row items-center">
        {icon}
        <Text className="ml-1 text-base font-semibold text-gray-900">
          {value}
        </Text>
      </View>
      <Text className="mt-1 text-xs text-gray-500">{label}</Text>
    </View>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <View className="mb-4 rounded-xl bg-gray-50 p-4">
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center">
          <View className="h-10 w-10 items-center justify-center rounded-full bg-gray-200">
            <User size={20} color="#6b7280" />
          </View>
          <View className="ml-3">
            <Text className="text-sm font-semibold text-gray-900">
              {review.userName}
            </Text>
            <Text className="text-xs text-gray-500">
              {formatDate(review.createdAt)}
            </Text>
          </View>
        </View>
        <RatingStars rating={review.rating} size={12} />
      </View>
      <Text className="mt-3 text-sm leading-5 text-gray-700">
        {review.content}
      </Text>
    </View>
  );
}

export default function AppDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isReviewModalVisible, setIsReviewModalVisible] = useState(false);
  const [isLoadingReviews, setIsLoadingReviews] = useState(true);
  const [app, setApp] = useState<App | null>(null);
  const [isLoadingApp, setIsLoadingApp] = useState(true);

  const { user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    const fetchApp = async () => {
      if (!id) return;
      try {
        setIsLoadingApp(true);
        const fetchedApp = await getAppById(id);
        setApp(fetchedApp);
      } catch (error) {
        console.error("Error fetching app:", error);
      } finally {
        setIsLoadingApp(false);
      }
    };

    fetchApp();
  }, [id]);

  const fetchReviews = useCallback(async () => {
    if (!id) return;
    setIsLoadingReviews(true);
    try {
      const fetchedReviews = await getReviews(id);
      setReviews(fetchedReviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    } finally {
      setIsLoadingReviews(false);
    }
  }, [id]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const handleInstall = useCallback(() => {
    if (app?.apkUrl) {
      Linking.openURL(app.apkUrl);
    }
  }, [app?.apkUrl]);

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const toggleDescription = useCallback(() => {
    setIsDescriptionExpanded((prev) => !prev);
  }, []);

  const handleWriteReviewPress = useCallback(() => {
    if (!isAuthenticated) {
      Alert.alert(
        "Login Required",
        "Please log in to write a review.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Login", onPress: () => router.push("/(auth)/login") },
        ]
      );
      return;
    }
    setIsReviewModalVisible(true);
  }, [isAuthenticated, router]);

  const handleCloseReviewModal = useCallback(() => {
    setIsReviewModalVisible(false);
  }, []);

  const handleReviewSubmitted = useCallback(() => {
    fetchReviews();
  }, [fetchReviews]);

  const shouldTruncateDescription = useMemo(() => {
    return app?.description && app.description.length > 120;
  }, [app?.description]);

  const displayedDescription = useMemo(() => {
    if (!app?.description) return "";
    if (isDescriptionExpanded || !shouldTruncateDescription) {
      return app.description;
    }
    return app.description.slice(0, 120) + "...";
  }, [app?.description, isDescriptionExpanded, shouldTruncateDescription]);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return app?.rating.toFixed(1) || "0.0";
    const total = reviews.reduce((sum, r) => sum + r.rating, 0);
    return (total / reviews.length).toFixed(1);
  }, [reviews, app?.rating]);

  const reviewCount = reviews.length;

  // Loading state
  if (isLoadingApp) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Stack.Screen
          options={{
            headerShown: true,
            title: "",
            headerShadowVisible: false,
            headerStyle: { backgroundColor: "#ffffff" },
            headerLeft: () => (
              <TouchableOpacity onPress={handleBack} className="p-2">
                <ArrowLeft size={24} color="#111827" />
              </TouchableOpacity>
            ),
          }}
        />
        <ActivityIndicator size="large" color="#16a34a" />
        <Text className="mt-4 text-sm text-gray-500">Loading app details...</Text>
      </View>
    );
  }

  if (!app) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Stack.Screen
          options={{
            headerShown: true,
            title: "App Not Found",
            headerLeft: () => (
              <TouchableOpacity onPress={handleBack} className="p-2">
                <ArrowLeft size={24} color="#111827" />
              </TouchableOpacity>
            ),
          }}
        />
        <Text className="text-lg font-semibold text-gray-900">
          App Not Found
        </Text>
        <Text className="mt-2 text-sm text-gray-500">
          The app you are looking for does not exist.
        </Text>
        <TouchableOpacity
          onPress={handleBack}
          className="mt-6 rounded-xl bg-green-600 px-6 py-3"
        >
          <Text className="font-semibold text-white">Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      <Stack.Screen
        options={{
          headerShown: true,
          title: "",
          headerShadowVisible: false,
          headerStyle: { backgroundColor: "#ffffff" },
          headerLeft: () => (
            <TouchableOpacity onPress={handleBack} className="p-2">
              <ArrowLeft size={24} color="#111827" />
            </TouchableOpacity>
          ),
        }}
      />

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Hero Section */}
        <View className="px-4 pb-4">
          <View className="flex-row">
            <Image
              source={{ uri: app.iconUrl }}
              className="h-24 w-24 rounded-2xl bg-gray-200"
              contentFit="cover"
              transition={200}
            />
            <View className="ml-4 flex-1 justify-center">
              <Text className="text-xl font-bold text-gray-900">
                {app.title}
              </Text>
              <Text className="mt-1 text-sm text-green-600">
                {app.developer}
              </Text>
              <Text className="mt-1 text-xs text-gray-500">{app.category}</Text>
            </View>
          </View>

          {/* Stats Row */}
          <View className="mt-6 flex-row items-center justify-around rounded-xl bg-gray-50 py-4">
            <StatItem
              icon={<Star size={16} color="#facc15" fill="#facc15" />}
              value={app.rating.toFixed(1)}
              label="Rating"
            />
            <View className="h-8 w-px bg-gray-200" />
            <StatItem
              icon={<Download size={16} color="#6b7280" />}
              value={formatDownloads(app.downloads)}
              label="Downloads"
            />
            <View className="h-8 w-px bg-gray-200" />
            <StatItem
              icon={<HardDrive size={16} color="#6b7280" />}
              value={app.size}
              label="Size"
            />
            <View className="h-8 w-px bg-gray-200" />
            <StatItem
              icon={<Shield size={16} color="#6b7280" />}
              value="3+"
              label="Age"
            />
          </View>
        </View>

        {/* Action Bar */}
        <View className="px-4 py-2">
          <TouchableOpacity
            onPress={handleInstall}
            activeOpacity={0.8}
            className="w-full items-center justify-center rounded-xl bg-green-600 py-4"
          >
            <Text className="text-base font-semibold text-white">
              Download APK
            </Text>
          </TouchableOpacity>
        </View>

        {/* Screenshots Section */}
        <View className="mt-6">
          <Text className="mb-3 px-4 text-lg font-semibold text-gray-900">
            Screenshots
          </Text>
          <ScreenshotCarousel screenshots={app.screenshots} />
        </View>

        {/* Description Section */}
        <View className="mt-6 px-4">
          <Text className="mb-2 text-lg font-semibold text-gray-900">
            About this app
          </Text>
          <Text className="text-sm leading-6 text-gray-700">
            {displayedDescription}
          </Text>
          {shouldTruncateDescription && (
            <Pressable
              onPress={toggleDescription}
              className="mt-2 flex-row items-center"
            >
              <Text className="text-sm font-medium text-green-600">
                {isDescriptionExpanded ? "Read less" : "Read more"}
              </Text>
              {isDescriptionExpanded ? (
                <ChevronUp size={16} color="#16a34a" />
              ) : (
                <ChevronDown size={16} color="#16a34a" />
              )}
            </Pressable>
          )}
        </View>

        {/* App Info */}
        <View className="mt-6 px-4">
          <Text className="mb-3 text-lg font-semibold text-gray-900">
            App info
          </Text>
          <View className="rounded-xl bg-gray-50 p-4">
            <View className="flex-row justify-between border-b border-gray-200 pb-3">
              <Text className="text-sm text-gray-500">Version</Text>
              <Text className="text-sm font-medium text-gray-900">
                {app.version}
              </Text>
            </View>
            <View className="flex-row justify-between border-b border-gray-200 py-3">
              <Text className="text-sm text-gray-500">Size</Text>
              <Text className="text-sm font-medium text-gray-900">
                {app.size}
              </Text>
            </View>
            <View className="flex-row justify-between border-b border-gray-200 py-3">
              <Text className="text-sm text-gray-500">Updated</Text>
              <Text className="text-sm font-medium text-gray-900">
                {app.updateDate ? formatDate(app.updateDate) : "N/A"}
              </Text>
            </View>
            <View className="flex-row justify-between border-b border-gray-200 py-3">
              <Text className="text-sm text-gray-500">Developer</Text>
              <Text className="text-sm font-medium text-gray-900">
                {app.developer}
              </Text>
            </View>
            <View className="flex-row justify-between pt-3">
              <Text className="text-sm text-gray-500">Category</Text>
              <Text className="text-sm font-medium text-gray-900">
                {app.category}
              </Text>
            </View>
          </View>
        </View>

        {/* Ratings & Reviews Section */}
        <View className="mt-6 px-4">
          <Text className="mb-4 text-lg font-semibold text-gray-900">
            Ratings & Reviews
          </Text>

          {/* Rating Summary */}
          <View className="mb-4 flex-row items-center rounded-xl bg-gray-50 p-4">
            <View className="items-center pr-6">
              <Text className="text-4xl font-bold text-gray-900">
                {averageRating}
              </Text>
              <RatingStars rating={parseFloat(averageRating)} size={14} />
              <Text className="mt-1 text-xs text-gray-500">
                {reviewCount} {reviewCount === 1 ? "review" : "reviews"}
              </Text>
            </View>
            <View className="flex-1 border-l border-gray-200 pl-6">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = reviews.filter(
                  (r) => Math.floor(r.rating) === star
                ).length;
                const percentage =
                  reviews.length > 0
                    ? (count / reviews.length) * 100
                    : 0;
                return (
                  <View key={star} className="mb-1 flex-row items-center">
                    <Text className="w-4 text-xs text-gray-500">{star}</Text>
                    <View className="mx-2 h-2 flex-1 overflow-hidden rounded-full bg-gray-200">
                      <View
                        className="h-full rounded-full bg-green-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </View>
                  </View>
                );
              })}
            </View>
          </View>

          {/* Reviews List */}
          <View>
            {isLoadingReviews ? (
              <View className="items-center py-8">
                <Text className="text-sm text-gray-500">Loading reviews...</Text>
              </View>
            ) : reviews.length === 0 ? (
              <View className="items-center rounded-xl bg-gray-50 py-8">
                <Text className="text-sm text-gray-500">
                  No reviews yet. Be the first to write one!
                </Text>
              </View>
            ) : (
              reviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))
            )}
          </View>

          {/* Write a Review Button */}
          <TouchableOpacity
            onPress={handleWriteReviewPress}
            activeOpacity={0.8}
            className="mt-2 w-full items-center justify-center rounded-xl border-2 border-green-600 bg-transparent py-4"
          >
            <Text className="text-base font-semibold text-green-600">
              Write a Review
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Write Review Modal */}
      <WriteReviewModal
        visible={isReviewModalVisible}
        onClose={handleCloseReviewModal}
        appId={id || ""}
        onReviewSubmitted={handleReviewSubmitted}
      />
    </View>
  );
}

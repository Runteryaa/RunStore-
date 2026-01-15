import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
} from "react-native";
import { Stack, useRouter, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Star, X } from "lucide-react-native";
import { useAuthStore } from "@/src/store/authStore";
import { addReview } from "@/src/services/reviewService";
import { Button } from "@/src/components";

export default function WriteReviewScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const user = useAuthStore((state) => state.user);

  const [rating, setRating] = useState(0);
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (rating === 0) {
      Alert.alert("Rating required", "Please select a rating from 1 to 5 stars.");
      return;
    }
    if (!content.trim()) {
      Alert.alert("Review required", "Please write a review.");
      return;
    }
    if (!user) {
        Alert.alert("Login required", "You must be logged in to post a review.");
        return;
    }
    if (!id) {
        Alert.alert("Error", "App ID missing.");
        return;
    }

    try {
      setIsSubmitting(true);
      await addReview(id, {
        userId: user.id,
        userName: user.displayName || user.email || "User",
        rating,
        content: content.trim(),
      });

      Alert.alert("Success", "Your review has been posted!", [
        { text: "OK", onPress: () => router.back() }
      ]);
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to post review. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View className="flex-1 bg-white">
      <Stack.Screen options={{ presentation: 'modal', headerShown: false }} />
      <SafeAreaView className="flex-1">
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1"
        >
          <View className="flex-row items-center justify-between border-b border-gray-100 px-4 py-3">
            <Text className="text-lg font-bold text-gray-900">Write a Review</Text>
            <TouchableOpacity onPress={() => router.back()}>
              <X size={24} color="#374151" />
            </TouchableOpacity>
          </View>

          <ScrollView className="flex-1 px-6 py-6" contentContainerStyle={{ paddingBottom: 40 }}>
            <View className="mb-8 items-center">
              <Text className="mb-4 text-base font-medium text-gray-600">
                How would you rate this app?
              </Text>
              <View className="flex-row gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <TouchableOpacity
                    key={star}
                    onPress={() => setRating(star)}
                    activeOpacity={0.7}
                  >
                    <Star
                      size={40}
                      color={star <= rating ? "#facc15" : "#e5e7eb"}
                      fill={star <= rating ? "#facc15" : "none"}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View className="mb-6">
              <Text className="mb-2 text-sm font-medium text-gray-700">
                Your Review
              </Text>
              <TextInput
                multiline
                numberOfLines={6}
                placeholder="Tell us what you think about this app..."
                className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-base text-gray-900"
                style={{ textAlignVertical: "top" }}
                value={content}
                onChangeText={setContent}
              />
            </View>

            <Button
              title="Submit Review"
              onPress={handleSubmit}
              loading={isSubmitting}
              variant="primary"
            />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

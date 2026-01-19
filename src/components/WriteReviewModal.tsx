import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { X } from "lucide-react-native";
import { StarRatingInput } from "./StarRatingInput";
import { addComment } from "../services/commentService";
import { useAuthStore } from "../store/authStore";

interface WriteReviewModalProps {
  visible: boolean;
  onClose: () => void;
  appId: string;
  onReviewSubmitted: () => void;
}

export function WriteReviewModal({
  visible,
  onClose,
  appId,
  onReviewSubmitted,
}: WriteReviewModalProps) {
  const [rating, setRating] = useState(0);
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { user } = useAuthStore();

  const resetForm = useCallback(() => {
    setRating(0);
    setContent("");
    setError(null);
  }, []);

  const handleClose = useCallback(() => {
    resetForm();
    onClose();
  }, [onClose, resetForm]);

  const handleSubmit = useCallback(async () => {
    if (!user) {
      setError("You must be logged in to write a review.");
      return;
    }

    if (rating === 0) {
      setError("Please select a rating.");
      return;
    }

    if (content.trim().length === 0) {
      setError("Please write a review.");
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      await addComment(appId, {
        appId,
        userId: user.id,
        userName: user.displayName || user.email.split("@")[0],
        rating,
        content: content.trim(),
      });

      resetForm();
      onReviewSubmitted();
      onClose();
    } catch (err) {
      console.error("Error submitting review:", err);
      setError("Failed to submit review. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }, [user, rating, content, appId, resetForm, onReviewSubmitted, onClose]);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <View className="flex-1 justify-end bg-black/50">
          <View className="rounded-t-3xl bg-white px-4 pb-8 pt-4">
            {/* Header */}
            <View className="mb-6 flex-row items-center justify-between">
              <Text className="text-xl font-bold text-gray-900">
                Write a Review
              </Text>
              <TouchableOpacity
                onPress={handleClose}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                disabled={isSubmitting}
              >
                <X size={24} color="#6b7280" />
              </TouchableOpacity>
            </View>

            {/* Rating Section */}
            <View className="mb-6">
              <Text className="mb-3 text-center text-base font-medium text-gray-700">
                Tap to rate
              </Text>
              <StarRatingInput
                rating={rating}
                onRatingChange={setRating}
                size={40}
                disabled={isSubmitting}
              />
            </View>

            {/* Review Input */}
            <View className="mb-4">
              <Text className="mb-2 text-sm font-medium text-gray-700">
                Your Review
              </Text>
              <TextInput
                className="h-32 rounded-xl border-2 border-gray-200 bg-gray-50 p-4 text-base text-gray-900"
                placeholder="Share your experience with this app..."
                placeholderTextColor="#9ca3af"
                multiline
                textAlignVertical="top"
                value={content}
                onChangeText={setContent}
                editable={!isSubmitting}
              />
            </View>

            {/* Error Message */}
            {error && (
              <Text className="mb-4 text-center text-sm text-red-500">
                {error}
              </Text>
            )}

            {/* Action Buttons */}
            <View className="flex-row gap-3">
              <TouchableOpacity
                onPress={handleClose}
                disabled={isSubmitting}
                className="flex-1 items-center justify-center rounded-xl border-2 border-gray-300 bg-transparent py-4"
                activeOpacity={0.8}
              >
                <Text className="text-base font-semibold text-gray-700">
                  Cancel
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleSubmit}
                disabled={isSubmitting}
                className={`flex-1 items-center justify-center rounded-xl py-4 ${
                  isSubmitting ? "bg-green-400" : "bg-green-600"
                }`}
                activeOpacity={0.8}
              >
                {isSubmitting ? (
                  <ActivityIndicator size="small" color="#ffffff" />
                ) : (
                  <Text className="text-base font-semibold text-white">
                    Submit
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

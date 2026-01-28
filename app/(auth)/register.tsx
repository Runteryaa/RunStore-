import { useState } from "react";
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, router } from "expo-router";
import {
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { Mail, Lock, User } from "lucide-react-native";
import { auth } from "@/src/config/firebase";
import { Button, Input } from "@/src/components";

interface FormErrors {
  displayName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export default function RegisterScreen() {
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!displayName.trim()) {
      newErrors.displayName = "Name is required";
    } else if (displayName.trim().length < 2) {
      newErrors.displayName = "Name must be at least 2 characters";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      await updateProfile(userCredential.user, {
        displayName: displayName.trim(),
      });

      router.replace("/(main)/home");
    } catch (error: unknown) {
      const firebaseError = error as { code?: string; message?: string };
      let errorMessage = "An error occurred during registration";

      switch (firebaseError.code) {
        case "auth/email-already-in-use":
          errorMessage = "An account with this email already exists";
          break;
        case "auth/invalid-email":
          errorMessage = "Invalid email address";
          break;
        case "auth/weak-password":
          errorMessage = "Password is too weak. Please use a stronger password";
          break;
        case "auth/operation-not-allowed":
          errorMessage = "Email/password accounts are not enabled";
          break;
        default:
          errorMessage = firebaseError.message || errorMessage;
      }

      Alert.alert("Registration Failed", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const clearError = (field: keyof FormErrors) => {
    if (errors[field]) {
      setErrors((e) => ({ ...e, [field]: undefined }));
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="flex-1 justify-center px-6 py-8">
            {/* Header */}
            <View className="mb-10">
              <Text className="text-3xl font-bold text-gray-900">
                Create account
              </Text>
              <Text className="mt-2 text-base text-gray-500">
                Sign up to get started with RunStore
              </Text>
            </View>

            {/* Form */}
            <View className="space-y-4">
              <Input
                label="Full Name"
                placeholder="Enter your name"
                value={displayName}
                onChangeText={(text) => {
                  setDisplayName(text);
                  clearError("displayName");
                }}
                error={errors.displayName}
                autoCapitalize="words"
                autoCorrect={false}
                leftIcon={<User size={20} color="#6b7280" />}
              />

              <View className="mt-4">
                <Input
                  label="Email"
                  placeholder="Enter your email"
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    clearError("email");
                  }}
                  error={errors.email}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  leftIcon={<Mail size={20} color="#6b7280" />}
                />
              </View>

              <View className="mt-4">
                <Input
                  label="Password"
                  placeholder="Create a password"
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    clearError("password");
                  }}
                  error={errors.password}
                  secureTextEntry
                  leftIcon={<Lock size={20} color="#6b7280" />}
                />
              </View>

              <View className="mt-4">
                <Input
                  label="Confirm Password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChangeText={(text) => {
                    setConfirmPassword(text);
                    clearError("confirmPassword");
                  }}
                  error={errors.confirmPassword}
                  secureTextEntry
                  leftIcon={<Lock size={20} color="#6b7280" />}
                />
              </View>

              {/* Register Button */}
              <View className="mt-6">
                <Button
                  title="Create Account"
                  onPress={handleRegister}
                  loading={loading}
                  variant="secondary"
                />
              </View>

              {/* Google Sign In Placeholder */}
              <View className="mt-6">
                <View className="relative mb-4">
                  <View className="absolute inset-0 flex items-center">
                    <View className="w-full border-t border-gray-200" />
                  </View>
                  <View className="relative flex justify-center text-center">
                    <Text className="bg-white px-2 text-sm text-gray-500">
                      Or continue with
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  className="flex-row items-center justify-center rounded-xl border border-gray-300 bg-white py-3"
                  onPress={() =>
                    Alert.alert(
                      "Google Sign-In",
                      "Google Authentication requires configuration in Firebase Console and Google Cloud Console."
                    )
                  }
                >
                  <Text className="ml-2 font-semibold text-gray-700">
                    Google
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Terms */}
            <Text className="mt-6 text-center text-xs text-gray-400">
              By signing up, you agree to our Terms of Service and Privacy
              Policy
            </Text>

            {/* Login Link */}
            <View className="mt-6 flex-row items-center justify-center">
              <Text className="text-gray-500">Already have an account? </Text>
              <Link href="/(auth)/login" asChild>
                <TouchableOpacity>
                  <Text className="font-semibold text-blue-600">Log in</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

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
import { signInWithEmailAndPassword } from "firebase/auth";
import { Mail, Lock } from "lucide-react-native";
import { auth } from "@/src/config/firebase";
import { Button, Input } from "@/src/components";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );

  const validateForm = (): boolean => {
    const newErrors: { email?: string; password?: string } = {};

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

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      router.replace("/(main)/home");
    } catch (error: unknown) {
      const firebaseError = error as { code?: string; message?: string };
      let errorMessage = "An error occurred during login";

      switch (firebaseError.code) {
        case "auth/user-not-found":
          errorMessage = "No account found with this email";
          break;
        case "auth/wrong-password":
          errorMessage = "Incorrect password";
          break;
        case "auth/invalid-email":
          errorMessage = "Invalid email address";
          break;
        case "auth/too-many-requests":
          errorMessage = "Too many attempts. Please try again later";
          break;
        case "auth/invalid-credential":
          errorMessage = "Invalid email or password";
          break;
        default:
          errorMessage = firebaseError.message || errorMessage;
      }

      Alert.alert("Login Failed", errorMessage);
    } finally {
      setLoading(false);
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
                Welcome back
              </Text>
              <Text className="mt-2 text-base text-gray-500">
                Sign in to continue to RunStore
              </Text>
            </View>

            {/* Form */}
            <View className="space-y-5">
              <Input
                label="Email"
                placeholder="Enter your email"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (errors.email) setErrors((e) => ({ ...e, email: undefined }));
                }}
                error={errors.email}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                leftIcon={<Mail size={20} color="#6b7280" />}
              />

              <View className="mt-4">
                <Input
                  label="Password"
                  placeholder="Enter your password"
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    if (errors.password)
                      setErrors((e) => ({ ...e, password: undefined }));
                  }}
                  error={errors.password}
                  secureTextEntry
                  leftIcon={<Lock size={20} color="#6b7280" />}
                />
              </View>

              {/* Forgot Password */}
              <TouchableOpacity className="mt-2 self-end">
                <Text className="text-sm font-medium text-blue-600">
                  Forgot password?
                </Text>
              </TouchableOpacity>

              {/* Login Button */}
              <View className="mt-6">
                <Button
                  title="Sign In"
                  onPress={handleLogin}
                  loading={loading}
                  variant="primary"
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

            {/* Sign Up Link */}
            <View className="mt-8 flex-row items-center justify-center">
              <Text className="text-gray-500">Don't have an account? </Text>
              <Link href="/(auth)/register" asChild>
                <TouchableOpacity>
                  <Text className="font-semibold text-blue-600">Sign up</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

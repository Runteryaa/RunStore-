import React, { useCallback, useState } from "react";
import { View, Text, Alert, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { User, Mail, ChevronRight, Database } from "lucide-react-native";
import { useRouter } from "expo-router";
import { useAuthStore } from "../../src/store/authStore";
import { Button } from "../../src/components/Button";
import { seedApps } from "../../src/services/appService";

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const [isSeeding, setIsSeeding] = useState(false);

  const handleLogout = useCallback(() => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => {
          logout();
          router.replace("/(auth)/login");
        },
      },
    ]);
  }, [logout, router]);

  const handleSeedDatabase = useCallback(async () => {
    setIsSeeding(true);
    try {
      const result = await seedApps();
      if (result.count > 0) {
        Alert.alert(
          "Success",
          `Database seeded successfully! Added ${result.count} new apps.`
        );
      } else {
        Alert.alert(
          "Info",
          "All apps already exist in the database. No new apps were added."
        );
      }
    } catch (error) {
      console.error("Error seeding database:", error);
      Alert.alert(
        "Error",
        "Failed to seed database. Please check your connection and try again."
      );
    } finally {
      setIsSeeding(false);
    }
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      <View className="flex-1">
        {/* Header */}
        <View className="bg-white px-4 py-4">
          <Text className="text-2xl font-bold text-gray-900">Profile</Text>
        </View>

        {/* Profile Card */}
        <View className="mx-4 mt-4 rounded-2xl bg-white p-6">
          <View className="items-center">
            {user?.photoURL ? (
              <Image
                source={{ uri: user.photoURL }}
                className="h-24 w-24 rounded-full bg-gray-200"
                contentFit="cover"
              />
            ) : (
              <View className="h-24 w-24 items-center justify-center rounded-full bg-green-100">
                <User size={48} color="#16a34a" />
              </View>
            )}
            <Text className="mt-4 text-xl font-bold text-gray-900">
              {user?.displayName || "User"}
            </Text>
            <Text className="mt-1 text-sm text-gray-500">
              {user?.email || "No email"}
            </Text>
          </View>
        </View>

        {/* Account Info */}
        <View className="mx-4 mt-4 rounded-2xl bg-white">
          <View className="flex-row items-center border-b border-gray-100 px-4 py-4">
            <View className="h-10 w-10 items-center justify-center rounded-full bg-blue-100">
              <User size={20} color="#2563eb" />
            </View>
            <View className="ml-3 flex-1">
              <Text className="text-xs text-gray-500">Display Name</Text>
              <Text className="text-base font-medium text-gray-900">
                {user?.displayName || "Not set"}
              </Text>
            </View>
            <ChevronRight size={20} color="#9ca3af" />
          </View>

          <View className="flex-row items-center px-4 py-4">
            <View className="h-10 w-10 items-center justify-center rounded-full bg-green-100">
              <Mail size={20} color="#16a34a" />
            </View>
            <View className="ml-3 flex-1">
              <Text className="text-xs text-gray-500">Email</Text>
              <Text className="text-base font-medium text-gray-900">
                {user?.email || "Not set"}
              </Text>
            </View>
            <ChevronRight size={20} color="#9ca3af" />
          </View>
        </View>

        {/* Admin Section */}
        <View className="mx-4 mt-4 rounded-2xl bg-white p-4">
          <View className="mb-3 flex-row items-center">
            <Database size={20} color="#6b7280" />
            <Text className="ml-2 text-sm font-medium text-gray-700">
              Developer Tools
            </Text>
          </View>
          <Button
            title={isSeeding ? "Seeding..." : "Seed Database"}
            variant="outline"
            onPress={handleSeedDatabase}
            disabled={isSeeding}
          />
          {isSeeding && (
            <View className="mt-3 items-center">
              <ActivityIndicator size="small" color="#16a34a" />
              <Text className="mt-2 text-xs text-gray-500">
                Adding apps to Firestore...
              </Text>
            </View>
          )}
        </View>

        {/* Logout Button */}
        <View className="mx-4 mt-6">
          <Button
            title="Logout"
            variant="outline"
            onPress={handleLogout}
            className="border-red-500"
          />
        </View>

        {/* App Version */}
        <View className="mt-auto items-center pb-4">
          <Text className="text-xs text-gray-400">RunStore v1.0.0</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

import React from "react";
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  TouchableOpacityProps,
} from "react-native";

type ButtonVariant = "primary" | "secondary" | "outline";

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: ButtonVariant;
  loading?: boolean;
  fullWidth?: boolean;
}

const variantStyles: Record<
  ButtonVariant,
  { container: string; text: string; loadingColor: string }
> = {
  primary: {
    container: "bg-blue-600 border-blue-600",
    text: "text-white font-semibold",
    loadingColor: "#ffffff",
  },
  secondary: {
    container: "bg-green-600 border-green-600",
    text: "text-white font-semibold",
    loadingColor: "#ffffff",
  },
  outline: {
    container: "bg-transparent border-blue-600",
    text: "text-blue-600 font-semibold",
    loadingColor: "#2563eb",
  },
};

export function Button({
  title,
  variant = "primary",
  loading = false,
  fullWidth = true,
  disabled,
  className,
  ...props
}: ButtonProps) {
  const styles = variantStyles[variant];
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      className={`
        flex-row items-center justify-center
        rounded-xl border-2 px-6 py-4
        ${styles.container}
        ${isDisabled ? "opacity-50" : "opacity-100"}
        ${fullWidth ? "w-full" : ""}
        ${className || ""}
      `}
      disabled={isDisabled}
      activeOpacity={0.8}
      {...props}
    >
      {loading ? (
        <ActivityIndicator size="small" color={styles.loadingColor} />
      ) : (
        <Text className={`text-base ${styles.text}`}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

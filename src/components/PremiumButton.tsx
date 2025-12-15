import React from "react";
import { Pressable, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

interface PremiumButtonProps {
  onPress?: () => void;
  disabled?: boolean;
}

export const PremiumButton: React.FC<PremiumButtonProps> = ({
  onPress,
  disabled = false,
}) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={`rounded-2xl overflow-hidden ${disabled ? "opacity-50" : ""}`}
      style={({ pressed }) => ({
        opacity: pressed ? 0.8 : 1,
      })}
    >
      <LinearGradient
        colors={["#FFD700", "#FFA500", "#FF8C00"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          paddingVertical: 16,
          paddingHorizontal: 32,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
        }}
      >
        <Ionicons name="star" size={20} color="#000000" />
        <Text className="text-black font-semibold text-lg">
          Premium Feature
        </Text>
      </LinearGradient>
    </Pressable>
  );
};

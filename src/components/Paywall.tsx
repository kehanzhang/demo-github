import React, { useEffect, useState } from "react";
import { View, Text, Pressable, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { type PurchasesPackage } from "react-native-purchases";
import {
  getOfferings,
  purchasePackage,
  restorePurchases,
} from "../lib/revenuecatClient";

interface PaywallProps {
  onPurchaseSuccess: () => void;
  onClose: () => void;
}

export const Paywall: React.FC<PaywallProps> = ({
  onPurchaseSuccess,
  onClose,
}) => {
  const [monthlyPackage, setMonthlyPackage] = useState<PurchasesPackage | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState(false);

  useEffect(() => {
    loadOfferings();
  }, []);

  const loadOfferings = async () => {
    const result = await getOfferings();
    if (result.ok && result.data.current) {
      const pkg = result.data.current.availablePackages.find(
        (p) => p.identifier === "$rc_monthly"
      );
      setMonthlyPackage(pkg ?? null);
    }
    setLoading(false);
  };

  const handlePurchase = async () => {
    if (!monthlyPackage) return;
    setPurchasing(true);
    const result = await purchasePackage(monthlyPackage);
    setPurchasing(false);
    if (result.ok) {
      onPurchaseSuccess();
    }
  };

  const handleRestore = async () => {
    setPurchasing(true);
    const result = await restorePurchases();
    setPurchasing(false);
    if (result.ok && result.data.entitlements.active["pro"]) {
      onPurchaseSuccess();
    }
  };

  const price = monthlyPackage?.product?.priceString ?? "$4.99";

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-black/95">
        <ActivityIndicator size="large" color="#ffffff" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-black/95 px-6 pt-16 pb-10">
      {/* Close button */}
      <Pressable
        onPress={onClose}
        className="absolute top-14 right-6 z-10 w-8 h-8 rounded-full bg-white/10 items-center justify-center"
      >
        <Ionicons name="close" size={20} color="#ffffff" />
      </Pressable>

      {/* Content */}
      <View className="flex-1 justify-center items-center">
        <View className="w-16 h-16 rounded-2xl bg-amber-500 items-center justify-center mb-6">
          <Ionicons name="star" size={32} color="#000000" />
        </View>

        <Text className="text-white text-3xl font-bold text-center mb-2">
          Go Pro
        </Text>

        <Text className="text-white/60 text-base text-center mb-10">
          Unlock all premium features
        </Text>

        {/* Features */}
        <View className="w-full mb-10">
          {["Unlimited access", "Priority support", "Exclusive content"].map(
            (feature, index) => (
              <View key={index} className="flex-row items-center mb-4">
                <View className="w-6 h-6 rounded-full bg-amber-500/20 items-center justify-center mr-3">
                  <Ionicons name="checkmark" size={14} color="#f59e0b" />
                </View>
                <Text className="text-white/80 text-base">{feature}</Text>
              </View>
            )
          )}
        </View>
      </View>

      {/* Purchase button */}
      <View className="mb-4">
        <Pressable
          onPress={handlePurchase}
          disabled={purchasing || !monthlyPackage}
          className="bg-amber-500 rounded-2xl py-4 items-center"
          style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
        >
          {purchasing ? (
            <ActivityIndicator size="small" color="#000000" />
          ) : (
            <Text className="text-black font-semibold text-lg">
              Subscribe for {price}/month
            </Text>
          )}
        </Pressable>

        <Pressable onPress={handleRestore} className="mt-4 py-2">
          <Text className="text-white/40 text-center text-sm">
            Restore purchases
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

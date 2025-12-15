import { StatusBar } from "expo-status-bar";
import { Text, View, Modal } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useEffect, useState, useCallback } from "react";
import { PremiumButton } from "./src/components/PremiumButton";
import { Paywall } from "./src/components/Paywall";
import { hasEntitlement } from "./src/lib/revenuecatClient";

/*
IMPORTANT NOTICE: DO NOT REMOVE
There are already environment keys in the project.
Before telling the user to add them, check if you already have access to the required keys through bash.
Directly access them with process.env.${key}

Correct usage:
process.env.EXPO_PUBLIC_VIBECODE_{key}
//directly access the key

Incorrect usage:
import { OPENAI_API_KEY } from '@env';
//don't use @env, its depreicated

Incorrect usage:
import Constants from 'expo-constants';
const openai_api_key = Constants.expoConfig.extra.apikey;
//don't use expo-constants, its depreicated

*/

export default function App() {
  const [isPro, setIsPro] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);
  const [loading, setLoading] = useState(true);

  const checkSubscription = useCallback(async () => {
    const result = await hasEntitlement("pro");
    if (result.ok) {
      setIsPro(result.data);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    checkSubscription();
  }, [checkSubscription]);

  const handlePremiumPress = () => {
    if (isPro) {
      // Already subscribed - could navigate to premium content
      console.log("User has pro access!");
    } else {
      setShowPaywall(true);
    }
  };

  const handlePurchaseSuccess = () => {
    setShowPaywall(false);
    setIsPro(true);
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <NavigationContainer>
          <View className="flex-1 items-center justify-center bg-neutral-50 dark:bg-neutral-950">
            <PremiumButton onPress={handlePremiumPress} disabled={loading} />

            {isPro && (
              <View className="mt-6 flex-row items-center">
                <View className="w-2 h-2 rounded-full bg-emerald-500 mr-2" />
                <Text className="text-emerald-600 dark:text-emerald-400 text-sm font-medium">
                  Pro Subscriber
                </Text>
              </View>
            )}

            <StatusBar style="auto" />
          </View>

          <Modal
            visible={showPaywall}
            animationType="slide"
            presentationStyle="fullScreen"
          >
            <Paywall
              onPurchaseSuccess={handlePurchaseSuccess}
              onClose={() => setShowPaywall(false)}
            />
          </Modal>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

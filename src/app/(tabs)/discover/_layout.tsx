import { Stack } from "expo-router";

import { useAppTheme } from "@/theme";

export const unstable_settings = {
  anchor: "index",
};

export default function DiscoverLayout() {
  const { colors } = useAppTheme();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.primary,
        headerTitleStyle: {
          color: colors.textPrimary,
          fontWeight: "600",
        },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="index" options={{ title: "发现" }} />
      <Stack.Screen
        name="[id]"
        options={{ title: "商品详情", headerBackTitle: "发现" }}
      />
    </Stack>
  );
}

import { Tabs } from "expo-router";
import { StyleSheet, Text } from "react-native";

import { useAppTheme } from "@/theme";

export const unstable_settings = {
  anchor: "activity",
};

export default function TabsLayout() {
  const { colors } = useAppTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        tabBarLabelStyle: styles.label,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "首页",
          tabBarIcon: ({ focused }) => (
            <Text style={[styles.icon, { opacity: focused ? 1 : 0.45 }]}>
              🏠
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="activity"
        options={{
          title: "活动",
          tabBarIcon: ({ focused }) => (
            <Text style={[styles.icon, { opacity: focused ? 1 : 0.45 }]}>
              🕘
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="discover"
        options={{
          title: "发现",
          tabBarIcon: ({ focused }) => (
            <Text style={[styles.icon, { opacity: focused ? 1 : 0.45 }]}>
              🛍️
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "我的",
          tabBarIcon: ({ focused }) => (
            <Text style={[styles.icon, { opacity: focused ? 1 : 0.45 }]}>
              👤
            </Text>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 11,
    fontWeight: "600",
  },
  icon: {
    fontSize: 20,
  },
});

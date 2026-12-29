import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { QueryProvider } from "@/providers/QueryProvider";
import { configureNotificationHandler } from "@/services/notifications";
import { useAuthStore } from "@/store/auth";
import { AppThemeProvider, useAppTheme } from "@/theme";

void SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  useEffect(() => {
    configureNotificationHandler();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppThemeProvider>
        <QueryProvider>
          <RootNavigator />
        </QueryProvider>
      </AppThemeProvider>
    </GestureHandlerRootView>
  );
}

function RootNavigator() {
  const { colors, isReady, statusBarStyle } = useAppTheme();
  const restoreSession = useAuthStore((state) => state.restoreSession);
  const authStatus = useAuthStore((state) => state.status);
  const hasBootedRef = useRef(false);

  useEffect(() => {
    void restoreSession();
  }, [restoreSession]);

  useEffect(() => {
    if (authStatus !== "restoring") {
      hasBootedRef.current = true;
    }
  }, [authStatus]);

  useEffect(() => {
    if (isReady && authStatus !== "restoring") {
      void SplashScreen.hideAsync().catch(() => {});
    }
  }, [isReady, authStatus]);

  if (!isReady || (authStatus === "restoring" && !hasBootedRef.current)) {
    return null;
  }

  return (
    <>
      <StatusBar style={statusBarStyle} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Protected
          guard={authStatus === "authenticated"}
          redirectTo="/login"
        >
          <Stack.Screen
            name="account"
            options={{
              headerShown: true,
              title: "账号",
              headerBackTitle: "返回",
              headerStyle: { backgroundColor: colors.surface },
              headerTintColor: colors.primary,
              headerTitleStyle: {
                color: colors.textPrimary,
                fontWeight: "600",
              },
              headerShadowVisible: false,
              contentStyle: { backgroundColor: colors.background },
            }}
          />
        </Stack.Protected>

        <Stack.Protected
          guard={authStatus !== "authenticated"}
          redirectTo="/account"
        >
          <Stack.Screen
            name="login"
            options={{
              headerShown: true,
              title: "登录",
              headerBackTitle: "返回",
              headerStyle: { backgroundColor: colors.surface },
              headerTintColor: colors.primary,
              headerTitleStyle: {
                color: colors.textPrimary,
                fontWeight: "600",
              },
              headerShadowVisible: false,
              contentStyle: { backgroundColor: colors.background },
            }}
          />
          <Stack.Screen
            name="register"
            options={{
              headerShown: true,
              title: "注册",
              headerBackTitle: "返回",
              headerStyle: { backgroundColor: colors.surface },
              headerTintColor: colors.primary,
              headerTitleStyle: {
                color: colors.textPrimary,
                fontWeight: "600",
              },
              headerShadowVisible: false,
              contentStyle: { backgroundColor: colors.background },
            }}
          />
        </Stack.Protected>

        <Stack.Screen
          name="about"
          options={{
            presentation: "modal",
            headerShown: true,
            title: "关于",
            headerStyle: { backgroundColor: colors.surface },
            headerTintColor: colors.primary,
            headerTitleStyle: {
              color: colors.textPrimary,
              fontWeight: "600",
            },
            headerShadowVisible: false,
            contentStyle: { backgroundColor: colors.background },
          }}
        />
      </Stack>
    </>
  );
}

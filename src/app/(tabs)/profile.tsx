import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ProfileHeader } from "@/components/ProfileHeader";
import { SettingRow } from "@/components/SettingRow";
import { StatCard } from "@/components/StatCard";
import { user } from "@/data/mock";
import {
  cancelAllScheduledNotifications,
  ensureNotificationPermission,
  getNotificationPermissions,
  sendTestNotification,
} from "@/services/notifications";
import { useAuthStore } from "@/store/auth";
import { useAppTheme } from "@/theme";
import type { ThemeMode } from "@/types";

const NOTIFICATION_SETTING_KEY = "settings.notificationsEnabled";

const THEME_OPTIONS: { value: ThemeMode; label: string }[] = [
  { value: "system", label: "跟随系统" },
  { value: "light", label: "浅色" },
  { value: "dark", label: "深色" },
];

export default function ProfileScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const {
    colors,
    mode: themeMode,
    setMode: setThemeMode,
  } = useAppTheme();
  const authStatus = useAuthStore((state) => state.status);
  const authUser = useAuthStore((state) => state.user);
  const authenticatedUser = authStatus === "authenticated" ? authUser : null;

  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [autoSyncEnabled, setAutoSyncEnabled] = useState(true);

  const horizontalPadding = width < 360 ? 16 : width >= 768 ? 32 : 20;

  useEffect(() => {
    let cancelled = false;

    void Promise.all([
      AsyncStorage.getItem(NOTIFICATION_SETTING_KEY),
      getNotificationPermissions(),
    ])
      .then(([storedValue, permissions]) => {
        if (cancelled) {
          return;
        }

        const enabled =
          storedValue === null
            ? permissions.granted
            : storedValue === "true" && permissions.granted;

        setNotificationsEnabled(enabled);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  const showNotificationPermissionAlert = (canAskAgain: boolean) => {
    if (canAskAgain) {
      Alert.alert(
        "需要通知权限",
        "请允许 rn-journey 发送通知，才能接收本地提醒。",
      );
      return;
    }

    Alert.alert(
      "需要通知权限",
      "请在系统设置中允许 rn-journey 发送通知。",
      [
        { text: "取消", style: "cancel" },
        {
          text: "去设置",
          onPress: () => {
            void Linking.openSettings();
          },
        },
      ],
    );
  };

  const handleNotificationsChange = async (value: boolean) => {
    if (!value) {
      setNotificationsEnabled(false);
      void AsyncStorage.setItem(
        NOTIFICATION_SETTING_KEY,
        "false",
      ).catch(() => {});
      void cancelAllScheduledNotifications().catch(() => {});
      return;
    }

    try {
      const permissions = await ensureNotificationPermission();

      setNotificationsEnabled(permissions.granted);
      void AsyncStorage.setItem(
        NOTIFICATION_SETTING_KEY,
        String(permissions.granted),
      ).catch(() => {});

      if (!permissions.granted) {
        showNotificationPermissionAlert(permissions.canAskAgain);
      }
    } catch {
      setNotificationsEnabled(false);
      Alert.alert("通知设置失败", "请稍后重试。");
    }
  };

  const handleSendTestNotification = async () => {
    try {
      const result = await sendTestNotification();

      if (result.scheduled) {
        return;
      }

      setNotificationsEnabled(false);
      void AsyncStorage.setItem(
        NOTIFICATION_SETTING_KEY,
        "false",
      ).catch(() => {});
      showNotificationPermissionAlert(result.canAskAgain);
    } catch {
      Alert.alert("发送测试通知失败", "请稍后重试。");
    }
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingHorizontal: horizontalPadding },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <ProfileHeader user={user} />

        <View style={styles.statsRow}>
          {user.stats.map((stat) => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </View>

        <View>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            账号
          </Text>
          <View style={[styles.section, { backgroundColor: colors.surface }]}>
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                if (authenticatedUser) {
                  router.push("/account");
                } else {
                  router.push("/login");
                }
              }}
              style={({ pressed }) => [
                styles.accountRow,
                pressed && styles.aboutRowPressed,
              ]}
            >
              <View style={styles.accountInfo}>
                <Text style={[styles.accountName, { color: colors.textPrimary }]}>
                  {authenticatedUser
                    ? `${authenticatedUser.firstName} ${authenticatedUser.lastName}`
                    : "未登录"}
                </Text>
                <Text style={[styles.accountMeta, { color: colors.textSecondary }]}>
                  {authenticatedUser
                    ? `@${authenticatedUser.username}`
                    : "登录后可以管理账号"}
                </Text>
              </View>
              <Text style={[styles.accountAction, { color: colors.primary }]}>
                {authenticatedUser ? "账号管理 ›" : "登录 / 注册 ›"}
              </Text>
            </Pressable>
          </View>
        </View>

        <View>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            外观
          </Text>
          <View style={[styles.section, { backgroundColor: colors.surface }]}>
            <View style={styles.themeOptions}>
              {THEME_OPTIONS.map((option) => {
                const isActive = themeMode === option.value;

                return (
                  <Pressable
                    key={option.value}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isActive }}
                    onPress={() => setThemeMode(option.value)}
                    style={({ pressed }) => [
                      styles.themeOption,
                      {
                        backgroundColor: isActive
                          ? colors.primary
                          : colors.surface,
                        borderColor: isActive
                          ? colors.primary
                          : colors.border,
                      },
                      pressed && styles.themeOptionPressed,
                    ]}
                  >
                    <Text
                      style={[
                        styles.themeOptionText,
                        {
                          color: isActive
                            ? colors.textOnPrimary
                            : colors.textSecondary,
                        },
                      ]}
                    >
                      {option.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>

        <View>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            偏好设置
          </Text>
          <View style={[styles.section, { backgroundColor: colors.surface }]}>
            <SettingRow
              label="通知"
              value={notificationsEnabled}
              onValueChange={(value) => {
                void handleNotificationsChange(value);
              }}
            />
            {notificationsEnabled ? (
              <>
                <View
                  style={[styles.divider, { backgroundColor: colors.border }]}
                />
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    void handleSendTestNotification();
                  }}
                  style={({ pressed }) => [
                    styles.notificationTestRow,
                    pressed && styles.aboutRowPressed,
                  ]}
                >
                  <Text
                    style={[
                      styles.notificationTestLabel,
                      { color: colors.textPrimary },
                    ]}
                  >
                    发送测试通知
                  </Text>
                  <Text
                    style={[
                      styles.notificationTestMeta,
                      { color: colors.textSecondary },
                    ]}
                  >
                    3 秒后提醒
                  </Text>
                </Pressable>
              </>
            ) : null}
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <SettingRow
              label="自动同步"
              value={autoSyncEnabled}
              onValueChange={setAutoSyncEnabled}
            />
          </View>
        </View>

        <View>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            其他
          </Text>
          <View style={[styles.section, { backgroundColor: colors.surface }]}>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push("/about")}
              style={({ pressed }) => [
                styles.aboutRow,
                pressed && styles.aboutRowPressed,
              ]}
            >
              <Text style={[styles.aboutLabel, { color: colors.textPrimary }]}>
                关于 rn-journey
              </Text>
              <Text style={[styles.aboutArrow, { color: colors.textMuted }]}>
                ›
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scroll: {
    flex: 1,
    width: "100%",
    maxWidth: 640,
    alignSelf: "center",
  },
  content: {
    gap: 24,
    paddingTop: 20,
    paddingBottom: 40,
  },
  statsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  sectionTitle: {
    marginBottom: 10,
    fontSize: 16,
    fontWeight: "600",
  },
  section: {
    paddingHorizontal: 16,
    borderRadius: 16,
  },
  accountRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingVertical: 14,
  },
  accountInfo: {
    flex: 1,
    gap: 2,
  },
  accountName: {
    fontSize: 15,
    fontWeight: "600",
  },
  accountMeta: {
    fontSize: 12,
  },
  accountAction: {
    fontSize: 13,
    fontWeight: "600",
  },
  themeOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    paddingVertical: 16,
  },
  themeOption: {
    flex: 1,
    minWidth: 72,
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  themeOptionPressed: {
    opacity: 0.75,
  },
  themeOptionText: {
    fontSize: 13,
    fontWeight: "600",
  },
  divider: {
    height: StyleSheet.hairlineWidth,
  },
  notificationTestRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
  },
  notificationTestLabel: {
    fontSize: 15,
  },
  notificationTestMeta: {
    fontSize: 12,
  },
  aboutRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
  },
  aboutRowPressed: {
    opacity: 0.7,
  },
  aboutLabel: {
    fontSize: 15,
  },
  aboutArrow: {
    fontSize: 20,
  },
});

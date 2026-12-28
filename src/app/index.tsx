import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ActivityRow } from "@/components/ActivityRow";
import { ProfileHeader } from "@/components/ProfileHeader";
import { SettingRow } from "@/components/SettingRow";
import { StatCard } from "@/components/StatCard";
import { useAppTheme } from "@/theme";
import type { Activity, ThemeMode, UserProfile } from "@/types";

const user: UserProfile = {
  id: "u_001",
  name: "Andre",
  bio: "正在学习 React Native，目标拿到第一份 RN 工作。",
  avatar: require("../../assets/images/icon.png"),
  stats: [
    { id: "projects", label: "项目", value: 3 },
    { id: "followers", label: "关注者", value: 12 },
    { id: "likes", label: "获赞", value: 48 },
  ],
};

const activities: Activity[] = [
  {
    id: "a_001",
    title: "创建了第一个 React Native 项目",
    createdAt: "2026-12-28T09:30:00+08:00",
    type: "project",
  },
  {
    id: "a_002",
    title: "关注了 Expo 官方账号",
    createdAt: "2026-12-27T18:20:00+08:00",
    type: "follow",
  },
  {
    id: "a_003",
    title: "赞了《React Native 新架构入门》",
    createdAt: "2026-12-26T12:10:00+08:00",
    type: "like",
  },
  {
    id: "a_004",
    title: "完成了 Day 1 学习任务",
    createdAt: "2026-12-25T21:00:00+08:00",
    type: "project",
  },
  {
    id: "a_005",
    title: "关注了 React Native 官方文档",
    createdAt: "2026-12-24T08:45:00+08:00",
    type: "follow",
  },
];

const THEME_OPTIONS: { value: ThemeMode; label: string }[] = [
  { value: "system", label: "跟随系统" },
  { value: "light", label: "浅色" },
  { value: "dark", label: "深色" },
];

function ActivitySeparator() {
  return <View style={styles.activitySeparator} />;
}

export default function Index() {
  const { width } = useWindowDimensions();
  const {
    colors,
    statusBarStyle,
    mode: themeMode,
    setMode: setThemeMode,
  } = useAppTheme();

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [autoSyncEnabled, setAutoSyncEnabled] = useState(true);

  const horizontalPadding = width < 360 ? 16 : width >= 768 ? 32 : 20;

  const listHeader = (
    <View style={styles.listHeader}>
      <ProfileHeader user={user} />

      <View style={styles.statsRow}>
        {user.stats.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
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
            onValueChange={setNotificationsEnabled}
          />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <SettingRow
            label="自动同步"
            value={autoSyncEnabled}
            onValueChange={setAutoSyncEnabled}
          />
        </View>
      </View>

      <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
        最近活动
      </Text>
    </View>
  );

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={["top", "bottom"]}
    >
      <StatusBar style={statusBarStyle} />
      <FlatList
        style={styles.list}
        contentContainerStyle={[
          styles.content,
          { paddingHorizontal: horizontalPadding },
        ]}
        data={activities}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ActivityRow activity={item} />}
        ItemSeparatorComponent={ActivitySeparator}
        ListHeaderComponent={listHeader}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  list: {
    flex: 1,
    width: "100%",
    maxWidth: 640,
    alignSelf: "center",
  },
  content: {
    paddingTop: 20,
    paddingBottom: 40,
  },
  listHeader: {
    gap: 24,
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
  activitySeparator: {
    height: 10,
  },
});

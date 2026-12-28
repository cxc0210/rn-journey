import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import type { Activity, ActivityType, UserProfile } from "@/types";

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

const activityIcon: Record<ActivityType, string> = {
  project: "📁",
  like: "👍",
  follow: "👤",
};

function formatActivityDate(iso: string) {
  const date = new Date(iso);
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

function ActivitySeparator() {
  return <View style={styles.activitySeparator} />;
}

export default function Index() {
  const [profileName, setProfileName] = useState(user.name);
  const [draftName, setDraftName] = useState(user.name);
  const [isEditing, setIsEditing] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [autoSyncEnabled, setAutoSyncEnabled] = useState(true);

  const isSaveDisabled = draftName.trim().length === 0;

  const handleStartEdit = () => {
    setDraftName(profileName);
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setDraftName(profileName);
    setIsEditing(false);
  };

  const handleSaveName = () => {
    const nextName = draftName.trim();
    if (!nextName) {
      return;
    }
    setProfileName(nextName);
    setIsEditing(false);
  };

  const listHeader = (
    <View style={styles.listHeader}>
      <View style={styles.header}>
        <Image
          source={user.avatar}
          style={styles.avatar}
          resizeMode="cover"
        />
        {isEditing ? (
          <TextInput
            style={styles.nameInput}
            value={draftName}
            onChangeText={setDraftName}
            autoFocus
            maxLength={20}
            returnKeyType="done"
            onSubmitEditing={handleSaveName}
          />
        ) : (
          <Text style={styles.name}>{profileName}</Text>
        )}

        {isEditing && isSaveDisabled ? (
          <Text style={styles.nameError}>昵称不能为空</Text>
        ) : null}

        <Text style={styles.bio}>{user.bio ?? "还没有填写简介"}</Text>

        {isEditing ? (
          <View style={styles.editActions}>
            <Pressable
              accessibilityRole="button"
              onPress={handleCancelEdit}
              style={({ pressed }) => [
                styles.secondaryButton,
                pressed && styles.secondaryButtonPressed,
              ]}
            >
              <Text style={styles.secondaryButtonText}>取消</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              disabled={isSaveDisabled}
              onPress={handleSaveName}
              style={({ pressed }) => [
                styles.editButton,
                isSaveDisabled && styles.buttonDisabled,
                pressed && !isSaveDisabled && styles.editButtonPressed,
              ]}
            >
              <Text style={styles.editButtonText}>保存</Text>
            </Pressable>
          </View>
        ) : (
          <Pressable
            accessibilityRole="button"
            onPress={handleStartEdit}
            style={({ pressed }) => [
              styles.editButton,
              pressed && styles.editButtonPressed,
            ]}
          >
            <Text style={styles.editButtonText}>编辑资料</Text>
          </Pressable>
        )}
      </View>

      <View style={styles.statsRow}>
        {user.stats.map((stat) => (
          <View key={stat.id} style={styles.statCard}>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      <View>
        <Text style={styles.sectionTitle}>偏好设置</Text>
        <View style={styles.section}>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>通知</Text>
            <Switch
              accessibilityLabel="通知"
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: "#D1D5DB", true: "#93C5FD" }}
              thumbColor="#FFFFFF"
            />
          </View>
          <View style={styles.divider} />
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>自动同步</Text>
            <Switch
              accessibilityLabel="自动同步"
              value={autoSyncEnabled}
              onValueChange={setAutoSyncEnabled}
              trackColor={{ false: "#D1D5DB", true: "#93C5FD" }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>
      </View>

      <Text style={styles.sectionTitle}>最近活动</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <StatusBar style="dark" />
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.content}
        data={activities}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.activityRow}>
            <View style={styles.activityIconWrap}>
              <Text style={styles.activityIcon}>{activityIcon[item.type]}</Text>
            </View>
            <View style={styles.activityBody}>
              <Text style={styles.activityTitle} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={styles.activityDate}>
                {formatActivityDate(item.createdAt)}
              </Text>
            </View>
          </View>
        )}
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
    backgroundColor: "#F6F7FB",
  },
  list: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  listHeader: {
    gap: 24,
  },
  header: {
    alignItems: "center",
    gap: 8,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    borderColor: "#FFFFFF",
    backgroundColor: "#E5E7EB",
  },
  name: {
    marginTop: 4,
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
  },
  nameInput: {
    width: 240,
    marginTop: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    fontSize: 20,
    fontWeight: "600",
    color: "#111827",
    textAlign: "center",
  },
  nameError: {
    fontSize: 12,
    color: "#DC2626",
  },
  bio: {
    fontSize: 14,
    lineHeight: 20,
    color: "#6B7280",
    textAlign: "center",
  },
  editButton: {
    marginTop: 8,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: "#2563EB",
  },
  editButtonPressed: {
    opacity: 0.75,
  },
  editButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  buttonDisabled: {
    opacity: 0.45,
  },
  editActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
  },
  secondaryButton: {
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    backgroundColor: "#FFFFFF",
  },
  secondaryButtonPressed: {
    backgroundColor: "#F3F4F6",
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#374151",
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
  },
  statCard: {
    flex: 1,
    alignItems: "center",
    gap: 4,
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },
  statLabel: {
    fontSize: 12,
    color: "#6B7280",
  },
  sectionTitle: {
    marginBottom: 10,
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  section: {
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
  },
  settingLabel: {
    fontSize: 15,
    color: "#111827",
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#E5E7EB",
  },
  activitySeparator: {
    height: 10,
  },
  activityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
  },
  activityIconWrap: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    backgroundColor: "#EFF6FF",
  },
  activityIcon: {
    fontSize: 18,
  },
  activityBody: {
    flex: 1,
    gap: 2,
  },
  activityTitle: {
    fontSize: 15,
    fontWeight: "500",
    color: "#111827",
  },
  activityDate: {
    fontSize: 12,
    color: "#9CA3AF",
  },
});

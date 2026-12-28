import { StatusBar } from "expo-status-bar";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import type { UserProfile } from "@/types";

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

export default function Index() {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Image
            source={user.avatar}
            style={styles.avatar}
            resizeMode="cover"
          />
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.bio}>{user.bio ?? "还没有填写简介"}</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => {}}
            style={({ pressed }) => [
              styles.editButton,
              pressed && styles.editButtonPressed,
            ]}
          >
            <Text style={styles.editButtonText}>编辑资料</Text>
          </Pressable>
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
              <Text style={styles.settingValue}>开启</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>自动同步</Text>
              <Text style={styles.settingValue}>开启</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F6F7FB",
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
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
  settingValue: {
    fontSize: 13,
    color: "#6B7280",
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#E5E7EB",
  },
});

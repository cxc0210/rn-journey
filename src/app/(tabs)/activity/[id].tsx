import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

import { getActivityById, getNextActivityById } from "@/data/mock";
import { useAppTheme } from "@/theme";
import type { ActivityType } from "@/types";

const ACTIVITY_TYPE_LABEL: Record<ActivityType, string> = {
  project: "项目",
  like: "点赞",
  follow: "关注",
};

function formatActivityDateTime(iso: string) {
  const date = new Date(iso);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${date.getFullYear()}年${month}月${day}日 ${hours}:${minutes}`;
}

export default function ActivityDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { colors } = useAppTheme();

  const activity = id ? getActivityById(id) : undefined;
  const horizontalPadding = width < 360 ? 16 : width >= 768 ? 32 : 20;

  if (!activity) {
    return (
      <ScrollView
        style={[styles.scroll, { backgroundColor: colors.background }]}
        contentContainerStyle={[
          styles.content,
          { paddingHorizontal: horizontalPadding },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.notFoundCard, { backgroundColor: colors.surface }]}>
          <Text style={[styles.notFoundTitle, { color: colors.textPrimary }]}>
            没有找到这个活动
          </Text>
          <Text style={[styles.notFoundText, { color: colors.textSecondary }]}>
            活动 ID：{id || "未知"}
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.replace("/activity")}
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: colors.primary, opacity: pressed ? 0.75 : 1 },
            ]}
          >
            <Text style={[styles.buttonText, { color: colors.textOnPrimary }]}>
              返回活动列表
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    );
  }

  const nextActivity = getNextActivityById(activity.id);

  const handleBackToList = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/activity");
    }
  };

  const handleNextActivity = () => {
    if (!nextActivity) {
      return;
    }

    router.replace({
      pathname: "/activity/[id]",
      params: { id: nextActivity.id },
    });
  };

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.content,
        { paddingHorizontal: horizontalPadding },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.card, { backgroundColor: colors.surface }]}>
        <Text style={[styles.eyebrow, { color: colors.textSecondary }]}>
          活动详情
        </Text>
        <Text style={[styles.title, { color: colors.textPrimary }]}>
          {activity.title}
        </Text>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <View style={styles.metaRow}>
          <Text style={[styles.metaLabel, { color: colors.textMuted }]}>
            类型
          </Text>
          <Text style={[styles.metaValue, { color: colors.textPrimary }]}>
            {ACTIVITY_TYPE_LABEL[activity.type]}
          </Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={[styles.metaLabel, { color: colors.textMuted }]}>
            时间
          </Text>
          <Text style={[styles.metaValue, { color: colors.textPrimary }]}>
            {formatActivityDateTime(activity.createdAt)}
          </Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={[styles.metaLabel, { color: colors.textMuted }]}>
            ID
          </Text>
          <Text style={[styles.metaValue, { color: colors.textPrimary }]}>
            {activity.id}
          </Text>
        </View>
      </View>

      <View style={[styles.hintCard, { backgroundColor: colors.surface }]}>
        <Text style={[styles.hintTitle, { color: colors.textPrimary }]}>
          动态路由
        </Text>
        <Text style={[styles.hintText, { color: colors.textSecondary }]}>
          这个页面由 /activity/[id] 匹配，实际 id 是 {activity.id}，通过
          useLocalSearchParams 读取。
        </Text>
      </View>

      <View style={[styles.hintCard, { backgroundColor: colors.surface }]}>
        <Text style={[styles.hintTitle, { color: colors.textPrimary }]}>
          导航方式
        </Text>
        <Text style={[styles.hintText, { color: colors.textSecondary }]}>
          “返回列表”使用 router.back； “下一个活动”使用 router.replace
          替换当前详情页。
        </Text>

        <View style={styles.actionRow}>
          <Pressable
            accessibilityRole="button"
            onPress={handleBackToList}
            style={({ pressed }) => [
              styles.actionButton,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
          >
            <Text style={[styles.actionButtonText, { color: colors.textPrimary }]}>
              返回列表
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            disabled={!nextActivity}
            onPress={handleNextActivity}
            style={({ pressed }) => [
              styles.actionButton,
              {
                backgroundColor: colors.primary,
                borderColor: colors.primary,
                opacity: !nextActivity ? 0.45 : pressed ? 0.75 : 1,
              },
            ]}
          >
            <Text
              style={[styles.actionButtonText, { color: colors.textOnPrimary }]}
            >
              {nextActivity ? "下一个活动" : "没有更多活动"}
            </Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    width: "100%",
    maxWidth: 640,
    alignSelf: "center",
  },
  content: {
    gap: 16,
    paddingTop: 20,
    paddingBottom: 40,
  },
  card: {
    gap: 12,
    padding: 20,
    borderRadius: 16,
  },
  eyebrow: {
    fontSize: 13,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    lineHeight: 32,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
  },
  metaLabel: {
    fontSize: 13,
  },
  metaValue: {
    flexShrink: 1,
    textAlign: "right",
    fontSize: 14,
    fontWeight: "500",
  },
  hintCard: {
    gap: 6,
    padding: 16,
    borderRadius: 16,
  },
  hintTitle: {
    fontSize: 15,
    fontWeight: "600",
  },
  hintText: {
    fontSize: 13,
    lineHeight: 19,
  },
  actionRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 6,
  },
  actionButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderRadius: 999,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: "600",
  },
  notFoundCard: {
    gap: 12,
    padding: 20,
    borderRadius: 16,
  },
  notFoundTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  notFoundText: {
    fontSize: 14,
  },
  button: {
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: "600",
  },
});

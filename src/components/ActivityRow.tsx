import { Pressable, StyleSheet, Text, View } from "react-native";

import { useAppTheme } from "@/theme";
import type { Activity, ActivityType } from "@/types";

const activityIcon: Record<ActivityType, string> = {
  project: "📁",
  like: "👍",
  follow: "👤",
};

function formatActivityDate(iso: string) {
  const date = new Date(iso);
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

interface ActivityRowProps {
  activity: Activity;
  onPress?: () => void;
}

export function ActivityRow({ activity, onPress }: ActivityRowProps) {
  const { colors } = useAppTheme();

  return (
    <Pressable
      accessibilityRole={onPress ? "button" : undefined}
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        { backgroundColor: colors.surface },
        pressed && onPress ? styles.pressed : null,
      ]}
    >
      <View style={[styles.iconWrap, { backgroundColor: colors.iconSurface }]}>
        <Text style={styles.icon}>{activityIcon[activity.type]}</Text>
      </View>
      <View style={styles.body}>
        <Text
          style={[styles.title, { color: colors.textPrimary }]}
          numberOfLines={1}
        >
          {activity.title}
        </Text>
        <Text style={[styles.date, { color: colors.textMuted }]}>
          {formatActivityDate(activity.createdAt)}
        </Text>
      </View>
      {onPress ? (
        <Text style={[styles.chevron, { color: colors.textMuted }]}>›</Text>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    borderRadius: 16,
  },
  pressed: {
    opacity: 0.75,
  },
  iconWrap: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  icon: {
    fontSize: 18,
  },
  body: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 15,
    fontWeight: "500",
  },
  date: {
    fontSize: 12,
  },
  chevron: {
    fontSize: 22,
  },
});

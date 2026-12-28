import { StyleSheet, Text, View } from "react-native";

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
}

export function ActivityRow({ activity }: ActivityRowProps) {
  return (
    <View style={styles.row}>
      <View style={styles.iconWrap}>
        <Text style={styles.icon}>{activityIcon[activity.type]}</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={1}>
          {activity.title}
        </Text>
        <Text style={styles.date}>
          {formatActivityDate(activity.createdAt)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
  },
  iconWrap: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    backgroundColor: "#EFF6FF",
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
    color: "#111827",
  },
  date: {
    fontSize: 12,
    color: "#9CA3AF",
  },
});

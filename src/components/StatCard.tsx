import { StyleSheet, Text, View } from "react-native";

import type { ProfileStat } from "@/types";

interface StatCardProps {
  stat: ProfileStat;
}

export function StatCard({ stat }: StatCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.value}>{stat.value}</Text>
      <Text style={styles.label}>{stat.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    alignItems: "center",
    gap: 4,
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
  },
  value: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },
  label: {
    fontSize: 12,
    color: "#6B7280",
  },
});

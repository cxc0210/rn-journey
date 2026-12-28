import { StyleSheet, Text, View } from "react-native";

import { useAppTheme } from "@/theme";
import type { ProfileStat } from "@/types";

interface StatCardProps {
  stat: ProfileStat;
}

export function StatCard({ stat }: StatCardProps) {
  const { colors } = useAppTheme();

  return (
    <View style={[styles.card, { backgroundColor: colors.surface }]}>
      <Text style={[styles.value, { color: colors.textPrimary }]}>
        {stat.value}
      </Text>
      <Text style={[styles.label, { color: colors.textSecondary }]}>
        {stat.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 84,
    alignItems: "center",
    gap: 4,
    paddingVertical: 16,
    borderRadius: 16,
  },
  value: {
    fontSize: 20,
    fontWeight: "700",
  },
  label: {
    fontSize: 12,
  },
});

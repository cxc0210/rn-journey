import { useCallback, useState } from "react";
import { useFocusEffect, useRouter } from "expo-router";
import {
  FlatList,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

import { ActivityRow } from "@/components/ActivityRow";
import { activities } from "@/data/mock";
import { useAppTheme } from "@/theme";

function ActivitySeparator() {
  return <View style={styles.separator} />;
}

export default function ActivityListScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { colors } = useAppTheme();

  const [focusCount, setFocusCount] = useState(0);
  const [blurCount, setBlurCount] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setFocusCount((count) => count + 1);

      return () => {
        setBlurCount((count) => count + 1);
      };
    }, []),
  );

  const horizontalPadding = width < 360 ? 16 : width >= 768 ? 32 : 20;

  return (
    <FlatList
      style={[styles.list, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.content,
        { paddingHorizontal: horizontalPadding },
      ]}
      data={activities}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <ActivityRow
          activity={item}
          onPress={() =>
            router.push({ pathname: "/activity/[id]", params: { id: item.id } })
          }
        />
      )}
      ItemSeparatorComponent={ActivitySeparator}
      ListHeaderComponent={
        <Text style={[styles.focusHint, { color: colors.textMuted }]}>
          聚焦 {focusCount} 次 · 失焦 {blurCount} 次
        </Text>
      }
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
    width: "100%",
    maxWidth: 640,
    alignSelf: "center",
  },
  content: {
    paddingTop: 16,
    paddingBottom: 32,
  },
  focusHint: {
    marginBottom: 12,
    fontSize: 12,
  },
  separator: {
    height: 10,
  },
});

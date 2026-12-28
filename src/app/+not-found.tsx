import { usePathname, useRouter } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/theme";

export default function NotFoundScreen() {
  const pathname = usePathname();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { colors } = useAppTheme();

  const horizontalPadding = width < 360 ? 16 : width >= 768 ? 32 : 20;
  const canGoBack = router.canGoBack();

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={["top", "bottom"]}
    >
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingHorizontal: horizontalPadding },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.code, { color: colors.primary }]}>404</Text>
        <Text style={[styles.title, { color: colors.textPrimary }]}>
          页面不存在
        </Text>
        <Text style={[styles.message, { color: colors.textSecondary }]}>
          找不到这个路径：
        </Text>

        <View style={[styles.pathBox, { backgroundColor: colors.surface }]}>
          <Text
            style={[styles.path, { color: colors.textPrimary }]}
            numberOfLines={2}
          >
            {pathname}
          </Text>
        </View>

        <View style={styles.actions}>
          {canGoBack ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => router.back()}
              style={({ pressed }) => [
                styles.button,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <Text style={[styles.buttonText, { color: colors.textPrimary }]}>
                返回上一页
              </Text>
            </Pressable>
          ) : null}

          <Pressable
            accessibilityRole="button"
            onPress={() => router.replace("/")}
            style={({ pressed }) => [
              styles.button,
              {
                backgroundColor: colors.primary,
                borderColor: colors.primary,
                opacity: pressed ? 0.75 : 1,
              },
            ]}
          >
            <Text style={[styles.buttonText, { color: colors.textOnPrimary }]}>
              回到首页
            </Text>
          </Pressable>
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
    flexGrow: 1,
    justifyContent: "center",
    gap: 12,
    paddingTop: 24,
    paddingBottom: 40,
  },
  code: {
    fontSize: 72,
    fontWeight: "800",
    lineHeight: 80,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
  },
  message: {
    marginTop: 4,
    fontSize: 14,
  },
  pathBox: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
  },
  path: {
    fontSize: 14,
  },
  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 8,
  },
  button: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 120,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderRadius: 999,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: "600",
  },
});

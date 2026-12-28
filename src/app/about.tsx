import Constants from "expo-constants";
import { useRouter } from "expo-router";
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

export default function AboutScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { colors } = useAppTheme();

  const horizontalPadding = width < 360 ? 16 : width >= 768 ? 32 : 20;
  const appName = Constants.expoConfig?.name ?? "rn-journey";
  const appVersion = Constants.expoConfig?.version ?? "1.0.0";

  const handleClose = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/profile");
    }
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={["bottom"]}
    >
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingHorizontal: horizontalPadding },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.card, { backgroundColor: colors.surface }]}>
          <Text style={[styles.eyebrow, { color: colors.primary }]}>ABOUT</Text>
          <Text style={[styles.title, { color: colors.textPrimary }]}>
            {appName}
          </Text>
          <Text style={[styles.description, { color: colors.textSecondary }]}>
            这是一个 React Native 学习项目，用来练习组件、主题、路由和导航。
          </Text>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.metaRow}>
            <Text style={[styles.metaLabel, { color: colors.textMuted }]}>
              版本
            </Text>
            <Text style={[styles.metaValue, { color: colors.textPrimary }]}>
              {appVersion}
            </Text>
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: colors.surface }]}>
          <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>
            为什么是弹窗
          </Text>
          <Text style={[styles.description, { color: colors.textSecondary }]}>
            这个页面位于根 Stack，通过 presentation="modal"
            打开。它会盖住底部 Tab 栏，关闭后回到“我的”页面。
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={handleClose}
          style={({ pressed }) => [
            styles.closeButton,
            { backgroundColor: colors.primary, opacity: pressed ? 0.75 : 1 },
          ]}
        >
          <Text style={[styles.closeButtonText, { color: colors.textOnPrimary }]}>
            关闭
          </Text>
        </Pressable>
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
    gap: 16,
    paddingTop: 20,
    paddingBottom: 24,
  },
  card: {
    gap: 12,
    padding: 20,
    borderRadius: 16,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  metaLabel: {
    fontSize: 13,
  },
  metaValue: {
    fontSize: 14,
    fontWeight: "500",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  closeButton: {
    alignItems: "center",
    marginTop: 4,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 999,
  },
  closeButtonText: {
    fontSize: 15,
    fontWeight: "600",
  },
});

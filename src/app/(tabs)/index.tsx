import { Link, useRouter } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { user } from "@/data/mock";
import { useAppTheme } from "@/theme";

export default function HomeScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { colors } = useAppTheme();

  const horizontalPadding = width < 360 ? 16 : width >= 768 ? 32 : 20;

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingHorizontal: horizontalPadding },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, { color: colors.textPrimary }]}>首页</Text>
        <Text style={[styles.greeting, { color: colors.textSecondary }]}>
          你好，{user.name} 👋
        </Text>

        <View style={[styles.card, { backgroundColor: colors.surface }]}>
          <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>
            第二周：路由与导航
          </Text>
          <Text style={[styles.cardText, { color: colors.textSecondary }]}>
            现在已经拆成首页、活动、我的三个 Tab，并把活动列表和详情放进了嵌套
            Stack。
          </Text>
        </View>

        <View style={[styles.card, { backgroundColor: colors.surface }]}>
          <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>
            导航练习
          </Text>
          <Text style={[styles.cardText, { color: colors.textSecondary }]}>
            用下面的入口观察 Link 和 router.navigate 的跳转结果。
          </Text>

          <View style={styles.navList}>
            <Link href="/activity" asChild>
              <Pressable
                accessibilityRole="button"
                style={StyleSheet.flatten([
                  styles.navRow,
                  { borderColor: colors.border },
                ])}
              >
                <Text style={[styles.navLabel, { color: colors.primary }]}>
                  Link → 最近活动
                </Text>
                <Text style={[styles.navArrow, { color: colors.textMuted }]}>
                  ›
                </Text>
              </Pressable>
            </Link>

            <Link
              href={{ pathname: "/activity/[id]", params: { id: "a_003" } }}
              asChild
            >
              <Pressable
                accessibilityRole="button"
                style={StyleSheet.flatten([
                  styles.navRow,
                  { borderColor: colors.border },
                ])}
              >
                <Text style={[styles.navLabel, { color: colors.primary }]}>
                  Link → 活动 a_003
                </Text>
                <Text style={[styles.navArrow, { color: colors.textMuted }]}>
                  ›
                </Text>
              </Pressable>
            </Link>

            <Pressable
              accessibilityRole="button"
              onPress={() => router.navigate("/profile")}
              style={({ pressed }) => [
                styles.navRow,
                { borderColor: colors.border },
                pressed && styles.navRowPressed,
              ]}
            >
              <Text style={[styles.navLabel, { color: colors.primary }]}>
                router.navigate → 我的
              </Text>
              <Text style={[styles.navArrow, { color: colors.textMuted }]}>
                ›
              </Text>
            </Pressable>
          </View>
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
    gap: 16,
    paddingTop: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
  },
  greeting: {
    marginBottom: 4,
    fontSize: 15,
  },
  card: {
    gap: 8,
    padding: 16,
    borderRadius: 16,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "600",
  },
  cardText: {
    fontSize: 14,
    lineHeight: 20,
  },
  navList: {
    gap: 8,
  },
  navRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderRadius: 12,
  },
  navRowPressed: {
    opacity: 0.7,
  },
  navLabel: {
    fontSize: 14,
    fontWeight: "500",
  },
  navArrow: {
    fontSize: 20,
  },
});

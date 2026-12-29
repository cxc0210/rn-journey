import { Image } from "expo-image";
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

import { useAuthStore } from "@/store/auth";
import { useAppTheme } from "@/theme";

export default function AccountScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { colors } = useAppTheme();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const horizontalPadding = width < 360 ? 16 : width >= 768 ? 32 : 20;

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      // logout 内部会清理内存状态，失败时也由路由守卫处理
    }
  };

  if (!user) {
    return (
      <View style={[styles.fallback, { backgroundColor: colors.background }]}>
        <Text style={[styles.fallbackText, { color: colors.textSecondary }]}>
          账号信息不可用
        </Text>
      </View>
    );
  }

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
        <View style={[styles.profileCard, { backgroundColor: colors.surface }]}>
          <Image
            source={{ uri: user.image }}
            style={[
              styles.avatar,
              {
                backgroundColor: colors.avatarBackground,
                borderColor: colors.avatarBorder,
              },
            ]}
            contentFit="cover"
            transition={150}
          />
          <Text style={[styles.name, { color: colors.textPrimary }]}>
            {user.firstName} {user.lastName}
          </Text>
          <Text style={[styles.username, { color: colors.textSecondary }]}>
            @{user.username}
          </Text>
          <Text style={[styles.email, { color: colors.textSecondary }]}>
            {user.email}
          </Text>
        </View>

        <View style={[styles.actionCard, { backgroundColor: colors.surface }]}>
          <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>
            账号操作
          </Text>
          <Text style={[styles.cardText, { color: colors.textSecondary }]}>
            这是一个受保护页面。退出登录会清除本机保存的 token。
          </Text>

          <Pressable
            accessibilityRole="button"
            onPress={() => router.replace("/profile")}
            style={({ pressed }) => [
              styles.secondaryButton,
              {
                backgroundColor: colors.secondaryButtonBackground,
                borderColor: colors.secondaryButtonBorder,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
          >
            <Text
              style={[
                styles.secondaryButtonText,
                { color: colors.secondaryButtonText },
              ]}
            >
              返回我的
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={() => {
              void handleLogout();
            }}
            style={({ pressed }) => [
              styles.logoutButton,
              {
                backgroundColor: colors.surface,
                borderColor: colors.danger,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
          >
            <Text style={[styles.logoutButtonText, { color: colors.danger }]}>
              退出登录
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
    gap: 16,
    paddingTop: 20,
    paddingBottom: 40,
  },
  profileCard: {
    alignItems: "center",
    gap: 6,
    padding: 24,
    borderRadius: 20,
  },
  avatar: {
    width: 96,
    height: 96,
    marginBottom: 8,
    borderWidth: 4,
    borderRadius: 48,
  },
  name: {
    fontSize: 22,
    fontWeight: "700",
  },
  username: {
    fontSize: 15,
  },
  email: {
    fontSize: 14,
  },
  actionCard: {
    gap: 14,
    padding: 18,
    borderRadius: 20,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "600",
  },
  cardText: {
    fontSize: 14,
    lineHeight: 20,
  },
  secondaryButton: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 46,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderWidth: 1,
    borderRadius: 999,
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: "600",
  },
  logoutButton: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 46,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderWidth: 1,
    borderRadius: 999,
  },
  logoutButtonText: {
    fontSize: 15,
    fontWeight: "600",
  },
  fallback: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  fallbackText: {
    fontSize: 14,
    textAlign: "center",
  },
});

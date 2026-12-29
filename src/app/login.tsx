import { useMutation } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useForm } from "react-hook-form";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { z } from "zod";

import { ApiError } from "@/api/client";
import { FormField } from "@/components/FormField";
import { useAuthStore } from "@/store/auth";
import { useAppTheme } from "@/theme";

const loginSchema = z.object({
  username: z.string().trim().min(3, "用户名至少 3 个字符"),
  password: z.string().min(6, "密码至少 6 位"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { colors } = useAppTheme();
  const authStatus = useAuthStore((state) => state.status);
  const authError = useAuthStore((state) => state.authError);
  const canRetryRestore = useAuthStore((state) => state.canRetryRestore);
  const restoreSession = useAuthStore((state) => state.restoreSession);
  const login = useAuthStore((state) => state.login);

  const horizontalPadding = width < 360 ? 16 : width >= 768 ? 32 : 20;

  const {
    control,
    handleSubmit,
    setFocus,
    setValue,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
    mode: "onTouched",
  });

  const mutation = useMutation({
    mutationFn: (values: LoginFormValues) =>
      login(values.username, values.password),
  });

  const onSubmit = (values: LoginFormValues) => {
    mutation.mutate(values);
  };

  const fillDemoCredentials = () => {
    setValue("username", "emilys", {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("password", "emilyspass", {
      shouldDirty: true,
      shouldValidate: true,
    });
    mutation.reset();
  };

  const serverErrorMessage =
    mutation.error instanceof ApiError && mutation.error.status === 400
      ? "用户名或密码错误。"
      : mutation.error instanceof Error
        ? mutation.error.message
        : "登录失败，请稍后重试";

  const isBusy = mutation.isPending || authStatus === "restoring";

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={["bottom"]}
    >
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.content,
            { paddingHorizontal: horizontalPadding },
          ]}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.intro}>
            <Text style={[styles.title, { color: colors.textPrimary }]}>
              欢迎回来
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              登录 rn-journey，继续你的学习记录。
            </Text>
          </View>

          {authStatus === "restoring" ? (
            <View style={styles.restoringBanner}>
              <ActivityIndicator size="small" color={colors.primary} />
              <Text
                style={[styles.restoringText, { color: colors.textSecondary }]}
              >
                正在恢复登录状态...
              </Text>
            </View>
          ) : authError ? (
            <View
              style={[
                styles.errorBanner,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.danger,
                },
              ]}
            >
              <Text style={[styles.errorBannerText, { color: colors.danger }]}>
                {authError}
              </Text>
              {canRetryRestore ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    void restoreSession();
                  }}
                  style={({ pressed }) => [
                    styles.retryButton,
                    {
                      borderColor: colors.danger,
                      opacity: pressed ? 0.7 : 1,
                    },
                  ]}
                >
                  <Text
                    style={[styles.retryButtonText, { color: colors.danger }]}
                  >
                    重试恢复会话
                  </Text>
                </Pressable>
              ) : null}
            </View>
          ) : null}

          <View style={[styles.card, { backgroundColor: colors.surface }]}>
            <View style={styles.fields}>
              <FormField
                control={control}
                name="username"
                label="用户名"
                placeholder="请输入用户名"
                error={errors.username?.message}
                editable={!isBusy}
                autoComplete="username"
                textContentType="username"
                returnKeyType="next"
                onSubmitEditing={() => setFocus("password")}
              />

              <FormField
                control={control}
                name="password"
                label="密码"
                placeholder="请输入密码"
                error={errors.password?.message}
                isPassword
                editable={!isBusy}
                autoComplete="password"
                textContentType="password"
                returnKeyType="done"
                onSubmitEditing={() => {
                  void handleSubmit(onSubmit)();
                }}
              />
            </View>

            {mutation.isError ? (
              <Text style={[styles.formError, { color: colors.danger }]}>
                {serverErrorMessage}
              </Text>
            ) : null}

            <Pressable
              accessibilityRole="button"
              accessibilityState={{ disabled: isBusy }}
              disabled={isBusy}
              onPress={() => {
                void handleSubmit(onSubmit)();
              }}
              style={({ pressed }) => [
                styles.submitButton,
                {
                  backgroundColor: colors.primary,
                  opacity: isBusy ? 0.65 : pressed ? 0.75 : 1,
                },
              ]}
            >
              {mutation.isPending ? (
                <ActivityIndicator color={colors.textOnPrimary} />
              ) : (
                <Text
                  style={[
                    styles.submitButtonText,
                    { color: colors.textOnPrimary },
                  ]}
                >
                  登录
                </Text>
              )}
            </Pressable>

            <Pressable
              accessibilityRole="button"
              disabled={isBusy}
              onPress={fillDemoCredentials}
              style={({ pressed }) => [
                styles.demoButton,
                { opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <Text style={[styles.demoButtonText, { color: colors.primary }]}>
                使用演示账号
              </Text>
            </Pressable>
          </View>

          <View style={styles.footerRow}>
            <Text style={[styles.footerText, { color: colors.textSecondary }]}>
              还没有账号？
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push("/register")}
            >
              <Text style={[styles.footerLink, { color: colors.primary }]}>
                去注册
              </Text>
            </Pressable>
          </View>

          <Text style={[styles.hint, { color: colors.textSecondary }]}>
            演示账号：emilys / emilyspass
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    flex: 1,
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
  },
  content: {
    gap: 20,
    paddingTop: 28,
    paddingBottom: 40,
  },
  intro: {
    gap: 6,
  },
  restoringBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 4,
  },
  restoringText: {
    fontSize: 13,
  },
  errorBanner: {
    gap: 10,
    padding: 14,
    borderWidth: 1,
    borderRadius: 16,
  },
  errorBannerText: {
    fontSize: 13,
    lineHeight: 19,
  },
  retryButton: {
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderRadius: 999,
  },
  retryButtonText: {
    fontSize: 13,
    fontWeight: "600",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  card: {
    gap: 16,
    padding: 18,
    borderRadius: 20,
  },
  fields: {
    gap: 14,
  },
  submitButton: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 46,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 999,
  },
  submitButtonText: {
    fontSize: 15,
    fontWeight: "600",
  },
  formError: {
    fontSize: 13,
    lineHeight: 18,
  },
  demoButton: {
    alignItems: "center",
    paddingVertical: 2,
  },
  demoButtonText: {
    fontSize: 13,
    fontWeight: "600",
  },
  footerRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },
  footerText: {
    fontSize: 13,
  },
  footerLink: {
    fontSize: 13,
    fontWeight: "600",
  },
  hint: {
    textAlign: "center",
    fontSize: 12,
  },
});

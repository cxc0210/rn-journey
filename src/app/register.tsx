import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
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

import { registerMock } from "@/api/auth";
import { FormField } from "@/components/FormField";
import { useAppTheme } from "@/theme";

const registerSchema = z
  .object({
    username: z.string().trim().min(3, "用户名至少 3 个字符"),
    email: z.string().trim().email("请输入正确的邮箱地址"),
    password: z.string().min(6, "密码至少 6 位"),
    confirmPassword: z.string().min(1, "请再次输入密码"),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "两次输入的密码不一致",
    path: ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { colors } = useAppTheme();

  const horizontalPadding = width < 360 ? 16 : width >= 768 ? 32 : 20;

  const {
    control,
    handleSubmit,
    reset,
    setFocus,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onTouched",
  });

  const mutation = useMutation({
    mutationFn: (values: RegisterFormValues) =>
      registerMock({
        username: values.username,
        email: values.email,
        password: values.password,
      }),
  });

  const onSubmit = (values: RegisterFormValues) => {
    mutation.mutate(values);
  };

  const fillDemoData = () => {
    setValue("username", "newuser", {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("email", "newuser@example.com", {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("password", "test1234", {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("confirmPassword", "test1234", {
      shouldDirty: true,
      shouldValidate: true,
    });
    mutation.reset();
  };

  const handleReset = () => {
    mutation.reset();
    reset();
  };

  const handleBackToLogin = () => {
    router.navigate("/login");
  };

  if (mutation.isSuccess) {
    return (
      <SafeAreaView
        style={[styles.safeArea, { backgroundColor: colors.background }]}
        edges={["bottom"]}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.successContent,
            { paddingHorizontal: horizontalPadding },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={[styles.card, { backgroundColor: colors.surface }]}>
            <Text style={[styles.successTitle, { color: colors.textPrimary }]}>
              注册演示完成
            </Text>
            <Text style={[styles.successText, { color: colors.textSecondary }]}>
              演示用户名：{mutation.variables?.username ?? ""}
            </Text>
            <Text style={[styles.successHint, { color: colors.textMuted }]}>
              当前注册接口是 mock，不会创建可登录账号。真实注册会在 Week 7
              接入后端。
            </Text>

            <Pressable
              accessibilityRole="button"
              onPress={handleBackToLogin}
              style={({ pressed }) => [
                styles.submitButton,
                {
                  backgroundColor: colors.primary,
                  opacity: pressed ? 0.75 : 1,
                },
              ]}
            >
              <Text
                style={[
                  styles.submitButtonText,
                  { color: colors.textOnPrimary },
                ]}
              >
                返回登录
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              onPress={handleReset}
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
                重新填写
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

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
              创建账号
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              填写信息完成注册校验，当前为演示注册。
            </Text>
          </View>

          <View style={[styles.card, { backgroundColor: colors.surface }]}>
            <View style={styles.fields}>
              <FormField
                control={control}
                name="username"
                label="用户名"
                placeholder="请输入用户名"
                error={errors.username?.message}
                editable={!mutation.isPending}
                autoComplete="username"
                textContentType="username"
                returnKeyType="next"
                onSubmitEditing={() => setFocus("email")}
              />

              <FormField
                control={control}
                name="email"
                label="邮箱"
                placeholder="请输入邮箱"
                error={errors.email?.message}
                editable={!mutation.isPending}
                keyboardType="email-address"
                autoComplete="email"
                textContentType="emailAddress"
                returnKeyType="next"
                onSubmitEditing={() => setFocus("password")}
              />

              <FormField
                control={control}
                name="password"
                label="密码"
                placeholder="至少 6 位"
                error={errors.password?.message}
                isPassword
                editable={!mutation.isPending}
                autoComplete="new-password"
                textContentType="newPassword"
                returnKeyType="next"
                onSubmitEditing={() => setFocus("confirmPassword")}
              />

              <FormField
                control={control}
                name="confirmPassword"
                label="确认密码"
                placeholder="请再次输入密码"
                error={errors.confirmPassword?.message}
                isPassword
                editable={!mutation.isPending}
                autoComplete="off"
                textContentType="none"
                returnKeyType="done"
                onSubmitEditing={() => {
                  void handleSubmit(onSubmit)();
                }}
              />
            </View>

            {mutation.isError ? (
              <Text style={[styles.formError, { color: colors.danger }]}>
                {mutation.error instanceof Error
                  ? mutation.error.message
                  : "注册失败，请稍后重试"}
              </Text>
            ) : null}

            <Pressable
              accessibilityRole="button"
              accessibilityState={{ disabled: mutation.isPending }}
              disabled={mutation.isPending}
              onPress={() => {
                void handleSubmit(onSubmit)();
              }}
              style={({ pressed }) => [
                styles.submitButton,
                {
                  backgroundColor: colors.primary,
                  opacity: mutation.isPending ? 0.65 : pressed ? 0.75 : 1,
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
                  注册
                </Text>
              )}
            </Pressable>

            <Pressable
              accessibilityRole="button"
              disabled={mutation.isPending}
              onPress={fillDemoData}
              style={({ pressed }) => [
                styles.demoButton,
                { opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <Text style={[styles.demoButtonText, { color: colors.primary }]}>
                填入演示数据
              </Text>
            </Pressable>
          </View>

          <View style={styles.footerRow}>
            <Text style={[styles.footerText, { color: colors.textSecondary }]}>
              已有账号？
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={handleBackToLogin}
            >
              <Text style={[styles.footerLink, { color: colors.primary }]}>
                去登录
              </Text>
            </Pressable>
          </View>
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
  successContent: {
    flexGrow: 1,
    justifyContent: "center",
  },
  intro: {
    gap: 6,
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
  successTitle: {
    fontSize: 22,
    fontWeight: "700",
  },
  successText: {
    fontSize: 14,
  },
  successHint: {
    fontSize: 12,
    lineHeight: 18,
  },
});

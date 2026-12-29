import { useState } from "react";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from "react-native";

import { useAppTheme } from "@/theme";

interface FormFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: Path<TFieldValues>;
  label: string;
  placeholder?: string;
  error?: string;
  isPassword?: boolean;
  editable?: boolean;
  autoCapitalize?: TextInputProps["autoCapitalize"];
  autoCorrect?: boolean;
  autoComplete?: TextInputProps["autoComplete"];
  textContentType?: TextInputProps["textContentType"];
  keyboardType?: TextInputProps["keyboardType"];
  returnKeyType?: TextInputProps["returnKeyType"];
  onSubmitEditing?: TextInputProps["onSubmitEditing"];
}

export function FormField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  error,
  isPassword = false,
  editable = true,
  autoCapitalize = "none",
  autoCorrect = false,
  autoComplete,
  textContentType,
  keyboardType,
  returnKeyType,
  onSubmitEditing,
}: FormFieldProps<TFieldValues>) {
  const { colors } = useAppTheme();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.textPrimary }]}>{label}</Text>

      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <View
            style={[
              styles.inputShell,
              {
                backgroundColor: colors.inputBackground,
                borderColor: error ? colors.danger : colors.inputBorder,
              },
            ]}
          >
            <TextInput
              ref={field.ref}
              value={String(field.value ?? "")}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              placeholder={placeholder}
              placeholderTextColor={colors.textMuted}
              style={[styles.input, { color: colors.textPrimary }]}
              secureTextEntry={isPassword && !showPassword}
              editable={editable}
              autoCapitalize={autoCapitalize}
              autoCorrect={autoCorrect}
              autoComplete={autoComplete}
              textContentType={textContentType}
              keyboardType={keyboardType}
              returnKeyType={returnKeyType}
              onSubmitEditing={onSubmitEditing}
              selectionColor={colors.primary}
            />

            {isPassword ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={showPassword ? "隐藏密码" : "显示密码"}
                disabled={!editable}
                hitSlop={8}
                onPress={() => setShowPassword((visible) => !visible)}
                style={styles.toggleButton}
              >
                <Text style={[styles.toggleText, { color: colors.primary }]}>
                  {showPassword ? "隐藏" : "显示"}
                </Text>
              </Pressable>
            ) : null}
          </View>
        )}
      />

      {error ? (
        <Text style={[styles.errorText, { color: colors.danger }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
  },
  inputShell: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    borderWidth: 1,
    borderRadius: 14,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
  },
  toggleButton: {
    paddingLeft: 10,
    paddingVertical: 12,
  },
  toggleText: {
    fontSize: 13,
    fontWeight: "600",
  },
  errorText: {
    fontSize: 12,
    lineHeight: 16,
  },
});

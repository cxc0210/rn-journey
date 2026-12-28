import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";

import { Avatar } from "@/components/Avatar";
import { useAppTheme } from "@/theme";
import type { UserProfile } from "@/types";

interface ProfileHeaderProps {
  user: UserProfile;
}

export function ProfileHeader({ user }: ProfileHeaderProps) {
  const { width } = useWindowDimensions();
  const { colors, isDark } = useAppTheme();

  const [profileName, setProfileName] = useState(user.name);
  const [draftName, setDraftName] = useState(user.name);
  const [isEditing, setIsEditing] = useState(false);

  const avatarSize = width >= 768 ? 112 : 96;
  const isSaveDisabled = draftName.trim().length === 0;

  const handleStartEdit = () => {
    setDraftName(profileName);
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setDraftName(profileName);
    setIsEditing(false);
  };

  const handleSaveName = () => {
    const nextName = draftName.trim();
    if (!nextName) {
      return;
    }
    setProfileName(nextName);
    setIsEditing(false);
  };

  return (
    <View style={styles.header}>
      <Avatar source={user.avatar} size={avatarSize} />

      {isEditing ? (
        <TextInput
          style={[
            styles.nameInput,
            {
              backgroundColor: colors.inputBackground,
              borderColor: colors.inputBorder,
              color: colors.textPrimary,
            },
          ]}
          value={draftName}
          onChangeText={setDraftName}
          autoFocus
          maxLength={20}
          returnKeyType="done"
          onSubmitEditing={handleSaveName}
          accessibilityLabel="昵称"
          keyboardAppearance={isDark ? "dark" : "light"}
          selectionColor={colors.primary}
        />
      ) : (
        <Text style={[styles.name, { color: colors.textPrimary }]}>
          {profileName}
        </Text>
      )}

      {isEditing && isSaveDisabled ? (
        <Text style={[styles.nameError, { color: colors.danger }]}>
          昵称不能为空
        </Text>
      ) : null}

      <Text style={[styles.bio, { color: colors.textSecondary }]}>
        {user.bio ?? "还没有填写简介"}
      </Text>

      {isEditing ? (
        <View style={styles.editActions}>
          <Pressable
            accessibilityRole="button"
            onPress={handleCancelEdit}
            style={({ pressed }) => [
              styles.secondaryButton,
              {
                backgroundColor: colors.secondaryButtonBackground,
                borderColor: colors.secondaryButtonBorder,
              },
              pressed && { backgroundColor: colors.secondaryButtonPressed },
            ]}
          >
            <Text
              style={[
                styles.secondaryButtonText,
                { color: colors.secondaryButtonText },
              ]}
            >
              取消
            </Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            disabled={isSaveDisabled}
            onPress={handleSaveName}
            style={({ pressed }) => [
              styles.editButton,
              { backgroundColor: colors.primary },
              isSaveDisabled && styles.buttonDisabled,
              pressed && !isSaveDisabled && styles.editButtonPressed,
            ]}
          >
            <Text style={[styles.editButtonText, { color: colors.textOnPrimary }]}>
              保存
            </Text>
          </Pressable>
        </View>
      ) : (
        <Pressable
          accessibilityRole="button"
          onPress={handleStartEdit}
          style={({ pressed }) => [
            styles.editButton,
            { backgroundColor: colors.primary },
            pressed && styles.editButtonPressed,
          ]}
        >
          <Text style={[styles.editButtonText, { color: colors.textOnPrimary }]}>
            编辑资料
          </Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    gap: 8,
  },
  name: {
    marginTop: 4,
    fontSize: 24,
    fontWeight: "700",
  },
  nameInput: {
    width: 240,
    marginTop: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderRadius: 12,
    fontSize: 20,
    fontWeight: "600",
    textAlign: "center",
  },
  nameError: {
    fontSize: 12,
  },
  bio: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
  editButton: {
    marginTop: 8,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 999,
  },
  editButtonPressed: {
    opacity: 0.75,
  },
  editButtonText: {
    fontSize: 15,
    fontWeight: "600",
  },
  buttonDisabled: {
    opacity: 0.45,
  },
  editActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
  },
  secondaryButton: {
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: "600",
  },
});

import { useEffect, useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";

import { Avatar } from "@/components/Avatar";
import { useAvatarPicker } from "@/hooks/useAvatarPicker";
import {
  clearAvatar,
  loadAvatarUri,
  saveAvatar,
} from "@/services/avatarStorage";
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
  const [avatarUri, setAvatarUri] = useState<string | null>(null);

  const { pickFromLibrary, pickFromCamera } = useAvatarPicker();

  const avatarSize = width >= 768 ? 112 : 96;
  const isSaveDisabled = draftName.trim().length === 0;
  const avatarSource = avatarUri ? { uri: avatarUri } : user.avatar;

  useEffect(() => {
    let cancelled = false;

    void loadAvatarUri()
      .then((uri) => {
        if (!cancelled && uri) {
          setAvatarUri(uri);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  const handlePickAvatar = async (source: "library" | "camera") => {
    const uri =
      source === "camera" ? await pickFromCamera() : await pickFromLibrary();

    if (!uri) {
      return;
    }

    try {
      const savedUri = await saveAvatar(uri);
      setAvatarUri(savedUri);
    } catch {
      Alert.alert("保存头像失败", "请稍后重试。");
    }
  };

  const showAvatarOptions = () => {
    Alert.alert("更换头像", "选择图片来源", [
      {
        text: "从相册选择",
        onPress: () => {
          void handlePickAvatar("library");
        },
      },
      {
        text: "拍照",
        onPress: () => {
          void handlePickAvatar("camera");
        },
      },
      { text: "取消", style: "cancel" },
    ]);
  };

  const handleResetAvatar = async () => {
    try {
      await clearAvatar();
      setAvatarUri(null);
    } catch {
      Alert.alert("恢复默认头像失败", "请稍后重试。");
    }
  };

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
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="更换头像"
        accessibilityHint="从相册选择或拍照设置头像"
        onPress={showAvatarOptions}
        style={({ pressed }) => [
          styles.avatarButton,
          { width: avatarSize, height: avatarSize },
          pressed && styles.avatarButtonPressed,
        ]}
      >
        <Avatar source={avatarSource} size={avatarSize} />
        <View
          style={[
            styles.avatarCameraBadge,
            {
              backgroundColor: colors.primary,
              borderColor: colors.background,
            },
          ]}
        >
          <Text style={styles.avatarCameraText}>📷</Text>
        </View>
      </Pressable>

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

      {avatarUri ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            void handleResetAvatar();
          }}
          style={({ pressed }) => [
            styles.resetAvatarButton,
            pressed && styles.avatarButtonPressed,
          ]}
        >
          <Text
            style={[styles.resetAvatarText, { color: colors.textSecondary }]}
          >
            恢复默认头像
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    gap: 8,
  },
  avatarButton: {
    alignItems: "center",
    justifyContent: "center",
  },
  avatarButtonPressed: {
    opacity: 0.75,
  },
  avatarCameraBadge: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderRadius: 17,
  },
  avatarCameraText: {
    fontSize: 15,
  },
  resetAvatarButton: {
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  resetAvatarText: {
    fontSize: 12,
    textDecorationLine: "underline",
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

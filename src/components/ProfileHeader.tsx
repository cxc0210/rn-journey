import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { Avatar } from "@/components/Avatar";
import type { UserProfile } from "@/types";

interface ProfileHeaderProps {
  user: UserProfile;
}

export function ProfileHeader({ user }: ProfileHeaderProps) {
  const [profileName, setProfileName] = useState(user.name);
  const [draftName, setDraftName] = useState(user.name);
  const [isEditing, setIsEditing] = useState(false);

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
      <Avatar source={user.avatar} />

      {isEditing ? (
        <TextInput
          style={styles.nameInput}
          value={draftName}
          onChangeText={setDraftName}
          autoFocus
          maxLength={20}
          returnKeyType="done"
          onSubmitEditing={handleSaveName}
          accessibilityLabel="昵称"
        />
      ) : (
        <Text style={styles.name}>{profileName}</Text>
      )}

      {isEditing && isSaveDisabled ? (
        <Text style={styles.nameError}>昵称不能为空</Text>
      ) : null}

      <Text style={styles.bio}>{user.bio ?? "还没有填写简介"}</Text>

      {isEditing ? (
        <View style={styles.editActions}>
          <Pressable
            accessibilityRole="button"
            onPress={handleCancelEdit}
            style={({ pressed }) => [
              styles.secondaryButton,
              pressed && styles.secondaryButtonPressed,
            ]}
          >
            <Text style={styles.secondaryButtonText}>取消</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            disabled={isSaveDisabled}
            onPress={handleSaveName}
            style={({ pressed }) => [
              styles.editButton,
              isSaveDisabled && styles.buttonDisabled,
              pressed && !isSaveDisabled && styles.editButtonPressed,
            ]}
          >
            <Text style={styles.editButtonText}>保存</Text>
          </Pressable>
        </View>
      ) : (
        <Pressable
          accessibilityRole="button"
          onPress={handleStartEdit}
          style={({ pressed }) => [
            styles.editButton,
            pressed && styles.editButtonPressed,
          ]}
        >
          <Text style={styles.editButtonText}>编辑资料</Text>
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
    color: "#111827",
  },
  nameInput: {
    width: 240,
    marginTop: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    fontSize: 20,
    fontWeight: "600",
    color: "#111827",
    textAlign: "center",
  },
  nameError: {
    fontSize: 12,
    color: "#DC2626",
  },
  bio: {
    fontSize: 14,
    lineHeight: 20,
    color: "#6B7280",
    textAlign: "center",
  },
  editButton: {
    marginTop: 8,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: "#2563EB",
  },
  editButtonPressed: {
    opacity: 0.75,
  },
  editButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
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
    borderColor: "#D1D5DB",
    backgroundColor: "#FFFFFF",
  },
  secondaryButtonPressed: {
    backgroundColor: "#F3F4F6",
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#374151",
  },
});

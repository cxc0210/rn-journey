import * as ImagePicker from "expo-image-picker";
import { Alert, Linking } from "react-native";

type AvatarPickerSource = "library" | "camera";

const PICKER_OPTIONS: ImagePicker.ImagePickerOptions = {
  mediaTypes: "images",
  allowsEditing: true,
  aspect: [1, 1],
  quality: 0.8,
};

export function useAvatarPicker() {
  const showPermissionAlert = (
    source: AvatarPickerSource,
    canAskAgain: boolean,
  ) => {
    const subject = source === "camera" ? "相机" : "相册";
    const action =
      source === "camera" ? "使用相机拍摄头像" : "访问相册选择头像";
    const title = `需要${subject}权限`;

    if (canAskAgain) {
      Alert.alert(title, `请允许${action}。`);
      return;
    }

    Alert.alert(title, `请在系统设置中允许 rn-journey ${action}。`, [
      { text: "取消", style: "cancel" },
      {
        text: "去设置",
        onPress: () => {
          void Linking.openSettings();
        },
      },
    ]);
  };

  const pickImage = async (
    source: AvatarPickerSource,
  ): Promise<string | null> => {
    try {
      const permission =
        source === "camera"
          ? await ImagePicker.requestCameraPermissionsAsync()
          : await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        showPermissionAlert(source, permission.canAskAgain);
        return null;
      }

      const result =
        source === "camera"
          ? await ImagePicker.launchCameraAsync(PICKER_OPTIONS)
          : await ImagePicker.launchImageLibraryAsync(PICKER_OPTIONS);

      if (result.canceled) {
        return null;
      }

      return result.assets[0]?.uri ?? null;
    } catch {
      Alert.alert(
        source === "camera" ? "无法打开相机" : "选择头像失败",
        source === "camera"
          ? "当前设备可能没有可用相机。"
          : "请稍后重试。",
      );
      return null;
    }
  };

  return {
    pickFromLibrary: () => pickImage("library"),
    pickFromCamera: () => pickImage("camera"),
  };
}

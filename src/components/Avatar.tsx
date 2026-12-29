import { Image, type ImageSource } from "expo-image";
import type { ImageSourcePropType } from "react-native";
import { StyleSheet } from "react-native";

import { useAppTheme } from "@/theme";

interface AvatarProps {
  source: ImageSourcePropType;
  size?: number;
}

export function Avatar({ source, size = 96 }: AvatarProps) {
  const { colors } = useAppTheme();

  return (
    <Image
      source={source as ImageSource | number}
      style={[
        styles.avatar,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderColor: colors.avatarBorder,
          backgroundColor: colors.avatarBackground,
        },
      ]}
      contentFit="cover"
      transition={150}
    />
  );
}

const styles = StyleSheet.create({
  avatar: {
    borderWidth: 3,
  },
});

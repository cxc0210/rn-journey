import { Image, StyleSheet } from "react-native";
import type { ImageSourcePropType } from "react-native";

import { useAppTheme } from "@/theme";

interface AvatarProps {
  source: ImageSourcePropType;
  size?: number;
}

export function Avatar({ source, size = 96 }: AvatarProps) {
  const { colors } = useAppTheme();

  return (
    <Image
      source={source}
      resizeMode="cover"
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
    />
  );
}

const styles = StyleSheet.create({
  avatar: {
    borderWidth: 3,
  },
});

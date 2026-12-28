import { Image, StyleSheet } from "react-native";
import type { ImageSourcePropType } from "react-native";

interface AvatarProps {
  source: ImageSourcePropType;
  size?: number;
}

export function Avatar({ source, size = 96 }: AvatarProps) {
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
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  avatar: {
    borderWidth: 3,
    borderColor: "#FFFFFF",
    backgroundColor: "#E5E7EB",
  },
});

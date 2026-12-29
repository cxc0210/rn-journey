import * as Haptics from "expo-haptics";
import { Pressable, StyleSheet, Text } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { useAppTheme } from "@/theme";

interface FavoriteButtonProps {
  isFavorite: boolean;
  onPress: () => void;
}

export function FavoriteButton({
  isFavorite,
  onPress,
}: FavoriteButtonProps) {
  const { colors } = useAppTheme();
  const heartScale = useSharedValue(1);
  const heartOpacity = useSharedValue(1);

  const animatedHeartStyle = useAnimatedStyle(() => ({
    opacity: heartOpacity.value,
    transform: [{ scale: heartScale.value }],
  }));

  const handlePress = () => {
    if (isFavorite) {
      heartScale.value = withSequence(
        withTiming(0.75, { duration: 90 }),
        withSpring(1, { damping: 12, stiffness: 220 }),
      );
      heartOpacity.value = withSequence(
        withTiming(0.35, { duration: 90 }),
        withTiming(1, { duration: 180 }),
      );
    } else {
      heartScale.value = 0.7;
      heartOpacity.value = 1;
      heartScale.value = withSequence(
        withSpring(1.35, { damping: 9, stiffness: 260 }),
        withSpring(1, { damping: 14, stiffness: 200 }),
      );
    }

    void Haptics.selectionAsync().catch(() => {});
    onPress();
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={isFavorite ? "取消收藏" : "收藏"}
      accessibilityState={{ selected: isFavorite }}
      onPress={handlePress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: isFavorite ? colors.primary : colors.background,
          borderColor: isFavorite ? colors.primary : colors.border,
          opacity: pressed ? 0.75 : 1,
        },
      ]}
    >
      <Animated.Text
        style={[
          styles.heart,
          animatedHeartStyle,
          { color: isFavorite ? colors.textOnPrimary : colors.danger },
        ]}
      >
        {isFavorite ? "♥" : "♡"}
      </Animated.Text>
      <Text
        style={[
          styles.label,
          { color: isFavorite ? colors.textOnPrimary : colors.textPrimary },
        ]}
      >
        {isFavorite ? "已收藏" : "收藏"}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 8,
    marginTop: 6,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderWidth: 1,
    borderRadius: 999,
  },
  heart: {
    fontSize: 18,
    fontWeight: "600",
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
  },
});

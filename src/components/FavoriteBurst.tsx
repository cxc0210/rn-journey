import { useEffect } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { useAppTheme } from "@/theme";

interface FavoriteBurstProps {
  trigger: number;
  isFavorite: boolean;
}

export function FavoriteBurst({ trigger, isFavorite }: FavoriteBurstProps) {
  const { colors } = useAppTheme();
  const heartScale = useSharedValue(0.4);
  const heartOpacity = useSharedValue(0);

  useEffect(() => {
    if (trigger === 0) {
      return;
    }

    if (isFavorite) {
      heartScale.value = 0.45;
      heartOpacity.value = 1;
      heartScale.value = withSequence(
        withSpring(1.2, { damping: 8, stiffness: 240 }),
        withSpring(1, { damping: 12, stiffness: 200 }),
      );
      heartOpacity.value = withSequence(
        withDelay(320, withTiming(0, { duration: 260 })),
      );
    } else {
      heartScale.value = 1;
      heartOpacity.value = 0.9;
      heartScale.value = withTiming(0.75, { duration: 220 });
      heartOpacity.value = withTiming(0, { duration: 220 });
    }
  }, [trigger, isFavorite, heartScale, heartOpacity]);

  const animatedHeartStyle = useAnimatedStyle(() => ({
    opacity: heartOpacity.value,
    transform: [{ scale: heartScale.value }],
  }));

  return (
    <Animated.View pointerEvents="none" style={styles.container}>
      <Animated.Text
        style={[
          styles.heart,
          {
            color: isFavorite ? colors.danger : colors.textPrimary,
            textShadowColor: colors.surface,
          },
          animatedHeartStyle,
        ]}
      >
        {isFavorite ? "♥" : "♡"}
      </Animated.Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  heart: {
    fontSize: 104,
    fontWeight: "700",
    textShadowRadius: 12,
  },
});

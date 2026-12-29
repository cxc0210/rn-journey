import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { Product } from "@/api/products";
import { useAppTheme } from "@/theme";

interface ProductCardProps {
  product: Product;
  onPress?: () => void;
}

export function ProductCard({ product, onPress }: ProductCardProps) {
  const { colors } = useAppTheme();

  return (
    <Pressable
      accessibilityRole={onPress ? "button" : undefined}
      accessibilityLabel={onPress ? `查看 ${product.title}` : undefined}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface },
        pressed && onPress ? styles.pressed : null,
      ]}
    >
      <Image
        source={{ uri: product.thumbnail }}
        style={[styles.image, { backgroundColor: colors.border }]}
        contentFit="cover"
        transition={150}
      />

      <View style={styles.body}>
        <Text
          style={[styles.title, { color: colors.textPrimary }]}
          numberOfLines={1}
        >
          {product.title}
        </Text>
        <Text
          style={[styles.meta, { color: colors.textSecondary }]}
          numberOfLines={1}
        >
          {product.category} · ★ {product.rating.toFixed(1)}
        </Text>
        <Text style={[styles.price, { color: colors.primary }]}>
          ${product.price.toFixed(2)}
        </Text>
      </View>

      {onPress ? (
        <Text style={[styles.chevron, { color: colors.textMuted }]}>›</Text>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 16,
  },
  pressed: {
    opacity: 0.7,
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: 12,
  },
  body: {
    flex: 1,
    gap: 3,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
  },
  meta: {
    fontSize: 12,
  },
  price: {
    fontSize: 15,
    fontWeight: "700",
  },
  chevron: {
    fontSize: 22,
  },
});

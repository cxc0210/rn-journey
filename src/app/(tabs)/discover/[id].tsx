import { useQuery } from "@tanstack/react-query";
import { Image } from "expo-image";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

import { ApiError } from "@/api/client";
import { fetchProduct } from "@/api/products";
import { FavoriteBurst } from "@/components/FavoriteBurst";
import { FavoriteButton } from "@/components/FavoriteButton";
import { useFavoritesStore } from "@/store/favorites";
import { useAppTheme } from "@/theme";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { colors } = useAppTheme();

  const productId = typeof id === "string" ? id : "";
  const hasId = productId.length > 0;
  const horizontalPadding = width < 360 ? 16 : width >= 768 ? 32 : 20;

  const isFavorite = useFavoritesStore((state) =>
    hasId ? state.ids.includes(productId) : false,
  );
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const [favoriteBurst, setFavoriteBurst] = useState({
    key: 0,
    isFavorite: false,
  });

  const doubleTapGesture = useMemo(
    () =>
      Gesture.Tap()
        .numberOfTaps(2)
        .maxDuration(300)
        .maxDelay(300)
        .runOnJS(true)
        .onEnd((_event, success) => {
          if (!success) {
            return;
          }

          const nextIsFavorite = !isFavorite;
          toggleFavorite(productId);
          setFavoriteBurst((current) => ({
            key: current.key + 1,
            isFavorite: nextIsFavorite,
          }));
          void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(
            () => {},
          );
        }),
    [isFavorite, productId, toggleFavorite],
  );

  const {
    data: product,
    error,
    isPending,
    refetch,
  } = useQuery({
    queryKey: ["product", productId],
    queryFn: ({ signal }) => fetchProduct(productId, signal),
    enabled: hasId,
  });

  const renderErrorView = (
    title: string,
    message: string,
    showRetry: boolean,
  ) => (
    <View style={[styles.state, { backgroundColor: colors.background }]}>
      <Text style={[styles.stateTitle, { color: colors.textPrimary }]}>
        {title}
      </Text>
      <Text style={[styles.stateText, { color: colors.textSecondary }]}>
        {message}
      </Text>
      <View style={styles.stateActions}>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.replace("/discover")}
          style={({ pressed }) => [
            styles.stateButton,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              opacity: pressed ? 0.7 : 1,
            },
          ]}
        >
          <Text
            style={[styles.stateButtonText, { color: colors.textPrimary }]}
          >
            返回发现页
          </Text>
        </Pressable>

        {showRetry ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              void refetch();
            }}
            style={({ pressed }) => [
              styles.stateButton,
              {
                backgroundColor: colors.primary,
                borderColor: colors.primary,
                opacity: pressed ? 0.75 : 1,
              },
            ]}
          >
            <Text
              style={[styles.stateButtonText, { color: colors.textOnPrimary }]}
            >
              重试
            </Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );

  if (!hasId) {
    return renderErrorView("商品不存在", "缺少商品 ID。", false);
  }

  if (isPending) {
    return (
      <View style={[styles.state, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[styles.stateText, { color: colors.textSecondary }]}>
          正在加载商品...
        </Text>
      </View>
    );
  }

  if (!product) {
    const isNotFound = error instanceof ApiError && error.status === 404;

    return renderErrorView(
      isNotFound ? "商品不存在" : "加载失败",
      isNotFound
        ? "这个商品可能已经被移除了。"
        : error instanceof Error
          ? error.message
          : "请稍后重试",
      true,
    );
  }

  const imageUri = product.images[0] ?? product.thumbnail;

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.content,
        { paddingHorizontal: horizontalPadding },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <GestureDetector gesture={doubleTapGesture}>
        <View style={[styles.imageCard, { backgroundColor: colors.surface }]}>
          <Image
            source={{ uri: imageUri }}
            style={[styles.heroImage, { backgroundColor: colors.border }]}
            contentFit="contain"
            transition={200}
          />
          <FavoriteBurst
            trigger={favoriteBurst.key}
            isFavorite={favoriteBurst.isFavorite}
          />
        </View>
      </GestureDetector>

      <View style={[styles.card, { backgroundColor: colors.surface }]}>
        <Text style={[styles.category, { color: colors.textSecondary }]}>
          {product.category}
          {product.brand ? ` · ${product.brand}` : ""}
        </Text>
        <Text style={[styles.title, { color: colors.textPrimary }]}>
          {product.title}
        </Text>

        <View style={styles.priceRow}>
          <Text style={[styles.price, { color: colors.primary }]}>
            ${product.price.toFixed(2)}
          </Text>
          <Text style={[styles.rating, { color: colors.textSecondary }]}>
            ★ {product.rating.toFixed(1)}
          </Text>
        </View>

        <Text style={[styles.stock, { color: colors.textSecondary }]}>
          库存 {product.stock}
        </Text>

        <Text style={[styles.description, { color: colors.textSecondary }]}>
          {product.description}
        </Text>

        <Text style={[styles.gestureHint, { color: colors.textMuted }]}>
          双击商品图片也可以收藏 / 取消收藏
        </Text>

        <FavoriteButton
          isFavorite={isFavorite}
          onPress={() => {
            toggleFavorite(productId);
          }}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    width: "100%",
    maxWidth: 640,
    alignSelf: "center",
  },
  content: {
    gap: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  imageCard: {
    padding: 12,
    borderRadius: 16,
  },
  heroImage: {
    width: "100%",
    height: 240,
    borderRadius: 12,
  },
  card: {
    gap: 10,
    padding: 16,
    borderRadius: 16,
  },
  category: {
    fontSize: 13,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    lineHeight: 28,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  price: {
    fontSize: 24,
    fontWeight: "800",
  },
  rating: {
    fontSize: 14,
    fontWeight: "600",
  },
  stock: {
    fontSize: 13,
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
  },
  gestureHint: {
    fontSize: 12,
  },
  state: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    paddingHorizontal: 24,
  },
  stateTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  stateText: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  stateActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 8,
  },
  stateButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderWidth: 1,
    borderRadius: 999,
  },
  stateButtonText: {
    fontSize: 14,
    fontWeight: "600",
  },
});

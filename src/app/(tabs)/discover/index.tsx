import { useInfiniteQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";

import { fetchProducts } from "@/api/products";
import { ProductCard } from "@/components/ProductCard";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { useFavoritesStore } from "@/store/favorites";
import { useAppTheme } from "@/theme";

const PAGE_SIZE = 10;

function ProductSeparator() {
  return <View style={styles.separator} />;
}

export default function DiscoverScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { colors } = useAppTheme();

  const [searchText, setSearchText] = useState("");
  const debouncedSearch = useDebouncedValue(searchText.trim(), 300);
  const favoriteCount = useFavoritesStore((state) => state.ids.length);

  const horizontalPadding = width < 360 ? 16 : width >= 768 ? 32 : 20;

  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isError,
    isFetchNextPageError,
    isFetchingNextPage,
    isPending,
    isRefetching,
    refetch,
  } = useInfiniteQuery({
    queryKey: ["products", { query: debouncedSearch, limit: PAGE_SIZE }],
    queryFn: ({ pageParam, signal }) =>
      fetchProducts({
        limit: PAGE_SIZE,
        skip: pageParam,
        query: debouncedSearch,
        signal,
      }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const nextSkip = lastPage.skip + lastPage.limit;
      return nextSkip < lastPage.total ? nextSkip : undefined;
    },
  });

  const products = data?.pages.flatMap((page) => page.products) ?? [];

  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      void fetchNextPage();
    }
  };

  const renderListFooter = () => {
    if (isFetchingNextPage) {
      return (
        <View style={styles.footer}>
          <ActivityIndicator color={colors.primary} />
          <Text style={[styles.footerText, { color: colors.textMuted }]}>
            正在加载更多...
          </Text>
        </View>
      );
    }

    if (isFetchNextPageError) {
      return (
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            void fetchNextPage();
          }}
          style={styles.footer}
        >
          <Text style={[styles.footerText, { color: colors.primary }]}>
            加载更多失败，点击重试
          </Text>
        </Pressable>
      );
    }

    if (!hasNextPage && products.length > 0) {
      return (
        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.textMuted }]}>
            没有更多了
          </Text>
        </View>
      );
    }

    return null;
  };

  const renderContent = () => {
    if (isPending) {
      return (
        <View style={styles.state}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.stateText, { color: colors.textSecondary }]}>
            正在加载商品...
          </Text>
        </View>
      );
    }

    if (isError && products.length === 0) {
      return (
        <View style={styles.state}>
          <Text style={[styles.stateTitle, { color: colors.textPrimary }]}>
            加载失败
          </Text>
          <Text style={[styles.stateText, { color: colors.textSecondary }]}>
            {error instanceof Error ? error.message : "请稍后重试"}
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              void refetch();
            }}
            style={({ pressed }) => [
              styles.retryButton,
              { backgroundColor: colors.primary, opacity: pressed ? 0.75 : 1 },
            ]}
          >
            <Text
              style={[styles.retryButtonText, { color: colors.textOnPrimary }]}
            >
              重试
            </Text>
          </Pressable>
        </View>
      );
    }

    return (
      <FlatList
        style={styles.list}
        contentContainerStyle={[
          styles.listContent,
          { paddingHorizontal: horizontalPadding },
        ]}
        data={products}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => {
              router.push({
                pathname: "/discover/[id]",
                params: { id: String(item.id) },
              });
            }}
          />
        )}
        ItemSeparatorComponent={ProductSeparator}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
              {debouncedSearch ? "没有找到相关商品" : "暂时没有商品"}
            </Text>
            {debouncedSearch ? (
              <Text style={[styles.stateText, { color: colors.textSecondary }]}>
                换个关键词试试
              </Text>
            ) : null}
          </View>
        }
        ListFooterComponent={renderListFooter}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.4}
        onRefresh={() => {
          void refetch();
        }}
        refreshing={isRefetching && !isFetchingNextPage}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
      />
    );
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingHorizontal: horizontalPadding }]}>
        <View style={styles.searchRow}>
          <TextInput
            value={searchText}
            onChangeText={setSearchText}
            placeholder="搜索商品，例如 phone"
            placeholderTextColor={colors.textMuted}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
            selectionColor={colors.primary}
            style={[
              styles.searchInput,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                color: colors.textPrimary,
              },
            ]}
          />

          {searchText.length > 0 ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => setSearchText("")}
              style={({ pressed }) => [
                styles.clearButton,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <Text
                style={[
                  styles.clearButtonText,
                  { color: colors.textSecondary },
                ]}
              >
                清除
              </Text>
            </Pressable>
          ) : null}
        </View>

        <Text style={[styles.favoriteCount, { color: colors.textMuted }]}>
          已收藏 {favoriteCount} 个
        </Text>
      </View>

      {renderContent()}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    width: "100%",
    maxWidth: 640,
    alignSelf: "center",
    paddingTop: 16,
    paddingBottom: 8,
    gap: 8,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  searchInput: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
  },
  clearButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderRadius: 999,
  },
  clearButtonText: {
    fontSize: 13,
    fontWeight: "600",
  },
  favoriteCount: {
    paddingLeft: 4,
    fontSize: 12,
  },
  list: {
    flex: 1,
    width: "100%",
    maxWidth: 640,
    alignSelf: "center",
  },
  listContent: {
    flexGrow: 1,
    paddingTop: 4,
    paddingBottom: 32,
  },
  separator: {
    height: 10,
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
  retryButton: {
    marginTop: 4,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 999,
  },
  retryButtonText: {
    fontSize: 15,
    fontWeight: "600",
  },
  empty: {
    alignItems: "center",
    gap: 8,
    paddingTop: 48,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  footer: {
    alignItems: "center",
    gap: 6,
    paddingVertical: 16,
  },
  footerText: {
    fontSize: 12,
  },
});

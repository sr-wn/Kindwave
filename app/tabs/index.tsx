import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl } from 'react-native';
import { usePosts } from '../../hooks/usePosts';
import { PostCard } from '../../components/PostCard';
import { CategoryPill } from '../../components/CategoryPill';
import { FeedSkeleton } from '../../components/FeedSkeleton';
import { colors, spacing } from '../../constants/theme';

const FILTERS: Array<'all' | 'did' | 'received' | 'witnessed'> = [
  'all',
  'did',
  'received',
  'witnessed',
];

export default function HomeScreen() {
  const [filter, setFilter] = useState<'all' | 'did' | 'received' | 'witnessed'>('all');
  const { data: posts, isLoading, refetch, isRefetching } = usePosts(filter);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>KindWave</Text>
        <Text style={styles.subtitle}>Small acts. Big ripples.</Text>
      </View>

      <View style={styles.filters}>
        {FILTERS.map((f) => (
          <CategoryPill
            key={f}
            category={f}
            selected={filter === f}
            onPress={() => setFilter(f)}
          />
        ))}
      </View>

      {isLoading ? (
        <View style={styles.content}>
          <FeedSkeleton />
        </View>
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <PostCard post={item} />}
          contentContainerStyle={styles.content}
          refreshControl={
            <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>No posts yet 🌊</Text>
              <Text style={styles.emptySubtext}>Be the first to share kindness!</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: spacing.lg,
    paddingTop: spacing.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textLight,
    marginTop: 4,
  },
  filters: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  content: {
    padding: spacing.lg,
    paddingTop: 0,
    gap: spacing.md,
  },
  empty: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  emptySubtext: {
    fontSize: 14,
    color: colors.textLight,
    marginTop: spacing.sm,
  },
});

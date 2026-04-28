import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';

export function FeedSkeleton() {
  return (
    <View style={styles.container}>
      {[1, 2, 3].map((i) => (
        <View key={i} style={styles.card}>
          <View style={styles.header}>
            <View style={styles.avatar} />
            <View style={styles.headerText}>
              <View style={styles.title} />
              <View style={styles.subtitle} />
            </View>
          </View>
          <View style={styles.content} />
          <View style={styles.reactions} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
  card: {
    backgroundColor: colors.cardBg,
    borderRadius: radius.lg,
    padding: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.border,
  },
  headerText: {
    flex: 1,
    gap: 4,
  },
  title: {
    width: '60%',
    height: 16,
    borderRadius: 4,
    backgroundColor: colors.border,
  },
  subtitle: {
    width: '40%',
    height: 12,
    borderRadius: 4,
    backgroundColor: colors.border,
  },
  content: {
    width: '100%',
    height: 60,
    borderRadius: 8,
    backgroundColor: colors.border,
    marginBottom: spacing.sm,
  },
  reactions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
});

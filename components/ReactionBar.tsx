import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ReactionEmoji } from '../types';
import { useReactionCounts, useToggleReaction, useRealtimeReactions } from '../hooks/useReactions';
import { colors, radius, spacing } from '../constants/theme';

interface ReactionBarProps {
  postId: string;
  userReaction?: ReactionEmoji | null;
}

const REACTION_CONFIG: Record<ReactionEmoji, { emoji: string; label: string }> = {
  heart: { emoji: '❤️', label: 'Love' },
  hands: { emoji: '🙌', label: 'Celebrate' },
  smile: { emoji: '😊', label: 'Smile' },
};

export function ReactionBar({ postId, userReaction }: ReactionBarProps) {
  const { data: counts } = useReactionCounts(postId);
  const toggleReaction = useToggleReaction();
  
  // Enable real-time updates for reactions
  useRealtimeReactions(postId);

  const handlePress = (emoji: ReactionEmoji) => {
    toggleReaction.mutate({ postId, emoji });
  };

  return (
    <View style={styles.container}>
      {Object.entries(REACTION_CONFIG).map(([key, config]) => {
        const emoji = key as ReactionEmoji;
        const isActive = userReaction === emoji;
        const count = counts?.[emoji] || 0;

        return (
          <TouchableOpacity
            key={key}
            onPress={() => handlePress(emoji)}
            style={[styles.button, isActive && styles.activeButton]}
            disabled={toggleReaction.isPending}
          >
            <Text style={styles.emoji}>{config.emoji}</Text>
            <Text style={[styles.count, isActive && styles.activeCount]}>{count}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingTop: spacing.md,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.cardBg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  activeButton: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  emoji: {
    fontSize: 16,
  },
  count: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  activeCount: {
    color: '#FFFFFF',
  },
});

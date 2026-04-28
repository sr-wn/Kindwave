import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { formatDistanceToNow } from 'date-fns';
import type { Post } from '../types';
import { Avatar } from './Avatar';
import { ReactionBar } from './ReactionBar';
import { categoryMeta } from '../constants/theme';
import { colors, radius, spacing, dimensions } from '../constants/theme';

interface PostCardProps {
  post: Post;
  showFullContent?: boolean;
}

export function PostCard({ post, showFullContent = false }: PostCardProps) {
  const navigation = useNavigation() as any;
  const cat = categoryMeta[post.category];

  const handlePress = () => {
    if (!showFullContent) {
      navigation.navigate('PostDetail', { postId: post.id });
    }
  };

  const text = showFullContent ? post.content : (
    post.content.length > 140 
      ? post.content.slice(0, 140) + '…' 
      : post.content
  );

  const needsReadMore = !showFullContent && post.content.length > 140;

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.9}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Avatar uri={post.profiles.avatar_url} size={44} />
          <View style={styles.headerContent}>
            <Text style={styles.username}>{post.profiles.username}</Text>
            <Text style={styles.meta}>
              {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
            </Text>
          </View>
          <View style={[styles.categoryBadge, { backgroundColor: cat.color }]}>
            <Text style={styles.categoryEmoji}>{cat.emoji}</Text>
            <Text style={styles.categoryLabel}>{cat.label}</Text>
          </View>
        </View>

        <Text style={styles.content}>
          {text}
          {needsReadMore && (
            <Text style={styles.readMore}> read more</Text>
          )}
        </Text>

        {post.photo_url && (
          <Image source={{ uri: post.photo_url }} style={styles.photo} />
        )}

        <ReactionBar postId={post.id} />
      </View>
    </TouchableOpacity>
  );
}

const { width } = Dimensions.get('window');
const cardWidth = Math.min(width - spacing.lg * 2, dimensions.width * 0.9);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardBg,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    width: cardWidth,
    alignSelf: 'center',
    maxWidth: dimensions.width * 0.9,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  headerContent: {
    flex: 1,
  },
  username: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  meta: {
    fontSize: 12,
    color: colors.textLight,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  categoryEmoji: {
    fontSize: 12,
  },
  categoryLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.text,
  },
  content: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.text,
  },
  readMore: {
    color: colors.primary,
    fontWeight: '600',
  },
  photo: {
    width: '100%',
    height: 200,
    borderRadius: radius.md,
    resizeMode: 'cover',
  },
});

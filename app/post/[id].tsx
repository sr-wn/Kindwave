import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { usePost } from '../../hooks/usePosts';
import { useReactions } from '../../hooks/useReactions';
import { PostCard } from '../../components/PostCard';
import { Avatar } from '../../components/Avatar';
import { supabase } from '../../lib/supabase';
import { formatDistanceToNow } from 'date-fns';
import { colors, radius, spacing } from '../../constants/theme';

type Comment = {
  id: string;
  user_id: string;
  profiles: {
    username: string;
    avatar_url: string | null;
  };
  content: string;
  created_at: string;
};

export default function PostDetailScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const postId = (route.params as any)?.postId;
  const { data: post, isLoading } = usePost(postId);
  const [comments, setComments] = useState<Comment[]>([]);
  const [comment, setComment] = useState('');
  const [loadingComments, setLoadingComments] = useState(false);

  const fetchComments = async () => {
    setLoadingComments(true);
    const { data, error } = await supabase
      .from('comments')
      .select(
        `
        *,
        profiles:user_id (
          username,
          avatar_url
        )
      `
      )
      .eq('post_id', postId)
      .order('created_at', { ascending: true });

    if (!error && data) {
      setComments(data as Comment[]);
    }
    setLoadingComments(false);
  };

  React.useEffect(() => {
    if (postId) {
      fetchComments();
    }
  }, [postId]);

  const submitComment = async () => {
    if (!comment.trim()) return;

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data, error } = await supabase
      .from('comments')
      .insert({
        post_id: postId,
        user_id: user.id,
        content: comment.trim(),
      })
      .select(
        `
        *,
        profiles:user_id (
          username,
          avatar_url
        )
      `
      )
      .single();

    if (!error && data) {
      setComments([...comments, data as Comment]);
      setComment('');
    }
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (!post) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Post not found</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.content}>
        <PostCard post={post} showFullContent />

        <View style={styles.commentsSection}>
          <Text style={styles.commentsTitle}>Comments · {comments.length}</Text>

          {loadingComments ? (
            <ActivityIndicator style={styles.loading} />
          ) : comments.length === 0 ? (
            <View style={styles.emptyComments}>
              <Text style={styles.emptyText}>Be the first to send some love 💛</Text>
            </View>
          ) : (
            <View style={styles.commentsList}>
              {comments.map((c) => (
                <View key={c.id} style={styles.comment}>
                  <Avatar uri={c.profiles.avatar_url} size={36} />
                  <View style={styles.commentContent}>
                    <Text style={styles.commentUser}>{c.profiles.username}</Text>
                    <Text style={styles.commentTime}>
                      {formatDistanceToNow(new Date(c.created_at), { addSuffix: true })}
                    </Text>
                    <Text style={styles.commentText}>{c.content}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>
        <View style={styles.bottomSpacer} />
      </ScrollView>

      <View style={styles.commentInputContainer}>
        <TextInput
          style={styles.commentInput}
          placeholder="Add a kind comment..."
          value={comment}
          onChangeText={setComment}
          multiline
        />
        <TouchableOpacity
          style={[styles.sendButton, !comment.trim() && styles.sendButtonDisabled]}
          onPress={submitComment}
          disabled={!comment.trim()}
        >
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
  },
  commentsSection: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  commentsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textLight,
    textTransform: 'uppercase',
  },
  loading: {
    padding: spacing.lg,
  },
  emptyComments: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: colors.textLight,
  },
  commentsList: {
    gap: spacing.md,
  },
  comment: {
    flexDirection: 'row',
    gap: spacing.sm,
    backgroundColor: colors.cardBg,
    padding: spacing.md,
    borderRadius: radius.lg,
  },
  commentContent: {
    flex: 1,
  },
  commentUser: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  commentTime: {
    fontSize: 12,
    color: colors.textLight,
  },
  commentText: {
    fontSize: 14,
    color: colors.text,
    marginTop: 4,
  },
  bottomSpacer: {
    height: 80,
  },
  commentInputContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.cardBg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    gap: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  commentInput: {
    flex: 1,
    backgroundColor: colors.border,
    borderRadius: 20,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
  sendButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  errorText: {
    fontSize: 16,
    color: colors.textLight,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});

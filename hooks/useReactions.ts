import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import type { Reaction, ReactionEmoji } from '../types';

export function useReactions(postId: string) {
  return useQuery({
    queryKey: ['reactions', postId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('reactions')
        .select('*')
        .eq('post_id', postId);

      if (error) throw error;

      return data as Reaction[];
    },
    enabled: !!postId,
  });
}

// Global subscription cache to prevent duplicates
const subscriptionCache = new Map<string, any>();

export function useRealtimeReactions(postId: string) {
  const queryClient = useQueryClient();

  React.useEffect(() => {
    if (!postId) return;

    // Check if subscription already exists
    if (subscriptionCache.has(postId)) {
      return;
    }

    const channel = supabase
      .channel(`reactions_${postId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'reactions',
          filter: `post_id=eq.${postId}`,
        },
        (payload) => {
          console.log('Realtime reaction update:', payload);
          // Refresh reactions and counts when changes occur
          queryClient.invalidateQueries({ queryKey: ['reactions', postId] });
          queryClient.invalidateQueries({ queryKey: ['reactionCounts', postId] });
        }
      );

    channel.subscribe((status) => {
      if (status === 'SUBSCRIBED') {
        console.log('Subscribed to reactions for post:', postId);
      } else if (status === 'CHANNEL_ERROR') {
        console.error('Failed to subscribe to reactions');
      }
    });

    // Cache the subscription
    subscriptionCache.set(postId, channel);

    return () => {
      // Only remove if this is the last component using it
      const cachedChannel = subscriptionCache.get(postId);
      if (cachedChannel) {
        supabase.removeChannel(cachedChannel);
        subscriptionCache.delete(postId);
      }
    };
  }, [postId, queryClient]);
}

export function useToggleReaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      postId,
      emoji,
    }: {
      postId: string;
      emoji: ReactionEmoji;
    }) => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) throw new Error('User not authenticated');

      // Check if user already reacted to this post
      const { data: existingReaction } = await supabase
        .from('reactions')
        .select('*')
        .eq('post_id', postId)
        .eq('user_id', user.id)
        .single();

      if (existingReaction) {
        if (existingReaction.emoji === emoji) {
          // Toggle off: delete reaction
          const { error } = await supabase
            .from('reactions')
            .delete()
            .eq('id', existingReaction.id);

          if (error) throw error;
          return null;
        } else {
          // Update to new emoji
          const { data, error } = await supabase
            .from('reactions')
            .update({ emoji })
            .eq('id', existingReaction.id)
            .select()
            .single();

          if (error) throw error;
          return data;
        }
      } else {
        // Create new reaction
        const { data, error } = await supabase
          .from('reactions')
          .insert({
            post_id: postId,
            user_id: user.id,
            emoji,
          })
          .select()
          .single();

        if (error) throw error;
        return data;
      }
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['reactions', variables.postId] });
      queryClient.invalidateQueries({ queryKey: ['reactionCounts', variables.postId] });
    },
  });
}

export function useReactionCounts(postId: string) {
  return useQuery({
    queryKey: ['reactionCounts', postId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('reactions')
        .select('emoji')
        .eq('post_id', postId);

      if (error) throw error;

      const counts = {
        heart: 0,
        hands: 0,
        smile: 0,
      };

      data?.forEach((reaction) => {
        counts[reaction.emoji as keyof typeof counts]++;
      });

      return counts;
    },
    enabled: !!postId,
  });
}

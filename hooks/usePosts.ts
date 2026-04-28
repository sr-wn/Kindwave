import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import type { Post, Category } from '../types';

// Global subscription cache for posts
const postsSubscriptionCache = new Map<string, any>();

export function usePosts(category?: 'all' | Category) {
  const queryClient = useQueryClient();

  React.useEffect(() => {
    const cacheKey = 'posts_changes';
    
    // Check if subscription already exists
    if (postsSubscriptionCache.has(cacheKey)) {
      return;
    }

    const channel = supabase
      .channel(cacheKey)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'posts',
        },
        (payload) => {
          console.log('Realtime post update:', payload);
          // Refresh all posts queries when changes occur
          queryClient.invalidateQueries({ queryKey: ['posts'] });
        }
      );

    channel.subscribe((status) => {
      if (status === 'SUBSCRIBED') {
        console.log('Subscribed to posts changes');
      }
    });

    // Cache the subscription
    postsSubscriptionCache.set(cacheKey, channel);

    return () => {
      // Only remove if this is the last component using it
      const cachedChannel = postsSubscriptionCache.get(cacheKey);
      if (cachedChannel) {
        supabase.removeChannel(cachedChannel);
        postsSubscriptionCache.delete(cacheKey);
      }
    };
  }, [queryClient]);

  return useQuery({
    queryKey: ['posts', category],
    queryFn: async () => {
      let query = supabase
        .from('posts')
        .select(`
          *,
          profiles:user_id (
            id,
            username,
            avatar_url,
            city
          )
        `)
        .order('created_at', { ascending: false });

      if (category && category !== 'all') {
        query = query.eq('category', category);
      }

      const { data, error } = await query;

      if (error) throw error;

      return data as Post[];
    },
  });
}

export function useCreatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      content,
      category,
      photoUrl,
    }: {
      content: string;
      category: Category;
      photoUrl?: string;
    }) => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('posts')
        .insert({
          user_id: user.id,
          content,
          category,
          photo_url: photoUrl,
        })
        .select()
        .single();

      if (error) throw error;

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
}

export function usePost(id: string) {
  return useQuery({
    queryKey: ['post', id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('posts')
        .select(
          `
          *,
          profiles:user_id (
            id,
            username,
            avatar_url,
            city
          )
        `
        )
        .eq('id', id)
        .single();

      if (error) throw error;

      return data as Post;
    },
    enabled: !!id,
  });
}

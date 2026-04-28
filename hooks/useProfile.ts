import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import type { Profile } from '../types';

export function useProfile(userId?: string) {
  return useQuery({
    queryKey: ['profile', userId],
    queryFn: async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const targetUserId = userId || user?.id;

      if (!targetUserId) throw new Error('User not found');

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', targetUserId)
        .single();

      if (error) throw error;

      return data as Profile;
    },
    enabled: !!userId || true, // Always try to fetch current user
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (updates: Partial<Profile>) => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', user.id)
        .select()
        .single();

      if (error) throw error;

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });
}

export function useUserStats(userId?: string) {
  return useQuery({
    queryKey: ['userStats', userId],
    queryFn: async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const targetUserId = userId || user?.id;

      if (!targetUserId) throw new Error('User not found');

      // Get post count
      const { count: postCount } = await supabase
        .from('posts')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', targetUserId);

      // Get reactions received (sum of reactions on user's posts)
      const { data: userPosts } = await supabase
        .from('posts')
        .select('id')
        .eq('user_id', targetUserId);

      const postIds = userPosts?.map((p) => p.id) || [];

      let reactionsReceived = 0;
      if (postIds.length > 0) {
        const { count } = await supabase
          .from('reactions')
          .select('*', { count: 'exact', head: true })
          .in('post_id', postIds);

        reactionsReceived = count || 0;
      }

      // Get reactions given
      const { count: reactionsGiven } = await supabase
        .from('reactions')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', targetUserId);

      return {
        posts: postCount || 0,
        reactionsReceived,
        reactionsGiven: reactionsGiven || 0,
      };
    },
    enabled: !!userId || true,
  });
}

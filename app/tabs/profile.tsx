import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useProfile, useUserStats } from '../../hooks/useProfile';
import { usePosts } from '../../hooks/usePosts';
import { Avatar } from '../../components/Avatar';
import { PostCard } from '../../components/PostCard';
import { supabase } from '../../lib/supabase';
import { colors, radius, spacing } from '../../constants/theme';

export default function ProfileScreen() {
  const navigation = useNavigation() as any;
  const { data: profile } = useProfile();
  const { data: stats } = useUserStats();
  const { data: allPosts } = usePosts();

  const myPosts = allPosts?.filter((post) => post.user_id === profile?.id) || [];

  const handleLogout = async () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log Out',
        style: 'destructive',
        onPress: async () => {
          await supabase.auth.signOut();
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
        },
      },
    ]);
  };

  if (!profile) {
    return (
      <View style={styles.container}>
        <Text style={styles.loading}>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.cover} />
        <TouchableOpacity style={styles.avatarContainer}>
          <Avatar uri={profile.avatar_url} size={80} />
        </TouchableOpacity>
        <View style={styles.info}>
          <Text style={styles.username}>{profile.username}</Text>
          {profile.city && <Text style={styles.city}>{profile.city}</Text>}
          <Text style={styles.joined}>
            Joined {new Date(profile.created_at).toLocaleDateString()}
          </Text>
        </View>
      </View>

      <View style={styles.stats}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{stats?.posts || 0}</Text>
          <Text style={styles.statLabel}>Posts</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{stats?.reactionsReceived || 0}</Text>
          <Text style={styles.statLabel}>Received</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{stats?.reactionsGiven || 0}</Text>
          <Text style={styles.statLabel}>Given</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Your Kind Moments</Text>
        {myPosts.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No posts yet</Text>
            <Text style={styles.emptySubtext}>Share your first act of kindness!</Text>
          </View>
        ) : (
          <View style={styles.posts}>
            {myPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </View>
        )}
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Log Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    alignItems: 'center',
    paddingBottom: spacing.lg,
  },
  cover: {
    width: '100%',
    height: 120,
    backgroundColor: colors.primary,
  },
  avatarContainer: {
    marginTop: -40,
    borderWidth: 4,
    borderColor: colors.cardBg,
    borderRadius: 40,
  },
  info: {
    alignItems: 'center',
    marginTop: spacing.sm,
    gap: 4,
  },
  username: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  city: {
    fontSize: 14,
    color: colors.textLight,
  },
  joined: {
    fontSize: 12,
    color: colors.textLight,
  },
  stats: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.cardBg,
    borderRadius: radius.lg,
    padding: spacing.md,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textLight,
    marginTop: 4,
  },
  section: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textLight,
    textTransform: 'uppercase',
    marginBottom: spacing.md,
  },
  posts: {
    gap: spacing.md,
  },
  empty: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: colors.text,
  },
  emptySubtext: {
    fontSize: 14,
    color: colors.textLight,
    marginTop: spacing.sm,
  },
  logoutButton: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.xl,
    backgroundColor: colors.cardBg,
    borderRadius: radius.lg,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 16,
    color: colors.textLight,
  },
});

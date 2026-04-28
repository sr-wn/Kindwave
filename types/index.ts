export type Category = 'did' | 'received' | 'witnessed';
export type ReactionEmoji = 'heart' | 'hands' | 'smile';

export interface Profile {
  id: string;
  username: string;
  avatar_url: string | null;
  city: string | null;
  created_at: string;
}

export interface Post {
  id: string;
  user_id: string;
  profiles: Profile;
  content: string;
  photo_url: string | null;
  category: Category;
  created_at: string;
}

export interface Reaction {
  id: string;
  post_id: string;
  user_id: string;
  emoji: ReactionEmoji;
  created_at: string;
}

export interface Comment {
  id: string;
  post_id: string;
  user_id: string;
  profiles: Profile;
  content: string;
  created_at: string;
}

export interface PostWithReactions extends Post {
  reactions: Reaction[];
  reactions_count: {
    heart: number;
    hands: number;
    smile: number;
  };
}

export interface AuthUser {
  id: string;
  email: string;
}

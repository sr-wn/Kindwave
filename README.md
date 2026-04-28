# KindWave - React Native Mobile App

A social media app for sharing small acts of kindness you did, received, or witnessed.

## Tech Stack

- **React Native with Expo SDK 51**
- **Supabase** - Authentication, Database, Storage
- **React Navigation** - Bottom Tab + Stack Navigator
- **TanStack React Query** - Data fetching & caching
- **TypeScript** - Type safety
- **date-fns** - Date formatting

## Setup Instructions

### 1. Clone and Install

```bash
cd KindWaveApp
npm install
```

### 2. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Project Settings > API to get your URL and anon key
3. Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

Edit `.env`:
```
EXPO_PUBLIC_SUPABASE_URL=your_supabase_project_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Run SQL Setup

Open your Supabase SQL Editor and run the following script:

```sql
-- Create profiles table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  avatar_url TEXT,
  city TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create posts table
CREATE TABLE posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  photo_url TEXT,
  category TEXT CHECK (category IN ('did', 'received', 'witnessed')),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create reactions table
CREATE TABLE reactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  emoji TEXT CHECK (emoji IN ('heart', 'hands', 'smile')),
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(post_id, user_id)
);

-- Create comments table
CREATE TABLE comments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE reactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Public read access for profiles"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Posts policies
CREATE POLICY "Public read access for posts"
  ON posts FOR SELECT
  USING (true);

CREATE POLICY "Users can insert own posts"
  ON posts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own posts"
  ON posts FOR DELETE
  USING (auth.uid() = user_id);

-- Reactions policies
CREATE POLICY "Public read access for reactions"
  ON reactions FOR SELECT
  USING (true);

CREATE POLICY "Users can insert own reactions"
  ON reactions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own reactions"
  ON reactions FOR DELETE
  USING (auth.uid() = user_id);

-- Comments policies
CREATE POLICY "Public read access for comments"
  ON comments FOR SELECT
  USING (true);

CREATE POLICY "Users can insert own comments"
  ON comments FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own comments"
  ON comments FOR DELETE
  USING (auth.uid() = user_id);

-- Enable Realtime on posts table
ALTER PUBLICATION supabase_realtime ADD TABLE posts;

-- Create storage bucket for post images
INSERT INTO storage.buckets (id, name, public)
VALUES ('post-images', 'post-images', true);

-- Storage policies
CREATE POLICY "Public read access for post-images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'post-images');

CREATE POLICY "Users can upload post-images"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'post-images' 
    AND auth.role() = 'authenticated'
  );

CREATE POLICY "Users can delete own post-images"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'post-images' 
    AND auth.uid() = (SELECT user_id FROM posts WHERE photo_url = public_url)
  );
```

### 4. Create Storage Bucket

1. Go to Supabase Storage
2. Create a new bucket named `post-images`
3. Make it public
4. The SQL script above will set up the necessary policies

### 5. Run the App

```bash
npm start
```

Scan the QR code with the Expo Go app on your phone, or press `a` for Android emulator / `i` for iOS simulator.

## Project Structure

```
KindWaveApp/
├── app/
│   ├── (auth)/
│   │   ├── login.tsx       # Login screen
│   │   └── signup.tsx      # Signup screen
│   ├── (tabs)/
│   │   ├── index.tsx       # Home feed
│   │   ├── explore.tsx     # Search/explore
│   │   ├── create.tsx      # Create post
│   │   └── profile.tsx     # User profile
│   ├── post/
│   │   └── [id].tsx        # Post detail with comments
│   └── _layout.tsx         # Navigation & auth state
├── components/
│   ├── Avatar.tsx          # User avatar component
│   ├── CategoryPill.tsx    # Category filter pill
│   ├── FeedSkeleton.tsx    # Loading skeleton
│   ├── PostCard.tsx        # Post card component
│   └── ReactionBar.tsx     # Reactions (heart, hands, smile)
├── hooks/
│   ├── usePosts.ts         # Post queries & mutations
│   ├── useReactions.ts     # Reaction queries & mutations
│   └── useProfile.ts       # Profile queries & mutations
├── lib/
│   ├── supabase.ts         # Supabase client
│   └── queryClient.ts      # React Query client
├── constants/
│   └── theme.ts            # Colors, spacing, radius
└── types/
    └── index.ts            # TypeScript interfaces
```

## Features

- **Authentication** - Email/password signup and login
- **Feed** - View all posts with category filters (Did, Received, Witnessed)
- **Create Post** - Share kindness stories with optional photos
- **Reactions** - React with ❤️ 🙌 😊
- **Comments** - Add comments to posts
- **Profile** - View user stats and posts
- **Explore** - Search posts by content
- **Real-time** - Posts update in real-time via Supabase Realtime

## Categories

- **Did** ✅ - Acts of kindness you performed
- **Received** 🎁 - Kindness you received from others
- **Witnessed** 👀 - Kind acts you observed

## Development

```bash
# Run development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Lint code
npm run lint

# Format code
npm run format
```

## Notes

- The app uses React Navigation (not Expo Router)
- Navigation handles auth state automatically
- All data is cached using TanStack Query
- Images are stored in Supabase Storage
- RLS policies ensure users can only modify their own data

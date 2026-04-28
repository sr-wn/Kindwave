-- Create a demo user for testing
-- This creates a user with email: demo@kindwave.app and password: demo12345

-- First, create the auth user (you'll need to do this via Supabase Dashboard)
-- Go to Authentication > Users > Add user
-- Email: demo@kindwave.app
-- Password: demo1234545
-- Leave email confirmation disabled

-- Then run this to create the profile:
INSERT INTO profiles (id, username, city)
SELECT 
  id,
  'Demo User',
  'San Francisco'
FROM auth.users 
WHERE email = 'demo@kindwave.app';

-- Create some sample posts for the demo user
INSERT INTO posts (user_id, content, category, created_at)
SELECT 
  id,
  'Just helped an elderly neighbor carry their groceries up the stairs. They were so grateful! 🛒',
  'did',
  NOW() - INTERVAL '1 hour'
FROM auth.users 
WHERE email = 'demo@kindwave.app';

INSERT INTO posts (user_id, content, category, created_at)
SELECT 
  id,
  'A stranger paid for my coffee today when I was short on change. Made my whole day! ☕',
  'received',
  NOW() - INTERVAL '3 hours'
FROM auth.users 
WHERE email = 'demo@kindwave.app';

INSERT INTO posts (user_id, content, category, created_at)
SELECT 
  id,
  'Saw someone help a lost tourist find their way downtown. Small moments of kindness matter! 🗺️',
  'witnessed',
  NOW() - INTERVAL '5 hours'
FROM auth.users 
WHERE email = 'demo@kindwave.app';

-- Add some reactions to the posts
WITH demo_user_id AS (
  SELECT id FROM auth.users WHERE email = 'demo@kindwave.app'
)
INSERT INTO reactions (post_id, user_id, emoji)
SELECT 
  p.id,
  du.id,
  'heart'
FROM posts p
CROSS JOIN demo_user_id du
WHERE p.user_id = du.id
LIMIT 2;

-- Create additional demo users for testing
-- You'll need to create these auth users first in Supabase Dashboard

-- After creating auth users, run these SQL statements:

-- User 1: Sarah Chen
INSERT INTO profiles (id, username, city)
SELECT 
  id,
  'Sarah Chen',
  'New York'
FROM auth.users 
WHERE email = 'sarah@kindwave.app';

INSERT INTO posts (user_id, content, category, created_at)
SELECT 
  id,
  'Helped a lost tourist find their hotel in Times Square. They were so relieved! 🗽',
  'did',
  NOW() - INTERVAL '2 hours'
FROM auth.users 
WHERE email = 'sarah@kindwave.app';

-- User 2: Mike Johnson
INSERT INTO profiles (id, username, city)
SELECT 
  id,
  'Mike Johnson',
  'Chicago'
FROM auth.users 
WHERE email = 'mike@kindwave.app';

INSERT INTO posts (user_id, content, category, created_at)
SELECT 
  id,
  'Someone paid for my train ticket when I forgot my wallet. Restored my faith in humanity! 🚂',
  'received',
  NOW() - INTERVAL '4 hours'
FROM auth.users 
WHERE email = 'mike@kindwave.app';

-- User 3: Emily Rodriguez
INSERT INTO profiles (id, username, city)
SELECT 
  id,
  'Emily Rodriguez',
  'Los Angeles'
FROM auth.users 
WHERE email = 'emily@kindwave.app';

INSERT INTO posts (user_id, content, category, created_at)
SELECT 
  id,
  'Watched a teenager help an elderly woman cross the street. So heartwarming to see! 🚦',
  'witnessed',
  NOW() - INTERVAL '6 hours'
FROM auth.users 
WHERE email = 'emily@kindwave.app';

-- User 4: Alex Kim
INSERT INTO profiles (id, username, city)
SELECT 
  id,
  'Alex Kim',
  'Seattle'
FROM auth.users 
WHERE email = 'alex@kindwave.app';

INSERT INTO posts (user_id, content, category, created_at)
SELECT 
  id,
  'Gave my umbrella to a homeless person during the rain storm. Hope it helped! ☔',
  'did',
  NOW() - INTERVAL '8 hours'
FROM auth.users 
WHERE email = 'alex@kindwave.app';

-- Add some reactions to posts
WITH users AS (
  SELECT id, email FROM auth.users WHERE email IN ('demo@kindwave.app', 'sarah@kindwave.app', 'mike@kindwave.app')
)
INSERT INTO reactions (post_id, user_id, emoji)
SELECT 
  p.id,
  u.id,
  CASE WHEN ROW_NUMBER() OVER (PARTITION BY p.id ORDER BY RANDOM()) = 1 THEN 'heart'
       WHEN ROW_NUMBER() OVER (PARTITION BY p.id ORDER BY RANDOM()) = 2 THEN 'hands'
       ELSE 'smile' END
FROM posts p
CROSS JOIN users u
WHERE u.id != p.user_id
LIMIT 15;

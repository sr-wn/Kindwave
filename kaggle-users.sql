-- Create Kaggle demo users for testing
-- Create these auth users first in Supabase Dashboard with emails below

-- Kaggle Users to create:
-- 1. andrew@kaggle.com / password: andrew123
-- 2. daniel@kaggle.com / password: daniel123  
-- 3. owen@kaggle.com / password: owen123
-- 4. jeremy@kaggle.com / password: jeremy123
-- 5. yassine@kaggle.com / password: yassine123

-- After creating auth users, run this SQL:

-- Andrew Ng (AI Researcher)
INSERT INTO profiles (id, username, city)
SELECT 
  id,
  'Andrew Ng',
  'San Francisco'
FROM auth.users 
WHERE email = 'andrew@kaggle.com';

INSERT INTO posts (user_id, content, category, created_at)
SELECT 
  id,
  'Mentored a student who was struggling with deep learning concepts. Seeing their "aha!" moment was priceless! 🧠',
  'did',
  NOW() - INTERVAL '1 hour'
FROM auth.users 
WHERE email = 'andrew@kaggle.com';

-- Daniel Bourke (ML Educator)
INSERT INTO profiles (id, username, city)
SELECT 
  id,
  'Daniel Bourke',
  'Brisbane'
FROM auth.users 
WHERE email = 'daniel@kaggle.com';

INSERT INTO posts (user_id, content, category, created_at)
SELECT 
  id,
  'Someone shared their entire ML course notes with me for free. The data science community is amazing! 📚',
  'received',
  NOW() - INTERVAL '3 hours'
FROM auth.users 
WHERE email = 'daniel@kaggle.com';

-- Owen Zhang (Kaggle Master)
INSERT INTO profiles (id, username, city)
SELECT 
  id,
  'Owen Zhang',
  'New York'
FROM auth.users 
WHERE email = 'owen@kaggle.com';

INSERT INTO posts (user_id, content, category, created_at)
SELECT 
  id,
  'Watched a competitor help debug another participant''s code during a Kaggle competition. True sportsmanship! 🏆',
  'witnessed',
  NOW() - INTERVAL '5 hours'
FROM auth.users 
WHERE email = 'owen@kaggle.com';

-- Jeremy Howard (fast.ai Founder)
INSERT INTO profiles (id, username, city)
SELECT 
  id,
  'Jeremy Howard',
  'San Francisco'
FROM auth.users 
WHERE email = 'jeremy@kaggle.com';

INSERT INTO posts (user_id, content, category, created_at)
SELECT 
  id,
  'Created a free ML tutorial that helped 1000+ students start their AI journey. Education should be accessible to all! 🎓',
  'did',
  NOW() - INTERVAL '7 hours'
FROM auth.users 
WHERE email = 'jeremy@kaggle.com';

-- Yassine Alouffi (Data Scientist)
INSERT INTO profiles (id, username, city)
SELECT 
  id,
  'Yassine Alouffi',
  'London'
FROM auth.users 
WHERE email = 'yassine@kaggle.com';

INSERT INTO posts (user_id, content, category, created_at)
SELECT 
  id,
  'Received amazing feedback on my data visualization project from a complete stranger online. Constructive criticism helps us grow! 📊',
  'received',
  NOW() - INTERVAL '9 hours'
FROM auth.users 
WHERE email = 'yassine@kaggle.com';

-- Add diverse reactions to make it realistic
WITH all_users AS (
  SELECT id, email FROM auth.users 
  WHERE email IN ('demo@kindwave.app', 'sarah@kindwave.app', 'mike@kindwave.app', 
                  'emily@kindwave.app', 'alex@kindwave.app', 'andrew@kaggle.com', 
                  'daniel@kaggle.com', 'owen@kaggle.com', 'jeremy@kaggle.com', 'yassine@kaggle.com')
)
INSERT INTO reactions (post_id, user_id, emoji)
SELECT 
  p.id,
  u.id,
  CASE 
    WHEN RANDOM() < 0.4 THEN 'heart'
    WHEN RANDOM() < 0.7 THEN 'hands' 
    ELSE 'smile' 
  END
FROM posts p
CROSS JOIN all_users u
WHERE u.id != p.user_id
AND RANDOM() < 0.3  -- 30% chance each user reacts to each post
LIMIT 50;

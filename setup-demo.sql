-- Create profile for demo user
INSERT INTO profiles (id, username, city)
SELECT 
  id,
  'Demo User',
  'San Francisco'
FROM auth.users 
WHERE email = 'demo@kindwave.app';

-- Create sample posts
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

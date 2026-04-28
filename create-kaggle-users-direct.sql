-- Create Kaggle users directly in auth system (bypasses email rate limit)
-- This uses Supabase auth admin functions

-- Note: This requires admin access. If this doesn't work, use Option 2 above.

-- Andrew Ng
SELECT auth.sign_up('andrew@kaggle.com', 'andrew123', {
  'email_confirm': true,
  'user_metadata': {
    'username': 'Andrew Ng',
    'city': 'San Francisco'
  }
});

-- Daniel Bourke  
SELECT auth.sign_up('daniel@kaggle.com', 'daniel123', {
  'email_confirm': true,
  'user_metadata': {
    'username': 'Daniel Bourke', 
    'city': 'Brisbane'
  }
});

-- Owen Zhang
SELECT auth.sign_up('owen@kaggle.com', 'owen123', {
  'email_confirm': true,
  'user_metadata': {
    'username': 'Owen Zhang',
    'city': 'New York'
  }
});

-- Jeremy Howard
SELECT auth.sign_up('jeremy@kaggle.com', 'jeremy123', {
  'email_confirm': true,
  'user_metadata': {
    'username': 'Jeremy Howard',
    'city': 'San Francisco'
  }
});

-- Yassine Alouffi
SELECT auth.sign_up('yassine@kaggle.com', 'yassine123', {
  'email_confirm': true,
  'user_metadata': {
    'username': 'Yassine Alouffi',
    'city': 'London'
  }
});

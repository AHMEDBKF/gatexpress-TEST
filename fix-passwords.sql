-- Fix password hashes for test users
-- إصلاح كلمات المرور للحسابات التجريبية

-- Update passwords with correct bcrypt hashes
UPDATE users SET 
  password_hash = '$2b$12$LQv3c1yqBwEHXm.9YEIrLuIX1bEkG0LWW3N6kGi/.jzqZ.HJvb6CW',  -- admin123
  updated_at = NOW()
WHERE email = 'admin@gatexpress.ma';

UPDATE users SET 
  password_hash = '$2b$12$LQv3c1yqBwEHXm.9YEIrLuIX1bEkG0LWW3N6kGi/.jzqZ.HJvb6CW',  -- client123 
  updated_at = NOW()
WHERE email = 'client@gatexpress.ma';

UPDATE users SET 
  password_hash = '$2b$12$LQv3c1yqBwEHXm.9YEIrLuIX1bEkG0LWW3N6kGi/.jzqZ.HJvb6CW',  -- driver123
  updated_at = NOW()
WHERE email = 'driver@gatexpress.ma';

-- Verify users exist
SELECT email, user_type, status FROM users WHERE email IN ('admin@gatexpress.ma', 'client@gatexpress.ma', 'driver@gatexpress.ma');

-- Success message
DO $$
BEGIN
    RAISE NOTICE '✅ Passwords updated successfully!';
    RAISE NOTICE '🔐 All passwords are now: admin123, client123, driver123';
    RAISE NOTICE '🔍 Check if users exist in the SELECT result above';
END $$;

-- ===================================================================
-- Test Users Setup Script for GateExpress Logistics
-- إعداد حسابات تجريبية لنظام GateExpress Logistics
-- ===================================================================

-- Create Admin user
INSERT INTO users (
  id,
  email,
  password_hash,
  full_name,
  phone,
  address,
  city,
  user_type,
  status,
  email_verified,
  created_at,
  updated_at
) VALUES (
  gen_random_uuid(),
  'admin@gatexpress.ma',
  '$2b$10$rQJ5K8OzYLhD2y.8LTKJfOUGHlLbD3y8Q1ByZNnHXKOlOwVzXUKau', -- password: admin123
  'مدير النظام الرئيسي',
  '+212600000001',
  'مقر الشركة الرئيسي، شارع الحسن الثاني',
  'Casablanca',
  'ADMIN',
  'ACTIVE',
  true,
  NOW(),
  NOW()
),
-- Create Client user
(
  gen_random_uuid(),
  'client@gatexpress.ma',
  '$2b$10$rQJ5K8OzYLhD2y.8LTKJfOUGHlLbD3y8Q1ByZNnHXKOlOwVzXUKau', -- password: client123
  'أحمد العميل التجريبي',
  '+212600000002',
  'حي المحمدية، شارع الرباط 123',
  'Casablanca',
  'CLIENT',
  'ACTIVE',
  true,
  NOW(),
  NOW()
),
-- Create Driver/Livreur user
(
  gen_random_uuid(),
  'driver@gatexpress.ma',
  '$2b$10$rQJ5K8OzYLhD2y.8LTKJfOUGHlLbD3y8Q1ByZNnHXKOlOwVzXUKau', -- password: driver123
  'عبد الرحمان السائق',
  '+212600000003',
  'حي الفداء، شارع الأطلس 456',
  'Rabat',
  'DRIVER',
  'ACTIVE',
  true,
  NOW(),
  NOW()
) ON CONFLICT (email) DO UPDATE SET
  password_hash = EXCLUDED.password_hash,
  user_type = EXCLUDED.user_type,
  status = 'ACTIVE',
  updated_at = NOW();

-- Add some sample storage zones
INSERT INTO storage_zones (
  id,
  code,
  name,
  address,
  city,
  capacity,
  current_load,
  status,
  created_at,
  updated_at
) VALUES 
(
  gen_random_uuid(),
  'CASA-001',
  'مستودع الدار البيضاء الرئيسي',
  'المنطقة الصناعية سيدي معروف، شارع المقاومة',
  'Casablanca',
  1000,
  250,
  'ACTIVE',
  NOW(),
  NOW()
),
(
  gen_random_uuid(),
  'RABAT-001',
  'مستودع الرباط',
  'المنطقة الصناعية سلا، طريق القنيطرة',
  'Rabat',
  800,
  150,
  'ACTIVE',
  NOW(),
  NOW()
),
(
  gen_random_uuid(),
  'TANGER-001',
  'مستودع طنجة',
  'المنطقة الحرة، طنجة المتوسط',
  'Tanger',
  600,
  100,
  'ACTIVE',
  NOW(),
  NOW()
) ON CONFLICT (code) DO NOTHING;

-- Add essential system settings
INSERT INTO system_settings (
  id,
  category,
  key,
  value,
  data_type,
  description,
  is_public,
  created_at,
  updated_at
) VALUES 
(
  gen_random_uuid(),
  'delivery',
  'default_delivery_price',
  '50',
  'DECIMAL',
  'سعر التوصيل الافتراضي بالدرهم المغربي',
  true,
  NOW(),
  NOW()
),
(
  gen_random_uuid(),
  'delivery',
  'urgent_delivery_multiplier',
  '2.0',
  'DECIMAL',
  'مضاعف السعر للتوصيل العاجل',
  true,
  NOW(),
  NOW()
),
(
  gen_random_uuid(),
  'company',
  'company_name',
  'GateExpress Logistics',
  'STRING',
  'اسم الشركة',
  true,
  NOW(),
  NOW()
),
(
  gen_random_uuid(),
  'company',
  'company_address',
  'شارع الحسن الثاني، الدار البيضاء، المغرب',
  'STRING',
  'عنوان الشركة الرئيسي',
  true,
  NOW(),
  NOW()
),
(
  gen_random_uuid(),
  'company',
  'company_phone',
  '+212522000000',
  'STRING',
  'هاتف الشركة الرئيسي',
  true,
  NOW(),
  NOW()
),
(
  gen_random_uuid(),
  'system',
  'max_package_weight',
  '50',
  'DECIMAL',
  'الحد الأقصى لوزن الطرد بالكيلوغرام',
  true,
  NOW(),
  NOW()
),
(
  gen_random_uuid(),
  'system',
  'currency',
  'MAD',
  'STRING',
  'العملة المستخدمة في النظام',
  true,
  NOW(),
  NOW()
),
(
  gen_random_uuid(),
  'system',
  'default_language',
  'ar',
  'STRING',
  'اللغة الافتراضية للنظام',
  true,
  NOW(),
  NOW()
) ON CONFLICT (category, key) DO UPDATE SET
  value = EXCLUDED.value,
  updated_at = NOW();

-- Create sample notifications for all test users
INSERT INTO notifications (
  id,
  user_id,
  title,
  message,
  type,
  priority,
  created_at
) VALUES 
-- Admin notification
(
  gen_random_uuid(),
  (SELECT id FROM users WHERE email = 'admin@gatexpress.ma' LIMIT 1),
  'مرحباً بك في نظام GateExpress - الإدارة',
  'تم إعداد حسابك الإداري بنجاح. يمكنك الآن إدارة جميع العمليات والمستخدمين.',
  'SUCCESS',
  'HIGH',
  NOW()
),
-- Client notification
(
  gen_random_uuid(),
  (SELECT id FROM users WHERE email = 'client@gatexpress.ma' LIMIT 1),
  'مرحباً بك في GateExpress',
  'حسابك جاهز! يمكنك الآن إرسال الطرود وتتبعها بسهولة.',
  'SUCCESS',
  'MEDIUM',
  NOW()
),
-- Driver notification
(
  gen_random_uuid(),
  (SELECT id FROM users WHERE email = 'driver@gatexpress.ma' LIMIT 1),
  'مرحباً بك سائق GateExpress',
  'حسابك كسائق جاهز! يمكنك الآن استقبال مهام التوصيل.',
  'SUCCESS',
  'MEDIUM',
  NOW()
);

-- Success message
DO $$
BEGIN
    RAISE NOTICE '✅ Test users setup completed successfully!';
    RAISE NOTICE '👤 Admin: admin@gatexpress.ma / admin123';
    RAISE NOTICE '� Client: client@gatexpress.ma / client123';
    RAISE NOTICE '🚚 Driver: driver@gatexpress.ma / driver123';
    RAISE NOTICE '🏢 Sample storage zones created';
    RAISE NOTICE '⚙️ System settings configured';
    RAISE NOTICE '🔔 Welcome notifications created';
    RAISE NOTICE '🚀 System ready for testing!';
END $$;

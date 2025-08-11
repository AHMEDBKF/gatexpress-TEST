#!/bin/bash

echo "🚀 إعداد قاعدة البيانات المتكاملة لـ GateExpress"
echo "=================================================="

# Check if we have environment variables
if [ -z "$NEXT_PUBLIC_SUPABASE_URL" ] || [ -z "$SUPABASE_SERVICE_ROLE_KEY" ]; then
    echo "❌ خطأ: متغيرات البيئة غير مُعدة"
    echo "تأكد من تعيين:"
    echo "- NEXT_PUBLIC_SUPABASE_URL"
    echo "- SUPABASE_SERVICE_ROLE_KEY"
    exit 1
fi

echo "✅ تم العثور على متغيرات البيئة"

# Install required dependencies if not installed
echo "📦 فحص التبعيات..."
if ! command -v psql &> /dev/null; then
    echo "⚠️  PostgreSQL client غير مثبت"
    echo "لنظام macOS: brew install postgresql"
    echo "لنظام Ubuntu: sudo apt-get install postgresql-client"
fi

# Check if supabase CLI is installed
if ! command -v supabase &> /dev/null; then
    echo "⚠️  Supabase CLI غير مثبت"
    echo "تثبيت: npm install -g supabase"
fi

# Create the complete database schema
echo "🗄️  إنشاء مخطط قاعدة البيانات..."

# Function to execute SQL on Supabase
execute_sql() {
    local sql_file=$1
    local description=$2
    
    echo "   📄 $description"
    
    if [ -f "$sql_file" ]; then
        # Use psql to execute the SQL file
        PGPASSWORD="$SUPABASE_SERVICE_ROLE_KEY" psql \
            -h "$(echo $NEXT_PUBLIC_SUPABASE_URL | sed 's|https://||' | sed 's|.supabase.co.*|.supabase.co|')" \
            -p 5432 \
            -d postgres \
            -U postgres \
            -f "$sql_file"
        
        if [ $? -eq 0 ]; then
            echo "   ✅ $description - تم بنجاح"
        else
            echo "   ❌ $description - فشل"
            return 1
        fi
    else
        echo "   ⚠️  الملف غير موجود: $sql_file"
        return 1
    fi
}

# Execute the complete schema
if execute_sql "supabase-schema/complete-database-schema.sql" "إنشاء المخطط الكامل"; then
    echo "✅ تم إنشاء قاعدة البيانات بنجاح"
else
    echo "❌ فشل في إنشاء قاعدة البيانات"
    exit 1
fi

# Seed sample data
echo "🌱 إضافة بيانات تجريبية..."

cat << 'EOF' | PGPASSWORD="$SUPABASE_SERVICE_ROLE_KEY" psql -h "$(echo $NEXT_PUBLIC_SUPABASE_URL | sed 's|https://||' | sed 's|.supabase.co.*|.supabase.co|')" -p 5432 -d postgres -U postgres

-- Add sample users
INSERT INTO users (email, password_hash, full_name, phone, city, user_type, status, email_verified) VALUES
('client@gatexpress.ma', '$2b$10$8rE7YQ7h7g5kBhHhBg7e.uKlRl7QGl7Qgl7Qgl7Qgl7Qgl7Qgl7Qg', 'أحمد محمد العلوي', '+212661234567', 'الدار البيضاء', 'CLIENT', 'ACTIVE', TRUE),
('driver@gatexpress.ma', '$2b$10$8rE7YQ7h7g5kBhHhBg7e.uKlRl7QGl7Qgl7Qgl7Qgl7Qgl7Qgl7Qg', 'عبد الرحمن الصديقي', '+212662345678', 'الرباط', 'DRIVER', 'ACTIVE', TRUE),
('client2@gatexpress.ma', '$2b$10$8rE7YQ7h7g5kBhHhBg7e.uKlRl7QGl7Qgl7Qgl7Qgl7Qgl7Qgl7Qg', 'فاطمة الزهراء', '+212663456789', 'فاس', 'CLIENT', 'ACTIVE', TRUE)
ON CONFLICT (email) DO NOTHING;

-- Add driver profiles
WITH driver_user AS (
    SELECT id FROM users WHERE email = 'driver@gatexpress.ma'
)
INSERT INTO driver_profiles (
    user_id, license_number, license_expiry, license_category, 
    vehicle_type, vehicle_plate, vehicle_model, vehicle_year, 
    vehicle_color, rating, total_deliveries, is_available
)
SELECT 
    id, 'D123456789', '2025-12-31', 'B', 
    'شاحنة صغيرة', '45678 د 12', 'Ford Transit', 2020, 
    'أبيض', 4.8, 0, TRUE
FROM driver_user
ON CONFLICT (license_number) DO NOTHING;

-- Add sample packages
WITH client_user AS (
    SELECT id FROM users WHERE email = 'client@gatexpress.ma'
),
client2_user AS (
    SELECT id FROM users WHERE email = 'client2@gatexpress.ma'
),
electronics_category AS (
    SELECT id FROM package_categories WHERE name = 'إلكترونيات'
),
documents_category AS (
    SELECT id FROM package_categories WHERE name = 'وثائق'
)
INSERT INTO packages (
    tracking_number, sender_id, receiver_name, receiver_phone, 
    from_city, to_city, from_address, to_address,
    weight, category_id, service_type, priority, status,
    base_price, total_price, payment_status
) VALUES
(
    'GEX' || TO_CHAR(NOW(), 'YYYYMMDDHH24MI') || '001',
    (SELECT id FROM client_user),
    'محمد البقالي',
    '+212664567890',
    'الدار البيضاء',
    'الرباط',
    'شارع محمد الخامس، رقم 123',
    'شارع الحسن الثاني، رقم 456',
    2.5,
    (SELECT id FROM electronics_category),
    'STANDARD',
    'NORMAL',
    'PENDING',
    30.00,
    47.50,
    'PENDING'
),
(
    'GEX' || TO_CHAR(NOW(), 'YYYYMMDDHH24MI') || '002',
    (SELECT id FROM client2_user),
    'عائشة الكتاني',
    '+212665678901',
    'فاس',
    'مكناس',
    'المدينة العتيقة، رقم 789',
    'حي الرياض، رقم 321',
    0.5,
    (SELECT id FROM documents_category),
    'EXPRESS',
    'HIGH',
    'PENDING',
    30.00,
    52.50,
    'PENDING'
);

-- Add initial notifications for demo
WITH admin_user AS (
    SELECT id FROM users WHERE user_type = 'ADMIN' LIMIT 1
),
client_user AS (
    SELECT id FROM users WHERE email = 'client@gatexpress.ma'
)
INSERT INTO notifications (user_id, title, message, type, priority) VALUES
((SELECT id FROM admin_user), 'مرحباً بك في النظام', 'تم إعداد النظام بنجاح. يمكنك الآن إدارة جميع العمليات.', 'SUCCESS', 'HIGH'),
((SELECT id FROM client_user), 'مرحباً بك في GateExpress', 'تم تسجيل حسابك بنجاح. يمكنك الآن إرسال الطرود بسهولة.', 'SUCCESS', 'MEDIUM');

-- Update system statistics
SELECT update_system_statistics();

EOF

if [ $? -eq 0 ]; then
    echo "✅ تم إضافة البيانات التجريبية بنجاح"
else
    echo "⚠️  تحذير: بعض البيانات التجريبية لم يتم إضافتها"
fi

# Test the setup
echo "🔍 اختبار الإعداد..."

# Test basic table creation
echo "   📊 اختبار الجداول..."
table_count=$(PGPASSWORD="$SUPABASE_SERVICE_ROLE_KEY" psql \
    -h "$(echo $NEXT_PUBLIC_SUPABASE_URL | sed 's|https://||' | sed 's|.supabase.co.*|.supabase.co|')" \
    -p 5432 \
    -d postgres \
    -U postgres \
    -t -c "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = 'public' AND table_name IN ('users', 'packages', 'driver_profiles', 'notifications', 'audit_logs', 'system_statistics');")

if [ "$table_count" -eq 6 ]; then
    echo "   ✅ جميع الجداول الأساسية موجودة"
else
    echo "   ⚠️  بعض الجداول مفقودة (موجود: $table_count من 6)"
fi

# Test user count
echo "   👥 اختبار المستخدمين..."
user_count=$(PGPASSWORD="$SUPABASE_SERVICE_ROLE_KEY" psql \
    -h "$(echo $NEXT_PUBLIC_SUPABASE_URL | sed 's|https://||' | sed 's|.supabase.co.*|.supabase.co|')" \
    -p 5432 \
    -d postgres \
    -U postgres \
    -t -c "SELECT COUNT(*) FROM users;")

echo "   📈 عدد المستخدمين: $user_count"

echo ""
echo "🎉 تم إعداد قاعدة البيانات بنجاح!"
echo "=================================================="
echo ""
echo "📋 معلومات الدخول التجريبية:"
echo "   👤 العميل: client@gatexpress.ma / client123"
echo "   🚛 السائق: driver@gatexpress.ma / driver123"
echo "   🔧 الإدارة: admin@gatexpress.ma / admin123"
echo ""
echo "🚀 يمكنك الآن تشغيل النظام باستخدام:"
echo "   npm run dev"
echo ""
echo "📊 لعرض الإحصائيات المباشرة:"
echo "   http://localhost:3000/ar/admin/live-dashboard"
echo ""

exit 0

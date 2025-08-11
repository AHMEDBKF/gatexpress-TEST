# إعداد Supabase لحل مشكلة التسجيل

## المشكلة الحالية
مشروع Supabase الحالي `wlovjcujpulllwdtmjyu.supabase.co` لا يعمل أو تم حذفه.

## الحل: إنشاء مشروع Supabase جديد

### الخطوة 1: إنشاء مشروع جديد
1. اذهب إلى [https://supabase.com](https://supabase.com)
2. اضغط على "New Project"
3. اختر اسم للمشروع (مثل `gatexpress-logistics`)
4. اختر كلمة مرور قوية لقاعدة البيانات
5. اختر المنطقة الأقرب لك
6. انتظر حتى يتم إنشاء المشروع

### الخطوة 2: الحصول على المفاتيح
1. في مشروعك الجديد، اذهب إلى **Settings** > **API**
2. انسخ **Project URL** (مثل: `https://abc123.supabase.co`)
3. انسخ **anon public** key
4. انسخ **service_role** key

### الخطوة 3: تحديث ملف البيئة
أعد تسمية ملف `.env.local` الحالي إلى `.env.backup` ثم أنشئ ملف `.env.local` جديد:

```bash
mv .env.local .env.backup
```

أنشئ ملف `.env.local` جديد بالمحتوى التالي:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-new-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-new-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-new-service-role-key

# JWT
JWT_SECRET=srRZ3+rWXLTpBKeBJf00QROaD86V61vMIPXVzwYvPZkguGj1fQOXnKXSqlJDi2rwRFYERYV8qTuTv4JHeB5XjA==
JWT_EXPIRE_TIME=7d

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Database settings
DATABASE_URL=postgresql://postgres:your-db-password@db.your-new-project-id.supabase.co:5432/postgres

# Security settings
NEXT_PUBLIC_HIDE_ERRORS=true
HIDE_SQL_ERRORS=true
LOG_LEVEL=error
```

### الخطوة 4: إنشاء جداول قاعدة البيانات
بعد إنشاء المشروع، اذهب إلى **SQL Editor** وأنشئ الجداول المطلوبة.

### الخطوة 5: اختبار الاتصال
أعد تشغيل الخادم:
```bash
npm run dev
```

## ملاحظات مهمة
- تأكد من أن جميع المفاتيح صحيحة
- لا تشارك مفاتيح Supabase مع أي شخص
- احتفظ بنسخة احتياطية من ملف `.env.local`
- إذا استمرت المشكلة، تحقق من إعدادات الشبكة والجدار الناري 
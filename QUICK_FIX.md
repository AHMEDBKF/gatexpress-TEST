# إصلاح سريع لمشكلة التسجيل

## المشكلة
```
TypeError: fetch failed
Could not resolve host: wlovjcujpulllwdtmjyu.supabase.co
```

## الحل السريع

### 1. إنشاء مشروع Supabase جديد
- اذهب إلى [https://supabase.com](https://supabase.com)
- أنشئ مشروع جديد
- احصل على URL والمفاتيح

### 2. تحديث ملف البيئة
أعد تسمية الملف الحالي:
```bash
mv .env.local .env.backup
```

أنشئ ملف `.env.local` جديد:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-new-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-new-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-new-service-role-key
JWT_SECRET=srRZ3+rWXLTpBKeBJf00QROaD86V61vMIPXVzwYvPZkguGj1fQOXnKXSqlJDi2rwRFYERYV8qTuTv4JHeB5XjA==
JWT_EXPIRE_TIME=7d
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. إنشاء قاعدة البيانات
- في Supabase، اذهب إلى SQL Editor
- انسخ محتوى ملف `supabase-schema/setup_database.sql`
- شغل الكود

### 4. إعادة تشغيل الخادم
```bash
npm run dev
```

## ملاحظة
المشروع الحالي `wlovjcujpulllwdtmjyu.supabase.co` لا يعمل أو تم حذفه. 
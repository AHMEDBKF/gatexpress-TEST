# د## 🔑 بيانات الإدارة الافتراضية (Default Admin Credentials)

**للوصول إلى لوحة التحكم الإدارية:**
- **الرابط**: `http://localhost:3000/admin/dashboard`
- **البريد الإلكتروني**: `admin@gatexpress.ma`
- **كلمة المرور**: `admin123`

**خطوات الوصول:**
1. ✅ تأكد من نشر قاعدة البيانات (الخطوة 2 أدناه)
2. ✅ شغل الملف `supabase schma/setup-admin-user.sql` في Supabase SQL Editor
3. ✅ سجل دخول على `http://localhost:3000/fr/signin`

## ⚡ الحالة الحالية (Current Status)
- ✅ **Supabase معدّ ويعمل** - جميع المفاتيح صحيحة
- ✅ **الخادم يعمل** - `http://localhost:3000`
- 🔄 **يحتاج**: نشر مخطط قاعدة البيانات
- 🔄 **يحتاج**: إنشاء المستخدم الإداريظام GateExpress Logistics
# GateExpress Logistics Setup Guide

## � بيانات الإدارة الافتراضية (Default Admin Credentials)

**للوصول إلى لوحة التحكم الإدارية:**
- **الرابط**: `http://localhost:3000/admin/dashboard`
- **البريد الإلكتروني**: `admin@gatexpress.ma`
- **كلمة المرور**: `admin123`

**خطوات الوصول:**
1. تأكد من نشر قاعدة البيانات (الخطوة 2 أدناه)
2. شغل الملف `supabase schma/setup-admin-user.sql` في Supabase SQL Editor
3. سجل دخول على `http://localhost:3000/fr/signin`

---

## �🚀 الخطوات المطلوبة (Required Steps)

### 1. إعداد Supabase (Supabase Setup)

#### أ) إنشاء حساب جديد:
1. اذهب إلى [supabase.com](https://supabase.com)
2. أنشئ حساب جديد
3. أنشئ مشروع جديد (New Project)
4. اختر اسم المشروع: `gateexpress-logistics`
5. اختر كلمة مرور قوية للقاعدة
6. اختر المنطقة الأقرب لك

#### ب) الحصول على المفاتيح:
1. اذهب إلى Settings → API
2. انسخ المعلومات التالية:
   - `Project URL`
   - `anon/public key`
   - `service_role key` (سري - لا تشاركه)

#### ج) تحديث ملف البيئة:
افتح ملف `.env.local` وضع المعلومات الحقيقية:

```env
# Working Supabase Configuration for GateExpress
NEXT_PUBLIC_SUPABASE_URL=https://wlovjcujpulllwdtmjyu.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indsb3ZqY3VqcHVsbGx3ZHRtanl1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTIwMTQ0MDYsImV4cCI6MjA2NzU5MDQwNn0.pBRatsISFYcvQQGF8A3d3narLDvsQGlzUWvvFVZazbM
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indsb3ZqY3VqcHVsbGx3ZHRtanl1Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MjAxNDQwNiwiZXhwIjoyMDY3NTkwNDA2fQ.SiAS9rZMKbfeKGI31iMwq5-1sZZHqbEnV0qppshjmjc
JWT_SECRET=srRZ3+rWXLTpBKeBJf00QROaD86V61vMIPXVzwYvPZkguGj1fQOXnKXSqlJDi2rwRFYERYV8qTuTv4JHeB5XjA==

# Database Connection Info (for reference)
# Host: db.wlovjcujpulllwdtmjyu.supabase.co
# Port: 5432
# Database: postgres
# User: postgres
# Password: ufHdIUtLw5Oah09a
```

✅ **هذه المعلومات صحيحة ومُحدثة - النظام جاهز للعمل!**

### 2. نشر قاعدة البيانات (Database Deployment)

#### أ) فتح SQL Editor في Supabase:
1. اذهب إلى [Supabase Dashboard](https://supabase.com/dashboard/project/wlovjcujpulllwdtmjyu)
2. اذهب إلى SQL Editor في القائمة الجانبية
3. أنشئ استعلام جديد (New Query)

#### ب) نشر المخطط الشامل:
انسخ محتوى الملف `supabase schma/gateexpress-complete-schema.sql` وشغله في SQL Editor

#### ج) إنشاء المستخدم الإداري:
بعد نشر المخطط، شغل الملف `supabase schma/setup-admin-user.sql` لإنشاء المستخدم الإداري

#### د) التحقق من النشر:
تأكد من إنشاء الجداول التالية:
- ✅ users (المستخدمين)
- ✅ packages (الطرود)
- ✅ storage_zones (مناطق التخزين)
- ✅ delivery_routes (طرق التوصيل)
- ✅ notifications (الإشعارات)
- ✅ audit_logs (سجلات المراجعة)
- ✅ system_settings (إعدادات النظام)

### 3. إعداد المصادقة (Authentication Setup)

#### أ) في Supabase - Authentication:
1. اذهب إلى Authentication → Settings
2. فعل Email authentication
3. أضف الـ Site URL: `http://localhost:3000`
4. أضف Redirect URLs:
   - `http://localhost:3000/api/auth/callback`
   - `http://localhost:3000/admin/dashboard`

#### ب) إعداد Row Level Security (RLS):
تم تضمينه في مخطط قاعدة البيانات

### 4. اختبار النظام (System Testing)

#### أ) إعادة تشغيل الخادم:
```bash
npm run dev
```
**الخادم يعمل الآن على**: `http://localhost:3000`

#### ب) اختبار التسجيل:
1. اذهب إلى `http://localhost:3000/fr/register/client`
2. أنشئ حساب جديد
3. تحقق من إنشاء المستخدم في قاعدة البيانات

#### ج) اختبار تسجيل الدخول:
1. اذهب إلى `http://localhost:3000/fr/signin`
2. سجل دخول بالحساب الذي أنشأته
3. تحقق من الوصول للوحة التحكم

#### د) اختبار لوحة الإدارة:
1. أنشئ مستخدم إداري في قاعدة البيانات:
```sql
-- Use this script: supabase schma/setup-admin-user.sql
-- Or manually create admin user:
UPDATE users SET user_type = 'ADMIN' WHERE email = 'admin@gatexpress.ma';
```

**بيانات المدير الافتراضية:**
- **البريد الإلكتروني**: `admin@gatexpress.ma`
- **كلمة المرور**: `admin123`

2. سجل دخول بهذه البيانات واذهب إلى `/admin/dashboard`
3. تحقق من عمل جميع الميزات في لوحة التحكم

## 🔧 إصلاح المشاكل الشائعة

### مشكلة اتصال قاعدة البيانات:
- تأكد من صحة مفاتيح Supabase في `.env.local`
- تحقق من تفعيل RLS policies
- تأكد من نشر المخطط بالكامل

### مشكلة المصادقة:
- تحقق من إعدادات Authentication في Supabase
- تأكد من صحة JWT_SECRET
- تحقق من Site URLs

### مشاكل الواجهة:
- تم إصلاح متغيرات الحالة المفقودة في لوحة الإدارة
- تأكد من تطابق أسماء الحقول مع قاعدة البيانات

## 📁 ملفات مهمة تم إنشاؤها/تحديثها:

1. `lib/supabase.ts` - إعدادات الاتصال وأنواع البيانات
2. `lib/supabase-service.ts` - خدمات قاعدة البيانات
3. `app/admin/dashboard/page.tsx` - لوحة تحكم الإدارة
4. `supabase schma/gateexpress-complete-schema.sql` - مخطط قاعدة البيانات الشامل
5. `.env.local` - متغيرات البيئة

## 🎯 النتيجة المتوقعة:

بعد إكمال هذه الخطوات ستحصل على:
- ✅ نظام مصادقة كامل
- ✅ لوحة تحكم إدارية شاملة
- ✅ إدارة المستخدمين والطرود
- ✅ نظام إشعارات
- ✅ تتبع شامل للعمليات
- ✅ أمان متقدم مع RLS

## 📞 الدعم:
إذا واجهت أي مشاكل، تأكد من:
1. صحة مفاتيح Supabase
2. نشر مخطط قاعدة البيانات
3. إعادة تشغيل الخادم بعد تحديث `.env.local`

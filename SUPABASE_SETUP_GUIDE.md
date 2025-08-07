# 🚀 إعداد Supabase لنظام GateExpress Logistics

## 📋 الخطوات المطلوبة:

### 1. إنشاء مشروع Supabase جديد

1. اذهب إلى [supabase.com](https://supabase.com)
2. اضغط "Start your project"
3. سجل دخول أو أنشئ حساب جديد
4. اضغط "New Project"
5. املأ البيانات:
   - **Name**: GateExpress Logistics
   - **Database Password**: اختر كلمة مرور قوية واحتفظ بها
   - **Region**: اختر أقرب منطقة (مثل Frankfurt للمغرب)
6. اضغط "Create new project"

### 2. الحصول على مفاتيح المشروع

بعد إنشاء المشروع:

1. اذهب إلى **Settings** > **API**
2. انسخ هذه القيم:
   - **URL**: `https://your-project-ref.supabase.co`
   - **anon public**: `eyJhbG...` (المفتاح العام)
   - **service_role**: `eyJhbG...` (مفتاح الخدمة - **سري جداً**)

### 3. تحديث ملف .env

افتح ملف `.env` في مشروعك وحدث هذه القيم:

\`\`\`env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL="https://your-project-ref.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key-here"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key-here"
\`\`\`

### 4. إنشاء الجداول

1. في Supabase Dashboard، اذهب إلى **SQL Editor**
2. اضغط "New query"
3. انسخ محتويات ملف `scripts/supabase-schema.sql`
4. الصق الكود في المحرر
5. اضغط "Run" لتنفيذ الـ SQL

### 5. تشغيل النظام مع Supabase

بعد إعداد Supabase، يمكنك اختبار النظام:

#### تفعيل Supabase APIs (مؤقتاً للاختبار):

\`\`\`bash
# نسخ API routes الحالية
cp app/api/auth/register/route.ts app/api/auth/register-backup.ts
cp app/api/auth/login/route.ts app/api/auth/login-backup.ts

# استخدام النسخ الجديدة
cp app/api/auth/register-supabase/route.ts app/api/auth/register/route.ts
cp app/api/auth/login-supabase/route.ts app/api/auth/login/route.ts
\`\`\`

#### تشغيل السيرفر:

\`\`\`bash
npm run dev
\`\`\`

### 6. ميزات Supabase الإضافية

#### Real-time Subscriptions:
- ✅ إشعارات فورية للمستخدمين
- ✅ تحديثات حالة الطرود في الوقت الفعلي
- ✅ تزامن البيانات عبر النوافذ المتعددة

#### Row Level Security (RLS):
- ✅ حماية البيانات على مستوى الصفوف
- ✅ المستخدمون يرون بياناتهم فقط
- ✅ الإداريون لديهم صلاحيات كاملة

#### Storage:
- ✅ رفع وتخزين الملفات (صور الهوية، إثباتات التوصيل)
- ✅ تحسين الصور تلقائياً
- ✅ CDN مدمج للأداء السريع

#### Authentication:
- ✅ تسجيل دخول متقدم مع OAuth
- ✅ إدارة كلمات المرور
- ✅ التحقق من البريد الإلكتروني

## 🔄 الانتقال من Prisma إلى Supabase

### الاختلافات الرئيسية:

| الميزة | Prisma + SQLite | Supabase + PostgreSQL |
|-------|---------------|----------------------|
| **قاعدة البيانات** | ملف محلي | PostgreSQL سحابي |
| **Real-time** | ❌ | ✅ |
| **Storage** | ❌ | ✅ |
| **Authentication** | مخصص | مدمج |
| **Scaling** | محدود | لا محدود |
| **Backup** | يدوي | تلقائي |
| **Cost** | مجاني | مجاني + مدفوع |

### نقل البيانات الموجودة:

إذا كان لديك بيانات في SQLite:

\`\`\`bash
# تصدير البيانات من Prisma
npx prisma db seed

# استيراد للـ Supabase (ستحتاج لتحويل الـ SQL)
\`\`\`

## 🎯 الخطوات التالية

1. **✅ إعداد Supabase** (هذا المستند)
2. **🔄 تحديث APIs** (جاري العمل عليها)
3. **📱 إضافة Real-time** (الإشعارات الفورية)
4. **📁 Storage للملفات** (رفع الصور والمستندات)
5. **🔐 تحسين الأمان** (OAuth + 2FA)

## 📞 المساعدة

إذا واجهت أي مشاكل:
1. تأكد من أن مفاتيح Supabase صحيحة
2. تحقق من أن الجداول تم إنشاؤها بنجاح
3. راجع **Logs** في Supabase Dashboard
4. تأكد من أن RLS policies مفعلة

---

**ملاحظة**: Supabase أقوى بكثير من SQLite المحلي ويوفر ميزات احترافية للإنتاج! 🚀

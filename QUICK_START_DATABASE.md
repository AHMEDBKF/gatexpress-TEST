# 🚀 Quick Start Guide - Real Database System

## تم تفعيل قاعدة البيانات الحقيقية! ✅

### 🔧 إعداد سريع

1. **تشغيل إعداد قاعدة البيانات**:
```bash
npm run db:setup
```

2. **تشغيل المشروع**:
```bash
npm run dev
```

3. **فتح المتصفح**:
```
http://localhost:3000
```

### 🔑 بيانات الاختبار

| النوع | البريد الإلكتروني | كلمة المرور |
|-------|------------------|-------------|
| **مدير** | admin@gatexpress.ma | admin123 |
| **عميل** | ahmed.hassan@email.com | client123 |
| **سائق** | youssef.driver@email.com | driver123 |

### 🧪 اختبار APIs

#### تسجيل الدخول
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@gatexpress.ma","password":"admin123"}'
```

#### جلب المستخدمين (يحتاج Token)
```bash
curl -X GET http://localhost:3000/api/admin/users \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

#### التسجيل الجديد
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "محمد الجديد",
    "email": "mohammed@example.com",
    "password": "Test123!@#",
    "phone": "+212600123456",
    "userType": "CLIENT",
    "city": "الرباط",
    "address": "شارع الاستقلال"
  }'
```

### 🗄️ إدارة قاعدة البيانات

```bash
# فتح Prisma Studio
npm run db:studio

# رفع تغييرات المخطط
npm run db:push

# إعادة تعيين قاعدة البيانات
npm run db:reset

# توليد Prisma Client
npm run db:generate
```

### 🔍 ميزات جديدة

✅ **نظام مصادقة حقيقي** - JWT tokens
✅ **حماية كلمات المرور** - bcrypt encryption  
✅ **إدارة المستخدمين** - Create, Read, Update
✅ **التحكم في الوصول** - Role-based permissions
✅ **قاعدة بيانات حقيقية** - SQLite (قابلة للتطوير لـ PostgreSQL)
✅ **إحصائيات فورية** - User analytics & dashboard data
✅ **تسجيل دخول آمن** - Status validation & proper error handling

### 🛠️ التطوير

- **Schema Changes**: عدّل `prisma/schema.prisma` ثم `npm run db:push`
- **New Data**: عدّل `lib/database-seed.ts` ثم `npm run db:seed`
- **Database Reset**: `npm run db:reset` لإعادة البدء

### 📊 المراقبة

- **Database**: `npm run db:studio` - لمراقبة البيانات
- **Logs**: تحقق من console للـ authentication logs
- **Errors**: APIs ترجع error messages واضحة بالعربية

---

**🎉 النظام جاهز للاختبار والتطوير!**

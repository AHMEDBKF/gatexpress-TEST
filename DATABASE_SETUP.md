# إعداد قاعدة البيانات - GateExpress Logistics

## 1. إختيار قاعدة البيانات

### PostgreSQL (الموصى به)
```bash
# تثبيت PostgreSQL
brew install postgresql

# بدء الخدمة
brew services start postgresql

# إنشاء قاعدة البيانات
createdb gatexpress_db
```

### Prisma ORM Setup
```bash
# تثبيت Prisma
npm install prisma @prisma/client
npm install -D prisma

# إنشاء Prisma schema
npx prisma init
```

## 2. Schema Design

### Users Table
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  password_hash VARCHAR(255) NOT NULL,
  user_type VARCHAR(20) CHECK (user_type IN ('client', 'driver', 'admin')),
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'suspended', 'rejected')),
  rejection_reason TEXT,
  city VARCHAR(100),
  address TEXT,
  storage_preference BOOLEAN DEFAULT false,
  license_number VARCHAR(50),
  vehicle_type VARCHAR(20),
  vehicle_plate VARCHAR(20),
  rating DECIMAL(2,1) DEFAULT 0.0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Packages Table
```sql
CREATE TABLE packages (
  id SERIAL PRIMARY KEY,
  tracking_number VARCHAR(50) UNIQUE NOT NULL,
  client_id INTEGER REFERENCES users(id),
  driver_id INTEGER REFERENCES users(id),
  from_address TEXT NOT NULL,
  to_address TEXT NOT NULL,
  recipient_name VARCHAR(255),
  recipient_phone VARCHAR(20),
  status VARCHAR(20) DEFAULT 'pending',
  priority VARCHAR(10) DEFAULT 'medium',
  delivery_type VARCHAR(20) DEFAULT 'immediate',
  weight DECIMAL(8,2),
  dimensions JSONB,
  value DECIMAL(10,2),
  storage_zone_id INTEGER REFERENCES storage_zones(id),
  storage_start_date TIMESTAMP,
  storage_end_date TIMESTAMP,
  delivery_fee DECIMAL(8,2),
  storage_fee DECIMAL(8,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Storage Zones Table
```sql
CREATE TABLE storage_zones (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  type VARCHAR(20) CHECK (type IN ('ambient', 'refrigerated', 'frozen')),
  capacity INTEGER NOT NULL,
  current_usage INTEGER DEFAULT 0,
  temperature_range VARCHAR(50),
  humidity_range VARCHAR(50),
  hourly_rate DECIMAL(8,2),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Deliveries Table
```sql
CREATE TABLE deliveries (
  id SERIAL PRIMARY KEY,
  package_id INTEGER REFERENCES packages(id),
  driver_id INTEGER REFERENCES users(id),
  scheduled_date DATE,
  scheduled_time TIME,
  status VARCHAR(20) DEFAULT 'scheduled',
  pickup_location TEXT,
  delivery_location TEXT,
  estimated_duration INTEGER, -- in minutes
  actual_start_time TIMESTAMP,
  actual_end_time TIMESTAMP,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Notifications Table
```sql
CREATE TABLE notifications (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  type VARCHAR(20),
  priority VARCHAR(10) DEFAULT 'medium',
  is_read BOOLEAN DEFAULT false,
  action_required BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 3. Environment Variables
```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/gatexpress_db"

# Authentication
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRE_TIME="7d"

# External APIs
GOOGLE_MAPS_API_KEY="your-google-maps-api-key"
SMS_API_KEY="your-sms-provider-api-key"
EMAIL_API_KEY="your-email-provider-api-key"

# Storage
UPLOAD_DIR="/uploads"
MAX_FILE_SIZE="10MB"

# App Settings
NODE_ENV="production"
NEXT_PUBLIC_BASE_URL="https://yourdomain.com"
```

## 4. Migration Commands
```bash
# تطبيق التغييرات
npx prisma db push

# إنشاء migration
npx prisma migrate dev --name init

# إنشاء Prisma Client
npx prisma generate
```

## 5. Data Seeding
```javascript
// prisma/seed.js
const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  // إنشاء المدير الرئيسي
  await prisma.users.create({
    data: {
      full_name: 'مدير النظام',
      email: 'admin@gatexpress.ma',
      password_hash: await bcrypt.hash('admin123', 10),
      user_type: 'admin',
      status: 'active'
    }
  })
  
  // إنشاء مناطق التخزين
  await prisma.storage_zones.createMany({
    data: [
      {
        name: 'منطقة التخزين العادي',
        type: 'ambient',
        capacity: 1000,
        temperature_range: '15-25°C',
        hourly_rate: 5.00
      },
      {
        name: 'منطقة التبريد',
        type: 'refrigerated', 
        capacity: 500,
        temperature_range: '2-8°C',
        hourly_rate: 10.00
      }
    ]
  })
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
```

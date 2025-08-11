# 🚀 GateExpress Logistics - Production Deployment Guide

## ✅ Current Status
- ✅ Authentication system working (Supabase + Local fallback)
- ✅ Client dashboard functional
- ✅ Registration & Login working
- ✅ Multi-language support (AR/FR/EN/ES)
- ✅ Responsive design
- ✅ Real-time features ready

## 🏗️ Production Setup Steps

### 1. Environment Configuration
Create production `.env.local`:

```bash
# Production Supabase Configuration
SUPABASE_URL=https://your-production-project.supabase.co
SUPABASE_ANON_KEY=your-production-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Production Database
DATABASE_URL=postgresql://postgres:your-password@db.your-project.supabase.co:5432/postgres

# Security (Generate new keys for production)
JWT_SECRET=your-long-random-secret-key
NEXTAUTH_SECRET=your-nextauth-secret
NEXTAUTH_URL=https://your-domain.com

# Production URLs
NEXT_PUBLIC_APP_URL=https://your-domain.com
NEXT_PUBLIC_API_URL=https://your-domain.com/api

# Email Service (Production)
EMAIL_USER=noreply@your-domain.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=GateExpress <noreply@your-domain.com>

# SMS Service (Production)
SMS_API_KEY=your-production-sms-key
SMS_SERVICE_URL=https://your-sms-provider.com/api

# Production Settings
NODE_ENV=production
NEXT_PUBLIC_HIDE_ERRORS=true
HIDE_SQL_ERRORS=true
LOG_LEVEL=error
```

### 2. Database Setup (Supabase Production)

#### A. Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Choose closest region to your users
4. Save credentials

#### B. Setup Database Schema
Run this SQL in Supabase SQL Editor:

```sql
-- Enable RLS
ALTER TABLE auth.users ENABLE ROW LEVEL SECURITY;

-- Create profiles table
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE,
  full_name TEXT,
  phone TEXT,
  address TEXT,
  city TEXT,
  user_type TEXT DEFAULT 'CLIENT',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (id)
);

-- Create packages table
CREATE TABLE public.packages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  destination TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  price DECIMAL(10,2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR ALL USING (auth.uid() = id);

CREATE POLICY "Users can view own packages" ON public.packages
  FOR ALL USING (auth.uid() = user_id);

-- Create function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user() 
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, phone, address, city, user_type)
  VALUES (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'phone',
    new.raw_user_meta_data->>'address',
    new.raw_user_meta_data->>'city',
    new.raw_user_meta_data->>'user_type'
  );
  RETURN new;
END;
$$ language plpgsql security definer;

-- Create trigger
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
```

### 3. Build for Production

```bash
# Install dependencies
npm install

# Build the application
npm run build

# Test production build locally
npm start
```

### 4. Deployment Options

#### Option A: Vercel (Recommended)
1. Connect GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on git push

#### Option B: Netlify
1. Connect repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `.next`
4. Add environment variables

#### Option C: VPS/Server
```bash
# On your server
git clone your-repo
cd your-repo
npm install
npm run build
pm2 start npm --name "gatexpress" -- start
```

### 5. Domain & SSL
1. Point domain to your hosting provider
2. Enable SSL certificate
3. Update NEXT_PUBLIC_APP_URL

### 6. Production Checklist

#### Security
- [ ] Change all default passwords
- [ ] Generate new JWT secrets
- [ ] Enable Supabase RLS policies
- [ ] Set up proper CORS
- [ ] Enable rate limiting

#### Performance
- [ ] Enable image optimization
- [ ] Set up CDN for static assets
- [ ] Configure caching headers
- [ ] Optimize database queries

#### Monitoring
- [ ] Set up error tracking (Sentry)
- [ ] Configure analytics
- [ ] Set up uptime monitoring
- [ ] Enable logging

#### Backup
- [ ] Set up database backups
- [ ] Configure file storage backups
- [ ] Document recovery procedures

## 🔧 Production Scripts

### Health Check Endpoint
Add to `pages/api/health.ts`:

```typescript
export default function handler(req: any, res: any) {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version
  })
}
```

### Production Build Script
Add to `package.json`:

```json
{
  "scripts": {
    "build:prod": "NODE_ENV=production next build",
    "start:prod": "NODE_ENV=production next start -p 3000",
    "deploy": "npm run build:prod && pm2 restart gatexpress"
  }
}
```

## 📊 Monitoring & Analytics

### Error Tracking
```bash
npm install @sentry/nextjs
```

### Analytics
```bash
npm install @vercel/analytics
```

## 🚀 Go Live!

1. Complete all checklist items
2. Test thoroughly in staging
3. Update DNS records
4. Deploy to production
5. Monitor for issues

Your GateExpress Logistics platform is ready for production! 🎉

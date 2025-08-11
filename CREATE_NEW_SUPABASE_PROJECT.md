# 🚀 Create New Supabase Project - Complete Guide

## ⚠️ Current Situation
Your current Supabase project `wlovjcujpulllwdtmjyu.supabase.co` appears to be inactive or deleted. This guide will help you create a new one.

## 📋 Step-by-Step Instructions

### 1. Create New Supabase Project

1. **Go to Supabase Dashboard**
   - Visit [https://supabase.com](https://supabase.com)
   - Click "Start your project" or "Sign In" if you have an account

2. **Create New Project**
   - Click "New Project"
   - Choose your organization
   - Enter project details:
     - **Name**: `gatexpress-logistics` (or your preferred name)
     - **Database Password**: Create a strong password (save it!)
     - **Region**: Choose closest to your users
     - **Pricing Plan**: Free tier is fine to start

3. **Wait for Setup**
   - Project creation takes 2-3 minutes
   - You'll see a green checkmark when ready

### 2. Get Your Project Credentials

1. **Go to Project Settings**
   - In your new project dashboard, click the gear icon ⚙️
   - Select "API" from the sidebar

2. **Copy These Values**
   - **Project URL**: `https://your-new-project-id.supabase.co`
   - **Anon/Public Key**: The long string starting with `eyJ...`
   - **Service Role Key**: The long string starting with `eyJ...`

3. **Get JWT Secret**
   - Go to "Authentication" → "Settings"
   - Copy the "JWT Secret"

### 3. Update Your Configuration

1. **Update `lib/supabase-config.ts`**
   ```typescript
   // Change ACTIVE_PROJECT from 'current' to 'new'
   export const ACTIVE_PROJECT = 'new'
   
   // Update the 'new' project details with your actual values
   new: {
     url: 'https://your-actual-project-id.supabase.co',
     anonKey: 'your-actual-anon-key',
     serviceRoleKey: 'your-actual-service-role-key',
     jwtSecret: 'your-actual-jwt-secret'
   }
   ```

2. **Create `.env.local` file** (optional but recommended)
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://your-actual-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-actual-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-actual-service-role-key
   SUPABASE_JWT_SECRET=your-actual-jwt-secret
   ```

### 4. Set Up Database Schema

1. **Go to SQL Editor**
   - In your Supabase dashboard, click "SQL Editor"
   - Click "New Query"

2. **Run the Setup Script**
   - Copy the content from `supabase-schema/setup_database.sql`
   - Paste it in the SQL Editor
   - Click "Run" to execute

3. **Verify Tables Created**
   - Go to "Table Editor" in the sidebar
   - You should see all your tables created

### 5. Test Your Connection

1. **Update the test script**
   ```bash
   # Edit test-supabase-connection.js with your new URL
   const supabaseUrl = 'https://your-new-project-id.supabase.co'
   ```

2. **Run the test**
   ```bash
   node test-supabase-connection.js
   ```

3. **Expected output**
   ```
   🔧 Testing Supabase connection...
   URL: https://your-new-project-id.supabase.co
   Anon Key Present: true
   ✅ Connection successful!
   Server time: [current timestamp]
   
   🎉 Supabase is working correctly!
   ```

### 6. Start Your Application

```bash
npm run dev
```

## 🔧 Troubleshooting

### Connection Issues
- **Check URL**: Make sure there are no typos in the project URL
- **Check Keys**: Verify you copied the entire key (they're very long)
- **Check Region**: Ensure your region is accessible from your location

### Database Issues
- **Check Password**: Verify the database password you set
- **Check Permissions**: Ensure your service role key has proper permissions
- **Check Schema**: Verify all tables were created successfully

### Environment Variables
- **Restart Server**: After changing `.env` files, restart your development server
- **Check File Location**: `.env.local` should be in your project root
- **Check Syntax**: No spaces around `=` in environment variables

## 📱 Quick Switch Between Projects

You can easily switch between projects by changing one line:

```typescript
// In lib/supabase-config.ts
export const ACTIVE_PROJECT = 'current'  // Use old project
export const ACTIVE_PROJECT = 'new'      // Use new project
export const ACTIVE_PROJECT = 'development' // Use dummy values
```

## 🎯 Next Steps After Setup

1. **Test Authentication**: Try registering/logging in users
2. **Test Database Operations**: Create, read, update, delete records
3. **Set Up Row Level Security (RLS)**: Configure access policies
4. **Test Real-time Features**: Verify WebSocket connections
5. **Deploy**: Move to production when ready

## 📞 Need Help?

- **Supabase Docs**: [https://supabase.com/docs](https://supabase.com/docs)
- **Supabase Community**: [https://github.com/supabase/supabase/discussions](https://github.com/supabase/supabase/discussions)
- **Check Console**: Look for error messages in browser console and terminal

---

**Good luck with your new Supabase project! 🚀** 
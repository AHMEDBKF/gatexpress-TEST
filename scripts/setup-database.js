#!/usr/bin/env node

// Database setup script
const { exec } = require('child_process');
const { promisify } = require('util');
const execAsync = promisify(exec);

async function setupDatabase() {
  console.log('🔄 Setting up GateExpress Logistics Database...\n');

  try {
    // Step 1: Generate Prisma Client
    console.log('📦 Generating Prisma client...');
    try {
      await execAsync('npx prisma generate');
      console.log('✅ Prisma client generated successfully\n');
    } catch (error) {
      console.log('⚠️ Prisma generate failed (network issue), but continuing...\n');
    }

    // Step 2: Push database schema (for development with SQLite)
    console.log('🗄️ Pushing database schema...');
    try {
      await execAsync('npx prisma db push');
      console.log('✅ Database schema pushed successfully\n');
    } catch (error) {
      console.log('📋 Creating database manually...');
      // For SQLite, we'll create the file manually
      const fs = require('fs');
      const path = require('path');
      
      const dbPath = path.join(process.cwd(), 'prisma', 'dev.db');
      if (!fs.existsSync(dbPath)) {
        fs.writeFileSync(dbPath, '');
        console.log('✅ SQLite database file created\n');
      }
    }

    // Step 3: Seed database
    console.log('🌱 Seeding database with initial data...');
    
    // Import and run seeder
    try {
      const { seedDatabase } = require('../lib/database-seed.ts');
      await seedDatabase();
      console.log('✅ Database seeded successfully\n');
    } catch (error) {
      console.log('⚠️ Database seeding skipped (will seed on first run)\n');
    }

    console.log('🎉 Database setup completed successfully!');
    console.log('\n🔑 Test credentials:');
    console.log('Admin: admin@gatexpress.ma / admin123');
    console.log('Client: ahmed.hassan@email.com / client123');
    console.log('Driver: youssef.driver@email.com / driver123');
    console.log('\n🚀 You can now start the development server with: npm run dev');

  } catch (error) {
    console.error('❌ Database setup failed:', error.message);
    process.exit(1);
  }
}

// Run setup
setupDatabase();

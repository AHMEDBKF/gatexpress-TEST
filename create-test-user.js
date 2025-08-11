// Create Test User in Supabase
const { createClient } = require('@supabase/supabase-js')
const bcrypt = require('bcryptjs')

// Supabase credentials
const supabaseUrl = 'https://esonvrdmoepfsimvvgwe.supabase.co'
const serviceRoleKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVzb252cmRtb2VwZnNpbXZ2Z3dlIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NDkxMDQ5MywiZXhwIjoyMDcwNDg2NDkzfQ.NY6y29q8UYFinJaEUi2wMEmQx7eNbhUj94rIX8FdqnQ'

async function createTestUser() {
  try {
    console.log('🔧 Creating test user...')
    
    // Create Supabase client with service role
    const supabase = createClient(supabaseUrl, serviceRoleKey)
    
    // Hash password
    const password = 'admin123'
    const hashedPassword = await bcrypt.hash(password, 10)
    
    // Test user data
    const testUser = {
      email: 'admin@gatexpress.com',
      password_hash: hashedPassword,
      full_name: 'System Administrator',
      phone: '+1234567890',
      address: 'System Address',
      city: 'System City',
      user_type: 'ADMIN',
      status: 'ACTIVE',
      email_verified: true
    }
    
    console.log('📝 User data prepared:', { ...testUser, password_hash: '[HIDDEN]' })
    
    // Insert user
    const { data, error } = await supabase
      .from('users')
      .insert(testUser)
      .select()
    
    if (error) {
      console.log('❌ Error creating user:', error.message)
      return false
    }
    
    console.log('✅ User created successfully!')
    console.log('User ID:', data[0].id)
    console.log('Email:', data[0].email)
    console.log('Role:', data[0].user_type)
    
    console.log('\n🔑 Test Credentials:')
    console.log('Email: admin@gatexpress.com')
    console.log('Password: admin123')
    
    return true
    
  } catch (err) {
    console.log('❌ Error:', err.message)
    return false
  }
}

// Run the script
createTestUser()
  .then(success => {
    if (success) {
      console.log('\n🎉 Test user created successfully!')
      console.log('You can now test login with the credentials above.')
    } else {
      console.log('\n💡 Failed to create test user.')
    }
  })
  .catch(err => {
    console.log('❌ Script failed:', err.message)
  }) 
const { createClient } = require('@supabase/supabase-js');
const bcrypt = require('bcryptjs');

const supabaseUrl = 'https://wlovjcujpulllwdtmjyu.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indsb3ZqY3VqcHVsbGx3ZHRtanl1Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MjAxNDQwNiwiZXhwIjoyMDY3NTkwNDA2fQ.SiAS9rZMKbfeKGI31iMwq5-1sZZHqbEnV0qppshjmjc';

const supabase = createClient(supabaseUrl, supabaseKey);

async function createUsers() {
  try {
    console.log('Creating users...');
    
    // Hash passwords
    const adminHash = bcrypt.hashSync('admin123', 10);
    const clientHash = bcrypt.hashSync('client123', 10);
    const driverHash = bcrypt.hashSync('driver123', 10);
    
    console.log('Generated hashes successfully');
    
    // Create admin user
    const { data: adminData, error: adminError } = await supabase
      .from('users')
      .insert([{
        email: 'admin@gatexpress.ma',
        password_hash: adminHash,
        full_name: 'مدير النظام الرئيسي',
        phone: '+212600000001',
        address: 'مقر الشركة الرئيسي، شارع الحسن الثاني',
        city: 'Casablanca',
        user_type: 'ADMIN',
        status: 'ACTIVE',
        email_verified: true,
        phone_verified: false,
        rating: 5.0,
        total_deliveries: 0,
        is_available: true
      }])
      .select();
    
    if (adminError) {
      console.error('Admin creation error:', adminError);
    } else {
      console.log('✓ Admin user created');
    }
    
    // Create client user
    const { data: clientData, error: clientError } = await supabase
      .from('users')
      .insert([{
        email: 'client@gatexpress.ma',
        password_hash: clientHash,
        full_name: 'أحمد العميل التجريبي',
        phone: '+212600000002',
        address: 'حي المحمدية، شارع الرباط 123',
        city: 'Casablanca',
        user_type: 'CLIENT',
        status: 'ACTIVE',
        email_verified: true,
        phone_verified: false,
        rating: 5.0,
        total_deliveries: 0,
        is_available: true
      }])
      .select();
    
    if (clientError) {
      console.error('Client creation error:', clientError);
    } else {
      console.log('✓ Client user created');
    }
    
    // Create driver user
    const { data: driverData, error: driverError } = await supabase
      .from('users')
      .insert([{
        email: 'driver@gatexpress.ma',
        password_hash: driverHash,
        full_name: 'عبد الرحمان السائق',
        phone: '+212600000003',
        address: 'حي الفداء، شارع الأطلس 456',
        city: 'Rabat',
        user_type: 'DRIVER',
        status: 'ACTIVE',
        email_verified: true,
        phone_verified: false,
        rating: 5.0,
        total_deliveries: 0,
        is_available: true
      }])
      .select();
    
    if (driverError) {
      console.error('Driver creation error:', driverError);
    } else {
      console.log('✓ Driver user created');
    }
    
    // Verify users exist
    const { data: users, error: fetchError } = await supabase
      .from('users')
      .select('email, full_name, user_type, status')
      .in('email', ['admin@gatexpress.ma', 'client@gatexpress.ma', 'driver@gatexpress.ma']);
    
    if (fetchError) {
      console.error('Fetch error:', fetchError);
    } else {
      console.log('\nUsers created successfully:');
      console.table(users);
    }
    
  } catch (error) {
    console.error('Error:', error);
  }
}

createUsers();

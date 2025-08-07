const { createClient } = require('@supabase/supabase-js');
const bcrypt = require('bcryptjs');

const supabaseUrl = 'https://wlovjcujpulllwdtmjyu.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndsbGRqY3VqcHVsbGx3ZHRtanl1Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTczNjE3OTczOCwiZXhwIjoyMDUxNzU1NzM4fQ.qH71gfefbhXqx2S1iGLJU0E8w8nCKRO5OzSgGiZRHCw';

const supabase = createClient(supabaseUrl, supabaseKey);

async function updatePasswords() {
  try {
    console.log('Updating passwords...');
    
    // Hash passwords
    const adminHash = bcrypt.hashSync('admin123', 10);
    const clientHash = bcrypt.hashSync('client123', 10);
    const driverHash = bcrypt.hashSync('driver123', 10);
    
    console.log('Generated hashes:');
    console.log('Admin:', adminHash);
    console.log('Client:', clientHash);
    console.log('Driver:', driverHash);
    
    // Update admin
    const { error: adminError } = await supabase
      .from('users')
      .update({ password_hash: adminHash })
      .eq('email', 'admin@gatexpress.ma');
    
    if (adminError) {
      console.error('Admin update error:', adminError);
    } else {
      console.log('✓ Admin password updated');
    }
    
    // Update client
    const { error: clientError } = await supabase
      .from('users')
      .update({ password_hash: clientHash })
      .eq('email', 'client@gatexpress.ma');
    
    if (clientError) {
      console.error('Client update error:', clientError);
    } else {
      console.log('✓ Client password updated');
    }
    
    // Update driver
    const { error: driverError } = await supabase
      .from('users')
      .update({ password_hash: driverHash })
      .eq('email', 'driver@gatexpress.ma');
    
    if (driverError) {
      console.error('Driver update error:', driverError);
    } else {
      console.log('✓ Driver password updated');
    }
    
    // Verify users exist
    const { data: users, error: fetchError } = await supabase
      .from('users')
      .select('email, full_name, user_type, status')
      .in('email', ['admin@gatexpress.ma', 'client@gatexpress.ma', 'driver@gatexpress.ma']);
    
    if (fetchError) {
      console.error('Fetch error:', fetchError);
    } else {
      console.log('\nUsers in database:');
      console.table(users);
    }
    
    // Test password verification
    console.log('\nTesting password verification:');
    const testAdmin = bcrypt.compareSync('admin123', adminHash);
    const testClient = bcrypt.compareSync('client123', clientHash);
    const testDriver = bcrypt.compareSync('driver123', driverHash);
    
    console.log('Admin password test:', testAdmin ? '✓' : '✗');
    console.log('Client password test:', testClient ? '✓' : '✗');
    console.log('Driver password test:', testDriver ? '✓' : '✗');
    
  } catch (error) {
    console.error('Error:', error);
  }
}

updatePasswords();

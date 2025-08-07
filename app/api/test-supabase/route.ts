import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function GET() {
  try {
    // Test basic connection to Supabase
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    
    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json({
        success: false,
        message: 'Missing Supabase configuration',
        error: 'NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY not found'
      }, { status: 500 });
    }
    
    const supabase = createClient(supabaseUrl, supabaseKey);
    
    // Test connection with a simple query that doesn't require RLS
    const { data, error } = await supabase
      .from('system_settings')
      .select('*')
      .limit(1);
    
    if (error) {
      // If system_settings fails, try users table
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('count')
        .limit(1);
        
      if (userError) {
        return NextResponse.json({
          success: false,
          message: 'Database tables not found',
          error: 'Please run the SQL setup script in Supabase Dashboard',
          hint: 'Copy and run the fix-supabase-rls.sql script',
          details: {
            originalError: error.message,
            userTableError: userError.message
          }
        }, { status: 500 });
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Supabase connection successful! 🎉',
      data: {
        connected: true,
        timestamp: new Date().toISOString(),
        config: {
          url: supabaseUrl,
          hasAnonKey: !!supabaseKey
        },
        tablesAccess: 'OK'
      }
    });

  } catch (error: any) {
    console.error('Supabase test error:', error);
    return NextResponse.json({
      success: false,
      message: 'Connection failed',
      error: 'Please check your Supabase configuration and ensure tables are created',
      hint: 'Run the SQL setup script in Supabase Dashboard'
    }, { status: 500 });
  }
}

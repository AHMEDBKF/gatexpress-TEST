import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function GET() {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    // Get all users
    const { data: users, error } = await supabase
      .from('users')
      .select('id, email, full_name, phone, city, user_type, status, created_at')
      .order('created_at', { ascending: false });

    if (error) {
      return NextResponse.json({
        success: false,
        message: 'فشل في جلب المستخدمين',
        error: error.message
      }, { status: 500 });
    }

    // Get counts by user type
    const clientsCount = users?.filter(u => u.user_type === 'CLIENT').length || 0;
    const driversCount = users?.filter(u => u.user_type === 'DRIVER').length || 0;
    const adminsCount = users?.filter(u => u.user_type === 'ADMIN').length || 0;

    return NextResponse.json({
      success: true,
      total_users: users?.length || 0,
      summary: {
        clients: clientsCount,
        drivers: driversCount,
        admins: adminsCount
      },
      users: users || [],
      message: `تم العثور على ${users?.length || 0} مستخدم في النظام`
    });

  } catch (error: any) {
    return NextResponse.json({
      success: false,
      message: 'حدث خطأ في الخادم',
      error: error.message
    }, { status: 500 });
  }
}

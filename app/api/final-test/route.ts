import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function GET() {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    // اختبار قراءة البيانات من كل جدول
    const results: { [key: string]: any } = {};

    // 1. اختبار جدول المستخدمين
    const { data: users, error: usersError } = await supabase
      .from('users')
      .select('*');
    
    results.users = {
      success: !usersError,
      count: users?.length || 0,
      error: usersError?.message,
      sample: users?.[0] ? {
        email: users[0].email,
        user_type: users[0].user_type,
        full_name: users[0].full_name
      } : null
    };

    // 2. اختبار جدول الإعدادات
    const { data: settings, error: settingsError } = await supabase
      .from('system_settings')
      .select('*');
    
    results.settings = {
      success: !settingsError,
      count: settings?.length || 0,
      error: settingsError?.message,
      data: settings
    };

    // 3. اختبار جدول المستودعات
    const { data: zones, error: zonesError } = await supabase
      .from('storage_zones')
      .select('*');
    
    results.storage_zones = {
      success: !zonesError,
      count: zones?.length || 0,
      error: zonesError?.message
    };

    // 4. اختبار جدول فئات الطرود
    const { data: categories, error: categoriesError } = await supabase
      .from('package_categories')
      .select('*');
    
    results.package_categories = {
      success: !categoriesError,
      count: categories?.length || 0,
      error: categoriesError?.message
    };

    // 5. اختبار جدول الطرود
    const { data: packages, error: packagesError } = await supabase
      .from('packages')
      .select('*');
    
    results.packages = {
      success: !packagesError,
      count: packages?.length || 0,
      error: packagesError?.message
    };

    // تحديد الحالة العامة
    const allTablesWorking = Object.values(results).every(r => r.success);

    return NextResponse.json({
      status: allTablesWorking ? 'SUCCESS' : 'PARTIAL',
      message: allTablesWorking ? 
        '🎉 النظام يعمل بالكامل! جميع الجداول والبيانات جاهزة.' : 
        '⚠️ بعض الجداول تحتاج إلى إصلاح.',
      timestamp: new Date().toISOString(),
      results: results,
      admin_credentials: {
        email: 'admin@gateexpress.com',
        password: 'admin123',
        note: 'استخدم هذه البيانات لتسجيل الدخول كمدير'
      },
      test_urls: {
        home: 'http://localhost:3000',
        login: 'http://localhost:3000/ar/signin',
        register: 'http://localhost:3000/ar/register',
        status: 'http://localhost:3000/system-status'
      },
      next_actions: allTablesWorking ? [
        '✅ النظام جاهز للاستخدام الكامل',
        '🔐 يمكن تسجيل الدخول بحساب الإدارة',
        '📦 يمكن البدء في إدارة الطرود والخدمات',
        '👥 يمكن تسجيل عملاء وسائقين جدد'
      ] : [
        '🔄 أعد تشغيل سكريپت fix-supabase-rls.sql',
        '📋 تأكد من تشغيل جميع الأوامر بنجاح',
        '🔍 راجع الأخطاء في النتائج أعلاه'
      ]
    });

  } catch (error: any) {
    return NextResponse.json({
      status: 'ERROR',
      message: 'فشل في اختبار النظام',
      error: error.message,
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}

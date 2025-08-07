import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function GET() {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    
    const tests = [];
    
    // اختبار الاتصال الأساسي
    try {
      const { count, error: usersError } = await supabase
        .from('users')
        .select('*', { count: 'exact', head: true });
      
      tests.push({
        test: 'Database Connection',
        status: usersError ? 'FAILED' : 'PASSED',
        result: usersError ? usersError.message : `Users table accessible (${count} rows)`
      });
    } catch (error: any) {
      tests.push({
        test: 'Database Connection',
        status: 'FAILED',
        result: error.message
      });
    }
    
    // اختبار الجداول الرئيسية
    const tables = [
      'users', 
      'packages', 
      'companies',
      'package_categories',
      'storage_zones', 
      'delivery_routes',
      'notifications', 
      'payment_transactions',
      'customer_feedback',
      'system_settings',
      'audit_logs'
    ];
    
    for (const table of tables) {
      try {
        const { error } = await supabase
          .from(table)
          .select('*', { count: 'exact', head: true });
        
        tests.push({
          test: `Table: ${table}`,
          status: error ? 'FAILED' : 'PASSED',
          result: error ? error.message : `✓ Table exists and accessible`
        });
      } catch (error: any) {
        tests.push({
          test: `Table: ${table}`,
          status: 'FAILED',
          result: error.message
        });
      }
    }
    
    // اختبار الإعدادات
    try {
      const { data: settings, error } = await supabase
        .from('system_settings')
        .select('*')
        .eq('is_public', true);
      
      tests.push({
        test: 'System Settings',
        status: error ? 'FAILED' : 'PASSED',
        result: error ? error.message : `✓ ${settings?.length || 0} public settings loaded`
      });
    } catch (error: any) {
      tests.push({
        test: 'System Settings',
        status: 'FAILED',
        result: error.message
      });
    }
    
    const passedTests = tests.filter(t => t.status === 'PASSED').length;
    const totalTests = tests.length;
    const isHealthy = passedTests === totalTests;
    
    return NextResponse.json({
      system: 'GateExpress Logistics',
      status: isHealthy ? 'HEALTHY' : 'NEEDS_ATTENTION',
      timestamp: new Date().toISOString(),
      summary: {
        total_tests: totalTests,
        passed: passedTests,
        failed: totalTests - passedTests,
        health_percentage: Math.round((passedTests / totalTests) * 100)
      },
      tests: tests,
      next_steps: isHealthy ? [
        '✅ النظام جاهز للاستخدام',
        '🚀 يمكن البدء في التسجيل وإنشاء الحسابات',
        '📦 جميع ميزات إدارة الطرود متاحة'
      ] : [
        '❗ يرجى إنشاء الجداول في Supabase Dashboard',
        '📋 انسخ واشغل سكريپت setup-supabase.sql',
        '🔄 أعد تشغيل هذا الاختبار بعد إنشاء الجداول'
      ]
    }, { 
      status: isHealthy ? 200 : 206
    });
    
  } catch (error: any) {
    return NextResponse.json({
      system: 'GateExpress Logistics',
      status: 'ERROR',
      error: error.message,
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}

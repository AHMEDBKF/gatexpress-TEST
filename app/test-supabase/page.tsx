import { supabase } from '@/lib/supabase'

export default function SupabaseTestPage() {
  const testConnection = async () => {
    try {
      console.log('🔄 Testing Supabase connection...')
      
      // Test basic connection
      const { data, error } = await supabase
        .from('system_settings')
        .select('*')
        .limit(1)
      
      if (error) {
        console.error('❌ Supabase connection failed:', error)
        alert('فشل الاتصال بـ Supabase: ' + error.message)
      } else {
        console.log('✅ Supabase connected successfully!')
        console.log('Data:', data)
        alert('✅ تم الاتصال بـ Supabase بنجاح!')
      }
    } catch (error) {
      console.error('❌ Connection test failed:', error)
      alert('❌ فشل اختبار الاتصال')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold text-center mb-6">
          🧪 اختبار Supabase
        </h1>
        
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-800">معلومات الاتصال:</h3>
            <p className="text-sm text-blue-600 mt-2">
              URL: wlovjcujpulllwdtmjyu.supabase.co
            </p>
          </div>
          
          <button
            onClick={testConnection}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
          >
            🔍 اختبار الاتصال
          </button>
          
          <div className="text-xs text-gray-500 text-center">
            <p>تأكد من:</p>
            <ul className="list-disc list-inside mt-1 space-y-1">
              <li>إنشاء الجداول في SQL Editor</li>
              <li>إضافة Service Role Key</li>
              <li>تمكين RLS policies</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

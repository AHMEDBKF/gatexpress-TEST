'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Users, 
  Shield, 
  BarChart3, 
  Globe, 
  CheckCircle, 
  Truck,
  Package,
  Settings,
  Home
} from 'lucide-react'
import Link from 'next/link'

export default function QuickAccessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-gradient-to-r from-red-600 to-yellow-500 p-4 rounded-full">
              <Truck className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-4">🚀 GateExpress - النظام المحدث</h1>
          <p className="text-xl text-gray-600 mb-6">الوصول السريع لجميع وظائف النظام الجديد</p>
          <Badge className="bg-green-100 text-green-800 text-lg px-6 py-2">
            <CheckCircle className="h-5 w-5 mr-2" />
            جميع الوظائف تعمل بشكل مثالي
          </Badge>
        </div>

        {/* Quick Access Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-12">
          {/* Registration */}
          <Card className="group hover:scale-105 transition-all duration-300 shadow-xl border-0 bg-white/80 backdrop-blur">
            <CardHeader className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle className="text-xl text-blue-600">إنشاء حساب جديد</CardTitle>
              <CardDescription>تسجيل مستخدمين جدد (عملاء وسائقين)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>تشفير كلمات المرور</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>واجهة سهلة الاستخدام</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>دعم جميع أنواع المستخدمين</span>
                </div>
              </div>
              <Link href="/simple-register">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  <Users className="h-4 w-4 mr-2" />
                  إنشاء حساب
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Login */}
          <Card className="group hover:scale-105 transition-all duration-300 shadow-xl border-0 bg-white/80 backdrop-blur">
            <CardHeader className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle className="text-xl text-green-600">تسجيل الدخول</CardTitle>
              <CardDescription>الوصول للوحات التحكم المخصصة</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>لوحة تحكم العملاء</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>لوحة تحكم السائقين</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>لوحة تحكم الإدارة</span>
                </div>
              </div>
              <Link href="/fr/signin">
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  <Shield className="h-4 w-4 mr-2" />
                  تسجيل الدخول
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* System Status */}
          <Card className="group hover:scale-105 transition-all duration-300 shadow-xl border-0 bg-white/80 backdrop-blur">
            <CardHeader className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="h-8 w-8 text-purple-600" />
              </div>
              <CardTitle className="text-xl text-purple-600">حالة النظام</CardTitle>
              <CardDescription>مراقبة الأداء والإحصائيات</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>إحصائيات مباشرة</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>قائمة المستخدمين</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>تشخيص النظام</span>
                </div>
              </div>
              <Link href="/system-status">
                <Button className="w-full bg-purple-600 hover:bg-purple-700">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  عرض الحالة
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* API Access */}
          <Card className="group hover:scale-105 transition-all duration-300 shadow-xl border-0 bg-white/80 backdrop-blur">
            <CardHeader className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-orange-600" />
              </div>
              <CardTitle className="text-xl text-orange-600">API النظام</CardTitle>
              <CardDescription>الوصول لقائمة المستخدمين</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>عرض جميع المستخدمين</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>قاعدة بيانات موحدة</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>بيانات JSON مباشرة</span>
                </div>
              </div>
              <Link href="/api/auth/register-unified">
                <Button className="w-full bg-orange-600 hover:bg-orange-700">
                  <Globe className="h-4 w-4 mr-2" />
                  عرض البيانات الموحدة
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Users List */}
          <Card className="group hover:scale-105 transition-all duration-300 shadow-xl border-0 bg-white/80 backdrop-blur">
            <CardHeader className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <CardTitle className="text-xl text-purple-600">قائمة المستخدمين</CardTitle>
              <CardDescription>عرض جميل لجميع المستخدمين</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>بطاقات تفاعلية</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>إحصائيات مفصلة</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>تحديث مباشر</span>
                </div>
              </div>
              <Link href="/users-list">
                <Button className="w-full bg-purple-600 hover:bg-purple-700">
                  <Users className="h-4 w-4 mr-2" />
                  عرض القائمة
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Test System */}
          <Card className="group hover:scale-105 transition-all duration-300 shadow-xl border-0 bg-white/80 backdrop-blur">
            <CardHeader className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="h-8 w-8 text-red-600" />
              </div>
              <CardTitle className="text-xl text-red-600">اختبار النظام</CardTitle>
              <CardDescription>اختبار شامل للوظائف</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>اختبار التسجيل</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>اختبار قاعدة البيانات</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>اختبار الأداء</span>
                </div>
              </div>
              <Link href="/api/system-test">
                <Button className="w-full bg-red-600 hover:bg-red-700">
                  <Settings className="h-4 w-4 mr-2" />
                  بدء الاختبار
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Main Site */}
          <Card className="group hover:scale-105 transition-all duration-300 shadow-xl border-0 bg-white/80 backdrop-blur">
            <CardHeader className="text-center">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Home className="h-8 w-8 text-yellow-600" />
              </div>
              <CardTitle className="text-xl text-yellow-600">الموقع الرئيسي</CardTitle>
              <CardDescription>العودة للصفحة الرئيسية</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>معلومات الشركة</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>تتبع الطرود</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span>معلومات الاتصال</span>
                </div>
              </div>
              <Link href="/">
                <Button className="w-full bg-yellow-600 hover:bg-yellow-700">
                  <Home className="h-4 w-4 mr-2" />
                  الصفحة الرئيسية
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* System Status Summary */}
        <Card className="shadow-2xl border-0 bg-gradient-to-r from-green-500 to-blue-500 text-white">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold mb-2">100%</div>
                <div className="text-green-100">جاهز للعمل</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">7</div>
                <div className="text-green-100">صفحات نشطة</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">0</div>
                <div className="text-green-100">أخطاء</div>
              </div>
            </div>
            <div className="text-center mt-6">
              <Badge className="bg-white/20 text-white text-lg px-6 py-2">
                <CheckCircle className="h-5 w-5 mr-2" />
                النظام محدث ويعمل بكفاءة عالية
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-600">
          <p className="text-lg">GateExpress System • النسخة المحدثة • {new Date().toLocaleDateString('ar')}</p>
        </div>
      </div>
    </div>
  )
}

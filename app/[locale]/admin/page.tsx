"use client"

import Link from "next/link"
import { Shield, Users, Package, Truck, BarChart3, Settings, Eye, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function AdminPortalPage() {
  const features = [
    {
      icon: <Users className="h-6 w-6" />,
      title: "إدارة المستخدمين",
      description: "مراجعة وقبول المستخدمين الجدد، إدارة العملاء والسائقين",
      color: "text-blue-600"
    },
    {
      icon: <Package className="h-6 w-6" />,
      title: "إدارة الطرود",
      description: "تتبع وإدارة جميع الطرود والشحنات في النظام",
      color: "text-green-600"
    },
    {
      icon: <Truck className="h-6 w-6" />,
      title: "إدارة السائقين",
      description: "مراقبة حالة السائقين والمركبات المتاحة",
      color: "text-purple-600"
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "التقارير والإحصائيات",
      description: "تحليلات شاملة لأداء النظام والإيرادات",
      color: "text-red-600"
    },
    {
      icon: <Settings className="h-6 w-6" />,
      title: "إعدادات النظام",
      description: "إدارة إعدادات النظام العامة والتحكم في الوظائف",
      color: "text-amber-600"
    },
    {
      icon: <Eye className="h-6 w-6" />,
      title: "المراقبة المباشرة",
      description: "مراقبة العمليات في الوقت الفعلي والتحكم الكامل",
      color: "text-indigo-600"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-amber-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">بوابة الإدارة</h1>
                <p className="text-sm text-gray-600">GateExpress Logistics - Admin Portal</p>
              </div>
            </div>
            <Link href="/">
              <Button variant="outline">العودة للموقع</Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">لوحة التحكم الإدارية الشاملة</h2>
          <p className="text-xl mb-8 opacity-90">
            تحكم كامل في جميع عمليات النقل واللوجستيات
          </p>
          <div className="flex justify-center space-x-4">
            <Link href="/ar/admin/login">
              <Button size="lg" className="bg-white text-amber-600 hover:bg-gray-100">
                <Shield className="h-5 w-5 mr-2" />
                دخول الإدارة
              </Button>
            </Link>
            <Link href="/ar/admin/super-dashboard">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <TrendingUp className="h-5 w-5 mr-2" />
                لوحة التحكم المباشرة
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">مميزات لوحة التحكم</h3>
          <p className="text-lg text-gray-600">
            نظام إدارة شامل لجميع عمليات الشركة مع تحكم كامل ومراقبة مباشرة
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow border-0 shadow-md">
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center mb-4 ${feature.color}`}>
                  {feature.icon}
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Login Section */}
      <div className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4">ابدأ الإدارة الآن</h3>
          <p className="text-lg mb-8 opacity-90">
            سجل دخولك للوصول إلى لوحة التحكم الكاملة
          </p>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 max-w-md mx-auto">
            <h4 className="font-semibold mb-4">بيانات الدخول التجريبية:</h4>
            <div className="text-left space-y-2 text-sm">
              <div><strong>البريد الإلكتروني:</strong> admin@gatexpress.ma</div>
              <div><strong>كلمة المرور:</strong> admin123</div>
            </div>
            <Link href="/ar/admin/login" className="block mt-6">
              <Button className="w-full bg-amber-600 hover:bg-amber-700">
                <Shield className="h-4 w-4 mr-2" />
                دخول لوحة التحكم
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2024 GateExpress Logistics. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </div>
  )
}

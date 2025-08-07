"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Package, 
  Truck, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  Plus,
  Eye,
  Download,
  LogOut,
  User,
  Settings,
  BarChart3,
  MessageCircle,
  Zap
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import NotificationCenter from "@/components/notification-center"
import LiveChat from "@/components/live-chat"
import DashboardAnalytics from "@/components/dashboard-analytics"
import QuickActions from "@/components/quick-actions"

// Import all dictionaries
import arDict from "../../dictionaries/ar.json"
import enDict from "../../dictionaries/en.json"
import frDict from "../../dictionaries/fr.json"
import esDict from "../../dictionaries/es.json"

const dictionaries = {
  ar: arDict,
  en: enDict,
  fr: frDict,
  es: esDict
}

interface ClientDashboardProps {
  params: Promise<{
    locale: string
  }>
}

export default function ClientDashboard({ params }: ClientDashboardProps) {
  const [dict, setDict] = useState(dictionaries.en)
  const [locale, setLocale] = useState('en')
  const [isRTL, setIsRTL] = useState(false)
  const router = useRouter()

  useEffect(() => {
    params.then(({ locale: paramLocale }) => {
      setLocale(paramLocale)
      setIsRTL(paramLocale === 'ar')
      const selectedDict = dictionaries[paramLocale as keyof typeof dictionaries] || dictionaries.en
      setDict(selectedDict)
    })
  }, [params])

  const handleLogout = () => {
    document.cookie = 'auth_token=; path=/; max-age=0'
    document.cookie = 'user_role=; path=/; max-age=0'
    router.push(`/${locale}/signin`)
  }

  // Mock data for demonstration
  const stats = [
    { title: "إجمالي الطرود", value: "45", icon: Package, color: "text-blue-600" },
    { title: "قيد التوصيل", value: "8", icon: Truck, color: "text-yellow-600" },
    { title: "تم التسليم", value: "32", icon: CheckCircle, color: "text-green-600" },
    { title: "في الانتظار", value: "5", icon: Clock, color: "text-orange-600" },
  ]

  const recentShipments = [
    {
      id: "PKG001",
      recipient: "أحمد محمد",
      destination: "الرباط",
      status: "تم التسليم",
      date: "2025-01-20",
      statusColor: "bg-green-100 text-green-800"
    },
    {
      id: "PKG002", 
      recipient: "فاطمة علي",
      destination: "فاس",
      status: "قيد التوصيل",
      date: "2025-01-22",
      statusColor: "bg-yellow-100 text-yellow-800"
    },
    {
      id: "PKG003",
      recipient: "محمد الأمين",
      destination: "مراكش",
      status: "في الانتظار",
      date: "2025-01-22",
      statusColor: "bg-orange-100 text-orange-800"
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Package className="h-8 w-8 text-red-600" />
              <div>
                <h1 className="text-xl font-semibold text-gray-900">لوحة تحكم العميل</h1>
                <p className="text-sm text-gray-500">أهلاً بك، أحمد محمد</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <NotificationCenter locale={locale} />
              <Link href={`/${locale}/client/profile`}>
                <Button variant="outline" size="sm">
                  <User className="h-4 w-4 mr-2" />
                  الملف الشخصي
                </Button>
              </Link>
              <Link href={`/${locale}/client/settings`}>
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4 mr-2" />
                  الإعدادات
                </Button>
              </Link>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                تسجيل الخروج
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview" className="flex items-center space-x-2">
              <Package className="h-4 w-4" />
              <span>لوحة التحكم</span>
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span>التحليلات</span>
            </TabsTrigger>
            <TabsTrigger value="activity" className="flex items-center space-x-2">
              <Clock className="h-4 w-4" />
              <span>النشاط الأخير</span>
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            {/* Welcome Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">مرحباً بك في لوحة التحكم</h2>
              <p className="text-gray-600">إدارة شحناتك وتتبع طرودك بسهولة</p>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Link href={`/${locale}/client/new-order`}>
                <Card className="hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer group">
                  <CardContent className="flex items-center p-6">
                    <div className="p-3 rounded-full bg-red-100 group-hover:bg-red-200 transition-colors">
                      <Plus className="h-8 w-8 text-red-600" />
                    </div>
                    <div className="mr-4">
                      <h3 className="font-semibold text-gray-900 group-hover:text-red-600 transition-colors">طلب شحنة جديدة</h3>
                      <p className="text-sm text-gray-500">إنشاء طلب شحن جديد</p>
                      <Badge variant="secondary" className="mt-1">سريع</Badge>
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link href={`/${locale}/client/tracking`}>
                <Card className="hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer group">
                  <CardContent className="flex items-center p-6">
                    <div className="p-3 rounded-full bg-blue-100 group-hover:bg-blue-200 transition-colors">
                      <Eye className="h-8 w-8 text-blue-600" />
                    </div>
                    <div className="mr-4">
                      <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">تتبع الطرود</h3>
                      <p className="text-sm text-gray-500">تابع حالة شحناتك</p>
                      <Badge variant="secondary" className="mt-1">مباشر</Badge>
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Card className="hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer group">
                <CardContent className="flex items-center p-6">
                  <div className="p-3 rounded-full bg-green-100 group-hover:bg-green-200 transition-colors">
                    <Download className="h-8 w-8 text-green-600" />
                  </div>
                  <div className="mr-4">
                    <h3 className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors">تقارير الشحن</h3>
                    <p className="text-sm text-gray-500">تحميل تقارير مفصلة</p>
                    <Badge variant="secondary" className="mt-1">PDF</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="flex items-center p-6">
                    <div className="p-3 rounded-full bg-gray-100">
                      <stat.icon className={`h-8 w-8 ${stat.color}`} />
                    </div>
                    <div className="mr-4">
                      <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <div className="flex items-center text-green-600 text-xs mt-1">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        نشط
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Recent Shipments */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Package className="h-5 w-5 mr-2" />
                  الشحنات الأخيرة
                </CardTitle>
                <CardDescription>
                  آخر شحناتك والحالة الحالية لكل منها
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentShipments.map((shipment) => (
                    <div key={shipment.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="bg-red-100 p-2 rounded-full">
                          <Package className="h-4 w-4 text-red-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">#{shipment.id}</p>
                          <p className="text-sm text-gray-500">إلى: {shipment.recipient}</p>
                          <p className="text-sm text-gray-500">{shipment.destination}</p>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <Badge className={shipment.statusColor}>
                          {shipment.status}
                        </Badge>
                        <p className="text-sm text-gray-500 mt-1">{shipment.date}</p>
                        <Button variant="outline" size="sm" className="mt-2">
                          <Eye className="h-3 w-3 mr-1" />
                          تتبع
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="text-center mt-6">
                  <Button variant="outline">
                    عرض جميع الشحنات
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <DashboardAnalytics locale={locale} />
          </TabsContent>

          {/* Activity Tab */}
          <TabsContent value="activity">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>النشاط الأخير</CardTitle>
                  <CardDescription>آخر الأنشطة على حسابك</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { action: "إنشاء شحنة جديدة", time: "منذ 2 ساعة", icon: Plus },
                      { action: "تتبع طرد PKG002", time: "منذ 4 ساعات", icon: Eye },
                      { action: "تحديث الملف الشخصي", time: "منذ يوم", icon: User },
                      { action: "تنزيل تقرير شهري", time: "منذ يومين", icon: Download }
                    ].map((activity, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50">
                        <div className="p-2 rounded-full bg-blue-100">
                          <activity.icon className="h-4 w-4 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{activity.action}</p>
                          <p className="text-sm text-gray-500">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>الأهداف الشهرية</CardTitle>
                  <CardDescription>تقدمك نحو أهداف هذا الشهر</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>الشحنات المرسلة</span>
                      <span>32/40</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-red-600 h-2 rounded-full" style={{ width: '80%' }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>هدف الإيرادات</span>
                      <span>4,800/6,000 درهم</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: '80%' }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>رضا العملاء</span>
                      <span>4.8/5.0</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '96%' }}></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Floating Components */}
        <QuickActions locale={locale} />
        <LiveChat locale={locale} />
      </div>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  ArrowLeft,
  User,
  Package,
  CreditCard,
  FileText,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Building,
  Download,
  Eye,
  Star,
  TrendingUp,
  Award
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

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

interface ProfileProps {
  params: Promise<{
    locale: string
  }>
}

export default function ClientProfile({ params }: ProfileProps) {
  const [dict, setDict] = useState(dictionaries.en)
  const [locale, setLocale] = useState('en')
  const [isRTL, setIsRTL] = useState(false)
  const router = useRouter()

  // User data
  const userData = {
    name: "أحمد محمد",
    email: "ahmed.mohamed@email.com",
    phone: "+212 6 12 34 56 78",
    company: "شركة التجارة المتقدمة",
    address: "شارع محمد الخامس، الرباط",
    city: "الرباط",
    memberSince: "2023-01-15",
    customerLevel: "ذهبي",
    avatar: "/placeholder-user.jpg"
  }

  // Statistics
  const stats = {
    totalShipments: 245,
    deliveredShipments: 232,
    pendingShipments: 8,
    totalSpent: 12450,
    averageRating: 4.8,
    favoriteDestination: "الدار البيضاء"
  }

  // Recent activity
  const recentActivity = [
    {
      id: 1,
      type: "shipment",
      title: "شحنة جديدة إلى فاس",
      description: "تم إنشاء طلب شحن PKG002",
      date: "2025-01-22",
      icon: Package
    },
    {
      id: 2,
      type: "delivery",
      title: "تم التسليم بنجاح",
      description: "شحنة PKG001 تم تسليمها إلى الرباط",
      date: "2025-01-20",
      icon: Package
    },
    {
      id: 3,
      type: "payment",
      title: "دفع فاتورة",
      description: "تم دفع 150 درهم لشحنة PKG001",
      date: "2025-01-18",
      icon: CreditCard
    }
  ]

  // Shipment history
  const shipmentHistory = [
    {
      id: "PKG001",
      recipient: "أحمد محمد",
      destination: "الرباط",
      status: "تم التسليم",
      date: "2025-01-20",
      amount: "150 درهم",
      statusColor: "bg-green-100 text-green-800"
    },
    {
      id: "PKG002",
      recipient: "فاطمة علي",
      destination: "فاس",
      status: "قيد التوصيل", 
      date: "2025-01-22",
      amount: "120 درهم",
      statusColor: "bg-yellow-100 text-yellow-800"
    },
    {
      id: "PKG003",
      recipient: "محمد الأمين",
      destination: "مراكش",
      status: "في الانتظار",
      date: "2025-01-22",
      amount: "200 درهم",
      statusColor: "bg-orange-100 text-orange-800"
    }
  ]

  useEffect(() => {
    params.then(({ locale: paramLocale }) => {
      setLocale(paramLocale)
      setIsRTL(paramLocale === 'ar')
      const selectedDict = dictionaries[paramLocale as keyof typeof dictionaries] || dictionaries.en
      setDict(selectedDict)
    })
  }, [params])

  return (
    <div className="min-h-screen bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href={`/${locale}/client/dashboard`}>
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  العودة للوحة التحكم
                </Button>
              </Link>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">الملف الشخصي</h1>
                <p className="text-sm text-gray-500">معلومات حسابك وإحصائياتك</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Profile Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6 text-center">
                <Avatar className="h-24 w-24 mx-auto mb-4">
                  <AvatarImage src={userData.avatar} />
                  <AvatarFallback className="text-lg">أم</AvatarFallback>
                </Avatar>
                <h3 className="text-lg font-semibold text-gray-900">{userData.name}</h3>
                <p className="text-sm text-gray-500 mb-2">{userData.email}</p>
                <Badge variant="secondary" className="mb-4">
                  عضو {userData.customerLevel}
                </Badge>
                
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-center space-x-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span>عضو منذ {userData.memberSince}</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <Star className="h-4 w-4 text-yellow-400" />
                    <span>تقييم {stats.averageRating}/5</span>
                  </div>
                </div>

                <div className="mt-6 space-y-2">
                  <Link href={`/${locale}/client/settings`}>
                    <Button variant="outline" size="sm" className="w-full">
                      تعديل الملف الشخصي
                    </Button>
                  </Link>
                  <Button variant="outline" size="sm" className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    تحميل التقرير
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
                <TabsTrigger value="shipments">الشحنات</TabsTrigger>
                <TabsTrigger value="activity">النشاط</TabsTrigger>
                <TabsTrigger value="achievements">الإنجازات</TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-6">
                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">إجمالي الشحنات</p>
                          <p className="text-2xl font-bold text-gray-900">{stats.totalShipments}</p>
                        </div>
                        <Package className="h-8 w-8 text-blue-600" />
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">إجمالي الإنفاق</p>
                          <p className="text-2xl font-bold text-gray-900">{stats.totalSpent.toLocaleString()} درهم</p>
                        </div>
                        <CreditCard className="h-8 w-8 text-green-600" />
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">نسبة النجاح</p>
                          <p className="text-2xl font-bold text-gray-900">
                            {Math.round((stats.deliveredShipments / stats.totalShipments) * 100)}%
                          </p>
                        </div>
                        <TrendingUp className="h-8 w-8 text-red-600" />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Personal Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <User className="h-5 w-5 mr-2" />
                      المعلومات الشخصية
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <Mail className="h-4 w-4 text-gray-500" />
                          <div>
                            <p className="text-sm text-gray-500">البريد الإلكتروني</p>
                            <p className="font-medium">{userData.email}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Phone className="h-4 w-4 text-gray-500" />
                          <div>
                            <p className="text-sm text-gray-500">رقم الهاتف</p>
                            <p className="font-medium">{userData.phone}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Building className="h-4 w-4 text-gray-500" />
                          <div>
                            <p className="text-sm text-gray-500">الشركة</p>
                            <p className="font-medium">{userData.company}</p>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <MapPin className="h-4 w-4 text-gray-500" />
                          <div>
                            <p className="text-sm text-gray-500">العنوان</p>
                            <p className="font-medium">{userData.address}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <MapPin className="h-4 w-4 text-gray-500" />
                          <div>
                            <p className="text-sm text-gray-500">الوجهة المفضلة</p>
                            <p className="font-medium">{stats.favoriteDestination}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Shipments Tab */}
              <TabsContent value="shipments">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Package className="h-5 w-5 mr-2" />
                      تاريخ الشحنات
                    </CardTitle>
                    <CardDescription>
                      جميع شحناتك المرسلة مؤخراً
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {shipmentHistory.map((shipment) => (
                        <div key={shipment.id} className="flex items-center justify-between p-4 border rounded-lg">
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
                            <p className="text-sm font-medium text-gray-900">{shipment.amount}</p>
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

              {/* Activity Tab */}
              <TabsContent value="activity">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <FileText className="h-5 w-5 mr-2" />
                      النشاط الأخير
                    </CardTitle>
                    <CardDescription>
                      تفاصيل نشاطاتك الأخيرة على المنصة
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {recentActivity.map((activity) => (
                        <div key={activity.id} className="flex items-start space-x-4">
                          <div className="bg-blue-100 p-2 rounded-full">
                            <activity.icon className="h-4 w-4 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{activity.title}</h4>
                            <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                            <p className="text-sm text-gray-500 mt-1">{activity.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Achievements Tab */}
              <TabsContent value="achievements">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Award className="h-5 w-5 mr-2" />
                        الإنجازات
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Award className="h-6 w-6 text-yellow-600" />
                          <div>
                            <p className="font-medium">عضو ذهبي</p>
                            <p className="text-sm text-gray-500">أكثر من 200 شحنة</p>
                          </div>
                        </div>
                        <Badge variant="secondary">مكتمل</Badge>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Star className="h-6 w-6 text-green-600" />
                          <div>
                            <p className="font-medium">تقييم ممتاز</p>
                            <p className="text-sm text-gray-500">تقييم 4.5+ نجوم</p>
                          </div>
                        </div>
                        <Badge variant="secondary">مكتمل</Badge>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Package className="h-6 w-6 text-blue-600" />
                          <div>
                            <p className="font-medium">عميل وفي</p>
                            <p className="text-sm text-gray-500">عضو لأكثر من سنة</p>
                          </div>
                        </div>
                        <Badge variant="secondary">مكتمل</Badge>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>المكافآت</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-6 bg-gradient-to-r from-red-50 to-red-100 rounded-lg">
                        <h3 className="text-2xl font-bold text-red-600 mb-2">1,250</h3>
                        <p className="text-sm text-red-700">نقاط المكافآت</p>
                        <Button size="sm" className="mt-3">
                          استبدال النقاط
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <p className="text-sm font-medium">الهدف التالي: عضو بلاتيني</p>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-red-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                        </div>
                        <p className="text-xs text-gray-500">15 شحنة متبقية</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}

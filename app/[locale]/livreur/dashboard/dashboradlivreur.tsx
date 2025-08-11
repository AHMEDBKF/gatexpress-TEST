"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { 
  Truck, 
  Package, 
  MapPin, 
  Clock, 
  CheckCircle, 
  DollarSign,
  Navigation,
  Phone,
  LogOut,
  Settings,
  TrendingUp,
  User,
  Star,
  Bell,
  MessageSquare,
  RefreshCw,
  Map,
  Timer,
  Target,
  BarChart3,
  Calendar,
  Award,
  AlertCircle,
  Warehouse,
  Box
} from 'lucide-react'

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

interface LivreurDashboardProps {
  params: Promise<{
    locale: string
  }>
}

export default function LivreurDashboard({ params }: LivreurDashboardProps) {
  const [dict, setDict] = useState(dictionaries.en)
  const [locale, setLocale] = useState('en')
  const [isRTL, setIsRTL] = useState(false)
  const [currentTime, setCurrentTime] = useState(new Date())
  const { toast } = useToast()
  const router = useRouter()

  useEffect(() => {
    const resolveParams = async () => {
      const resolvedParams = await params
      setLocale(resolvedParams.locale)
      setIsRTL(resolvedParams.locale === 'ar')
      const selectedDict = dictionaries[resolvedParams.locale as keyof typeof dictionaries] || dictionaries.en
      setDict(selectedDict)
    }
    resolveParams()
  }, [params])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Livreur data focused on logistics and goods delivery
  const [livreurData] = useState({
    id: 'LIV001',
    fullName: 'محمد أحمد الناقل',
    email: 'mohamed.livreur@gatexpress.com',
    phone: '+212 600 123 456',
    address: 'الدار البيضاء، المغرب',
    avatar: '/placeholder-user.jpg',
    status: 'متاح للتوصيل',
    rating: 4.9,
    
    // Today's performance
    todayDeliveries: 12,
    todayEarnings: 720,
    todayDistance: 145,
    workingHours: 9.5,
    
    // Overall stats
    totalDeliveries: 2156,
    monthlyDeliveries: 156,
    successRate: 98,
    avgRating: 4.9,
    totalEarnings: 45600,
    
    // Current active delivery
    currentDelivery: {
      id: 'DEL-2024-089',
      trackingNumber: 'GT789123456',
      clientName: 'شركة الأطلس للتجارة',
      clientPhone: '+212 600 987 654',
      pickupAddress: 'مستودع الرباط الصناعي، الرباط',
      deliveryAddress: 'متجر الأنوار، شارع محمد الخامس، الدار البيضاء',
      receiverName: 'فاطمة الزهراء',
      receiverPhone: '+212 661 234 567',
      packageType: 'منتجات إلكترونية',
      value: 2500,
      weight: '5.2 كغ',
      deadline: '16:30',
      distance: '89 كم',
      estimatedTime: '2.5 ساعة',
      status: 'قيد التوصيل',
      isUrgent: true
    },
    
    // Upcoming deliveries for today
    upcomingDeliveries: [
      {
        id: 'DEL-2024-090',
        clientName: 'مؤسسة النور للأثاث',
        address: 'حي المحيط، الدار البيضاء',
        time: '14:30',
        packageType: 'أجزاء أثاث',
        weight: '12 كغ',
        priority: 'عادي'
      },
      {
        id: 'DEL-2024-091',
        clientName: 'شركة الخليج للمعدات',
        address: 'المنطقة الصناعية، برشيد',
        time: '15:45',
        packageType: 'قطع غيار',
        weight: '3.8 كغ',
        priority: 'عالي'
      },
      {
        id: 'DEL-2024-092',
        clientName: 'مكتبة الطالب',
        address: 'الحي الجامعي، الرباط',
        time: '17:00',
        packageType: 'كتب ومعدات مكتبية',
        weight: '2.1 كغ',
        priority: 'عادي'
      }
    ],
    
    // Recent notifications
    notifications: [
      { id: 1, type: 'new_delivery', message: 'طلبية جديدة متوفرة في منطقتك', time: '10:30', unread: true },
      { id: 2, type: 'payment', message: 'تم إيداع 420 درهم في حسابك', time: '09:15', unread: true },
      { id: 3, type: 'review', message: 'تقييم جديد 5 نجوم من شركة الأطلس', time: '08:45', unread: false },
      { id: 4, type: 'system', message: 'تحديث في نظام التتبع', time: '08:00', unread: false }
    ]
  })

  const handleLogout = () => {
    toast({
      title: "تم تسجيل الخروج",
      description: "تم تسجيل خروجك بنجاح",
    })
    router.push(`/${locale}/signin`)
  }

  const updateStatus = (newStatus: string) => {
    toast({
      title: "تم تحديث الحالة",
      description: `تم تغيير حالتك إلى: ${newStatus}`,
    })
  }

  const handleCallClient = (phone: string) => {
    toast({
      title: "اتصال بالعميل",
      description: `جاري الاتصال بـ ${phone}`,
    })
  }

  const handleOpenMap = () => {
    toast({
      title: "فتح الخريطة",
      description: "جاري فتح تطبيق الخرائط للتنقل...",
    })
  }

  const handleConfirmDelivery = () => {
    toast({
      title: "تم تأكيد التسليم",
      description: "تم تأكيد تسليم البضائع بنجاح",
    })
  }

  const handleSearchOrders = () => {
    router.push(`/${locale}/livreur/orders`)
  }

  return (
    <div className="min-h-screen bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Truck className="h-8 w-8 text-blue-600" />
              <span className="mr-2 text-xl font-bold text-gray-900">GatExpress Livreur</span>
            </div>
            
            <div className="flex items-center space-x-4 rtl:space-x-reverse">
              <div className="text-sm text-gray-500">
                {currentTime.toLocaleTimeString('ar-MA')}
              </div>
              
              <Badge 
                variant={livreurData.status === 'متاح للتوصيل' ? 'default' : 'secondary'}
                className="px-3 py-1"
              >
                {livreurData.status}
              </Badge>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => updateStatus(livreurData.status === 'متاح للتوصيل' ? 'مشغول' : 'متاح للتوصيل')}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                تغيير الحالة
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
              >
                <LogOut className="h-4 w-4 mr-2" />
                خروج
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">أهلاً بك، {livreurData.fullName}</h1>
              <p className="text-gray-600 mt-1">استعرض طلبات التوصيل وإحصائياتك اليوم</p>
            </div>
            <div className="flex items-center space-x-4 rtl:space-x-reverse">
              <Avatar className="h-12 w-12">
                <AvatarImage src={livreurData.avatar} alt={livreurData.fullName} />
                <AvatarFallback>{livreurData.fullName.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex items-center text-yellow-500">
                <Star className="h-5 w-5 fill-current" />
                <span className="mr-1 font-semibold">{livreurData.rating}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">توصيلات اليوم</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{livreurData.todayDeliveries}</div>
              <p className="text-xs text-muted-foreground">
                معدل نجاح {livreurData.successRate}%
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">أرباح اليوم</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{livreurData.todayEarnings} درهم</div>
              <p className="text-xs text-muted-foreground">
                +15% من أمس
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">إجمالي التوصيلات</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{livreurData.totalDeliveries}</div>
              <p className="text-xs text-muted-foreground">
                منذ الانضمام
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">ساعات العمل</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{livreurData.workingHours}</div>
              <p className="text-xs text-muted-foreground">
                ساعة اليوم
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Current Delivery */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>التوصيلة الحالية</CardTitle>
                <CardDescription>تفاصيل طلبية البضائع الجارية</CardDescription>
              </CardHeader>
              <CardContent>
                {livreurData.currentDelivery ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                      <div>
                        <h3 className="font-semibold text-lg">{livreurData.currentDelivery.clientName}</h3>
                        <p className="text-gray-600">{livreurData.currentDelivery.trackingNumber}</p>
                        <p className="text-sm text-gray-500">{livreurData.currentDelivery.packageType}</p>
                      </div>
                      <div className="text-center">
                        {livreurData.currentDelivery.isUrgent && (
                          <Badge variant="destructive" className="mb-2">
                            عاجل
                          </Badge>
                        )}
                        <Badge variant="default" className="bg-blue-600">
                          {livreurData.currentDelivery.status}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center text-sm">
                          <Warehouse className="h-4 w-4 text-gray-400 mr-2" />
                          <span className="text-gray-600">نقطة الاستلام:</span>
                        </div>
                        <p className="text-sm font-medium pr-6">
                          {livreurData.currentDelivery.pickupAddress}
                        </p>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center text-sm">
                          <MapPin className="h-4 w-4 text-gray-400 mr-2" />
                          <span className="text-gray-600">نقطة التسليم:</span>
                        </div>
                        <p className="text-sm font-medium pr-6">
                          {livreurData.currentDelivery.deliveryAddress}
                        </p>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                      <div>
                        <p className="text-xs text-gray-500">نوع البضاعة</p>
                        <p className="font-semibold">{livreurData.currentDelivery.packageType}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">الوزن</p>
                        <p className="font-semibold">{livreurData.currentDelivery.weight}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">المسافة</p>
                        <p className="font-semibold">{livreurData.currentDelivery.distance}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">الموعد النهائي</p>
                        <p className="font-semibold">{livreurData.currentDelivery.deadline}</p>
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm"><strong>المستلم:</strong> {livreurData.currentDelivery.receiverName}</p>
                      <p className="text-sm"><strong>هاتف المستلم:</strong> {livreurData.currentDelivery.receiverPhone}</p>
                    </div>
                    
                    <div className="flex space-x-3 rtl:space-x-reverse">
                      <Button 
                        className="flex-1"
                        onClick={() => handleCallClient(livreurData.currentDelivery.clientPhone)}
                      >
                        <Phone className="h-4 w-4 mr-2" />
                        اتصال بالعميل
                      </Button>
                      <Button 
                        variant="outline" 
                        className="flex-1"
                        onClick={handleOpenMap}
                      >
                        <Navigation className="h-4 w-4 mr-2" />
                        فتح الخريطة
                      </Button>
                      <Button 
                        variant="outline" 
                        className="flex-1"
                        onClick={handleConfirmDelivery}
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        تأكيد التسليم
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Box className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">لا توجد توصيلات حالياً</p>
                    <Button className="mt-4" onClick={handleSearchOrders}>
                      ابحث عن طلبيات
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="h-5 w-5 mr-2" />
                  الإشعارات
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {livreurData.notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-3 rounded-lg border ${
                        notification.unread ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200'
                      }`}
                    >
                      <p className="text-sm font-medium">{notification.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Deliveries */}
            <Card>
              <CardHeader>
                <CardTitle>التوصيلات القادمة</CardTitle>
                <CardDescription>طلبات اليوم المتبقية</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {livreurData.upcomingDeliveries.map((delivery, index) => (
                    <div key={delivery.id} className="flex items-center space-x-3 rtl:space-x-reverse p-3 rounded-lg border">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-semibold text-blue-600">{index + 1}</span>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {delivery.clientName}
                        </p>
                        <p className="text-sm text-gray-500 truncate">
                          {delivery.address}
                        </p>
                        <p className="text-xs text-gray-400">
                          {delivery.time} • {delivery.packageType} • {delivery.weight}
                        </p>
                        {delivery.priority === 'عالي' && (
                          <Badge variant="destructive" className="text-xs">
                            أولوية عالية
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>إجراءات سريعة</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Link href={`/${locale}/livreur/profile`}>
                    <Button variant="outline" className="w-full justify-start">
                      <User className="h-4 w-4 mr-2" />
                      الملف الشخصي
                    </Button>
                  </Link>
                  <Link href={`/${locale}/livreur/orders`}>
                    <Button variant="outline" className="w-full justify-start">
                      <Package className="h-4 w-4 mr-2" />
                      إدارة الطلبات
                    </Button>
                  </Link>
                  <Link href={`/${locale}/livreur/earnings`}>
                    <Button variant="outline" className="w-full justify-start">
                      <DollarSign className="h-4 w-4 mr-2" />
                      الأرباح والمدفوعات
                    </Button>
                  </Link>
                  <Button variant="outline" className="w-full justify-start" onClick={handleOpenMap}>
                    <Map className="h-4 w-4 mr-2" />
                    عرض أفضل الطرق
                  </Button>
                  <Button variant="outline" className="w-full justify-start" onClick={handleSearchOrders}>
                    <Target className="h-4 w-4 mr-2" />
                    البحث عن طلبات
                  </Button>
                  <Link href={`/${locale}/livreur/settings`}>
                    <Button variant="outline" className="w-full justify-start">
                      <Settings className="h-4 w-4 mr-2" />
                      الإعدادات
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      
      <Toaster />
    </div>
  )
}

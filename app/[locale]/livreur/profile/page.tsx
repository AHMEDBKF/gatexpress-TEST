'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import Link from 'next/link'
import { 
  User, 
  Star, 
  MapPin, 
  Truck,
  Calendar,
  Award,
  TrendingUp,
  Package,
  Clock,
  DollarSign,
  ArrowLeft,
  Edit,
  Camera,
  Phone,
  Mail,
  CreditCard,
  Shield,
  Home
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

interface LivreurProfilePageProps {
  params: Promise<{
    locale: string
  }>
}

export default function LivreurProfilePage({ params }: LivreurProfilePageProps) {
  const { toast } = useToast()
  const [dict, setDict] = useState(dictionaries.en)
  const [locale, setLocale] = useState('en')
  const [isRTL, setIsRTL] = useState(false)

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
  
  // Livreur profile data
  const [profile] = useState({
    id: 'LIV001',
    fullName: 'محمد أحمد المُسلم',
    email: 'mohamed.livreur@example.com',
    phone: '+212 600 123 456',
    address: 'الدار البيضاء، المغرب',
    joinDate: '2023-03-20',
    avatar: '/placeholder-user.jpg',
    
    // Vehicle Information
    vehicleType: 'دراجة نارية',
    vehicleNumber: 'MOT-5678',
    vehicleModel: 'ياماها 125cc 2021',
    licenseNumber: 'DL987654321',
    insurance: 'ساري المفعول حتى 2025/08/15',
    
    // Stats
    totalDeliveries: 2156,
    successfulDeliveries: 2089,
    rating: 4.9,
    totalEarnings: 28450,
    monthlyEarnings: 3200,
    
    // Performance Metrics
    onTimeDeliveryRate: 98,
    customerSatisfaction: 4.9,
    averageDeliveryTime: 22,
    averageDistance: 8.5,
    
    // Work Areas
    workAreas: ['الدار البيضاء', 'الرباط', 'سلا', 'تمارة'],
    
    // Working hours
    workingHours: {
      monday: '09:00 - 18:00',
      tuesday: '09:00 - 18:00', 
      wednesday: '09:00 - 18:00',
      thursday: '09:00 - 18:00',
      friday: '09:00 - 18:00',
      saturday: '10:00 - 16:00',
      sunday: 'عطلة'
    },
    
    // Recent Achievements
    achievements: [
      { id: 1, title: 'أفضل مُسلم للشهر', date: '2024-01-01', icon: '🏆' },
      { id: 2, title: '2000 تسليمة ناجحة', date: '2023-12-20', icon: '📦' },
      { id: 3, title: 'تقييم ممتاز 4.9', date: '2023-12-15', icon: '⭐' },
      { id: 4, title: 'سرعة في التسليم', date: '2023-11-30', icon: '⚡' },
    ],
    
    // Recent Reviews
    recentReviews: [
      { id: 1, customer: 'سعاد الزهراء', rating: 5, comment: 'سرعة فائقة ومهنية عالية', date: '2024-01-12' },
      { id: 2, customer: 'عبد الرحمن علي', rating: 5, comment: 'مُسلم محترف وودود', date: '2024-01-10' },
      { id: 3, customer: 'فاطمة المهدي', rating: 5, comment: 'تسليم سريع وآمن', date: '2024-01-08' },
      { id: 4, customer: 'أحمد بنعلي', rating: 4, comment: 'خدمة جيدة', date: '2024-01-05' },
    ],

    // Monthly stats
    monthlyStats: [
      { month: 'يناير', deliveries: 156, earnings: 3200, rating: 4.9 },
      { month: 'ديسمبر', deliveries: 142, earnings: 2950, rating: 4.8 },
      { month: 'نوفمبر', deliveries: 138, earnings: 2800, rating: 4.9 },
      { month: 'أكتوبر', deliveries: 151, earnings: 3100, rating: 4.8 },
    ]
  })

  const successRate = Math.round((profile.successfulDeliveries / profile.totalDeliveries) * 100)

  if (!dict) {
    return <div className="flex items-center justify-center min-h-screen">جاري التحميل...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href={`/${locale}/livreur/dashboard`}>
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  العودة للوحة التحكم
                </Button>
              </Link>
              <Separator orientation="vertical" className="h-6" />
              <User className="h-6 w-6 text-red-600" />
              <h1 className="text-xl font-semibold text-gray-900">الملف الشخصي</h1>
            </div>
            
            <Link href={`/${locale}/livreur/settings`}>
              <Button variant="outline">
                <Edit className="h-4 w-4 mr-2" />
                تحرير الملف
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Profile Overview */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="relative">
                    <Avatar className="h-24 w-24">
                      <AvatarImage src={profile.avatar} alt={profile.fullName} />
                      <AvatarFallback className="text-2xl">
                        {profile.fullName.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <Button
                      size="icon"
                      variant="outline"
                      className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full"
                    >
                      <Camera className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <h2 className="mt-4 text-xl font-semibold">{profile.fullName}</h2>
                  <p className="text-sm text-gray-500">مُسلم معتمد</p>
                  <Badge className="mt-2 bg-green-100 text-green-800">
                    متاح للعمل
                  </Badge>
                  
                  <div className="mt-4 flex items-center space-x-1">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{profile.rating}</span>
                    <span className="text-sm text-gray-500">({profile.totalDeliveries} تقييم)</span>
                  </div>
                </div>
                
                <Separator className="my-6" />
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CreditCard className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">رقم المُسلم</p>
                      <p className="font-medium">{profile.id}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">البريد الإلكتروني</p>
                      <p className="font-medium">{profile.email}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">رقم الهاتف</p>
                      <p className="font-medium">{profile.phone}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Home className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">العنوان</p>
                      <p className="font-medium">{profile.address}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">تاريخ الانضمام</p>
                      <p className="font-medium">{new Date(profile.joinDate).toLocaleDateString('ar-MA')}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Vehicle Information */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Truck className="h-5 w-5 mr-2" />
                  معلومات المركبة
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">نوع المركبة</p>
                  <p className="font-medium">{profile.vehicleType}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500">رقم اللوحة</p>
                  <p className="font-medium">{profile.vehicleNumber}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500">الموديل</p>
                  <p className="font-medium">{profile.vehicleModel}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500">رخصة القيادة</p>
                  <p className="font-medium">{profile.licenseNumber}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">التأمين</p>
                  <div className="flex items-center space-x-2">
                    <Shield className="h-4 w-4 text-green-600" />
                    <p className="font-medium text-green-600">{profile.insurance}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Working Hours */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  ساعات العمل
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {Object.entries(profile.workingHours).map(([day, hours]) => {
                  const dayNames: { [key: string]: string } = {
                    monday: 'الاثنين',
                    tuesday: 'الثلاثاء',
                    wednesday: 'الأربعاء',
                    thursday: 'الخميس',
                    friday: 'الجمعة',
                    saturday: 'السبت',
                    sunday: 'الأحد'
                  }
                  
                  return (
                    <div key={day} className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">{dayNames[day]}</span>
                      <span className={`text-sm font-medium ${hours === 'عطلة' ? 'text-red-600' : 'text-gray-900'}`}>
                        {hours}
                      </span>
                    </div>
                  )
                })}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Performance Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-blue-600">{profile.totalDeliveries}</p>
                    <p className="text-sm text-gray-500">إجمالي التسليمات</p>
                  </div>
                  <Package className="h-8 w-8 text-blue-600" />
                </div>
              </Card>
              
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-green-600">{successRate}%</p>
                    <p className="text-sm text-gray-500">معدل النجاح</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-green-600" />
                </div>
              </Card>
              
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-yellow-600">{profile.rating}</p>
                    <p className="text-sm text-gray-500">التقييم</p>
                  </div>
                  <Star className="h-8 w-8 text-yellow-600" />
                </div>
              </Card>
              
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-purple-600">{profile.totalEarnings}</p>
                    <p className="text-sm text-gray-500">إجمالي الأرباح</p>
                  </div>
                  <DollarSign className="h-8 w-8 text-purple-600" />
                </div>
              </Card>
            </div>

            {/* Performance Metrics */}
            <Card>
              <CardHeader>
                <CardTitle>مؤشرات الأداء</CardTitle>
                <CardDescription>
                  إحصائيات تفصيلية حول أدائك
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">معدل التسليم في الوقت المحدد</span>
                    <span className="text-sm text-gray-500">{profile.onTimeDeliveryRate}%</span>
                  </div>
                  <Progress value={profile.onTimeDeliveryRate} className="h-2" />
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">رضا العملاء</span>
                    <span className="text-sm text-gray-500">{profile.customerSatisfaction}/5</span>
                  </div>
                  <Progress value={(profile.customerSatisfaction / 5) * 100} className="h-2" />
                </div>
                
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <Clock className="h-4 w-4 text-blue-600" />
                      <span className="text-2xl font-bold text-blue-600">{profile.averageDeliveryTime}</span>
                      <span className="text-sm text-gray-500">دقيقة</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">متوسط وقت التسليم</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <MapPin className="h-4 w-4 text-green-600" />
                      <span className="text-2xl font-bold text-green-600">{profile.averageDistance}</span>
                      <span className="text-sm text-gray-500">كم</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">متوسط المسافة</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Work Areas */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  مناطق العمل
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {profile.workAreas.map((area, index) => (
                    <Badge key={index} variant="secondary" className="text-sm">
                      {area}
                    </Badge>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4" size="sm">
                  <Edit className="h-4 w-4 mr-2" />
                  تحرير المناطق
                </Button>
              </CardContent>
            </Card>

            {/* Monthly Statistics */}
            <Card>
              <CardHeader>
                <CardTitle>الإحصائيات الشهرية</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {profile.monthlyStats.map((stat, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium">{stat.month}</h4>
                        <div className="flex items-center space-x-4 mt-1">
                          <span className="text-sm text-gray-600">{stat.deliveries} تسليمة</span>
                          <span className="text-sm text-green-600 font-medium">{stat.earnings} درهم</span>
                          <div className="flex items-center">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                            <span className="text-sm">{stat.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="h-5 w-5 mr-2" />
                  الإنجازات
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {profile.achievements.map((achievement) => (
                    <div key={achievement.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                      <div className="text-2xl">{achievement.icon}</div>
                      <div className="flex-1">
                        <h4 className="font-medium">{achievement.title}</h4>
                        <p className="text-sm text-gray-500">
                          {new Date(achievement.date).toLocaleDateString('ar-MA')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Reviews */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Star className="h-5 w-5 mr-2" />
                  آخر التقييمات
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {profile.recentReviews.map((review) => (
                    <div key={review.id} className="border-b last:border-b-0 pb-4 last:pb-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <h4 className="font-medium">{review.customer}</h4>
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < review.rating
                                      ? 'fill-yellow-400 text-yellow-400'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{review.comment}</p>
                        </div>
                        <span className="text-xs text-gray-500">
                          {new Date(review.date).toLocaleDateString('ar-MA')}
                        </span>
                      </div>
                    </div>
                  ))}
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

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  ArrowLeft,
  Search,
  Package,
  MapPin,
  Clock,
  CheckCircle,
  Truck,
  AlertCircle,
  Eye,
  Download,
  Phone,
  User,
  Calendar,
  Navigation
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

interface TrackingProps {
  params: Promise<{
    locale: string
  }>
}

export default function PackageTracking({ params }: TrackingProps) {
  const [dict, setDict] = useState(dictionaries.en)
  const [locale, setLocale] = useState('en')
  const [isRTL, setIsRTL] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [trackingNumber, setTrackingNumber] = useState("")
  const [trackingResult, setTrackingResult] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    params.then(({ locale: paramLocale }) => {
      setLocale(paramLocale)
      setIsRTL(paramLocale === 'ar')
      const selectedDict = dictionaries[paramLocale as keyof typeof dictionaries] || dictionaries.en
      setDict(selectedDict)
    })
  }, [params])

  // Mock tracking data
  const mockTrackingData = {
    "PKG001": {
      id: "PKG001",
      status: "delivered",
      statusText: "تم التسليم",
      recipient: "أحمد محمد",
      sender: "شركة التجارة المتقدمة",
      origin: "الدار البيضاء",
      destination: "الرباط",
      estimatedDelivery: "2025-01-20",
      actualDelivery: "2025-01-20 14:30",
      weight: "2.5 كيلوغرام",
      value: "500 درهم",
      serviceType: "عادي",
      trackingHistory: [
        {
          date: "2025-01-18 09:00",
          status: "استلام الطرد",
          location: "مركز الدار البيضاء",
          description: "تم استلام الطرد من المرسل"
        },
        {
          date: "2025-01-18 15:30", 
          status: "قيد النقل",
          location: "مركز الدار البيضاء",
          description: "الطرد في طريقه إلى المحطة التالية"
        },
        {
          date: "2025-01-19 08:00",
          status: "وصل للمحطة",
          location: "مركز الرباط",
          description: "وصل الطرد إلى مركز الرباط"
        },
        {
          date: "2025-01-20 10:00",
          status: "خرج للتوصيل",
          location: "مركز الرباط",
          description: "الطرد مع السائق للتوصيل"
        },
        {
          date: "2025-01-20 14:30",
          status: "تم التسليم",
          location: "الرباط - حي الأكدال",
          description: "تم تسليم الطرد بنجاح للمستلم"
        }
      ]
    },
    "PKG002": {
      id: "PKG002",
      status: "in_transit",
      statusText: "قيد التوصيل",
      recipient: "فاطمة علي",
      sender: "أحمد محمد",
      origin: "الرباط",
      destination: "فاس",
      estimatedDelivery: "2025-01-23",
      actualDelivery: null,
      weight: "1.2 كيلوغرام",
      value: "300 درهم",
      serviceType: "سريع",
      trackingHistory: [
        {
          date: "2025-01-22 10:00",
          status: "استلام الطرد",
          location: "مركز الرباط",
          description: "تم استلام الطرد من المرسل"
        },
        {
          date: "2025-01-22 16:00",
          status: "قيد النقل",
          location: "مركز الرباط",
          description: "الطرد في طريقه إلى المحطة التالية"
        },
        {
          date: "2025-01-23 09:00",
          status: "وصل للمحطة",
          location: "مركز فاس",
          description: "وصل الطرد إلى مركز فاس"
        }
      ]
    }
  }

  const recentPackages = [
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

  const handleTrackPackage = async () => {
    if (!trackingNumber.trim()) {
      alert("يرجى إدخال رقم التتبع")
      return
    }

    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const result = mockTrackingData[trackingNumber as keyof typeof mockTrackingData]
    if (result) {
      setTrackingResult(result)
    } else {
      setTrackingResult(null)
      alert("لم يتم العثور على الطرد. تأكد من رقم التتبع.")
    }
    setIsLoading(false)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "in_transit":
        return <Truck className="h-5 w-5 text-blue-600" />
      case "pending":
        return <Clock className="h-5 w-5 text-orange-600" />
      default:
        return <Package className="h-5 w-5 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-800"
      case "in_transit":
        return "bg-blue-100 text-blue-800"
      case "pending":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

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
                <h1 className="text-xl font-semibold text-gray-900">تتبع الطرود</h1>
                <p className="text-sm text-gray-500">تابع حالة شحناتك في الوقت الفعلي</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="track" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="track" className="flex items-center space-x-2">
              <Search className="h-4 w-4" />
              <span>تتبع طرد</span>
            </TabsTrigger>
            <TabsTrigger value="recent" className="flex items-center space-x-2">
              <Package className="h-4 w-4" />
              <span>الطرود الأخيرة</span>
            </TabsTrigger>
          </TabsList>

          {/* Track Package Tab */}
          <TabsContent value="track">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Search Section */}
              <div className="lg:col-span-1">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Search className="h-5 w-5 mr-2" />
                      تتبع طرد
                    </CardTitle>
                    <CardDescription>
                      أدخل رقم التتبع لمعرفة حالة طردك
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="trackingNumber">رقم التتبع</Label>
                      <Input
                        id="trackingNumber"
                        value={trackingNumber}
                        onChange={(e) => setTrackingNumber(e.target.value)}
                        placeholder="مثال: PKG001"
                        onKeyPress={(e) => e.key === 'Enter' && handleTrackPackage()}
                      />
                    </div>
                    <Button onClick={handleTrackPackage} disabled={isLoading} className="w-full">
                      <Search className="h-4 w-4 mr-2" />
                      {isLoading ? "جاري البحث..." : "تتبع الطرد"}
                    </Button>
                    
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <p className="text-sm text-blue-800 font-medium">للتجربة:</p>
                      <div className="text-sm text-blue-600 space-y-1 mt-1">
                        <p>PKG001 - طرد تم تسليمه</p>
                        <p>PKG002 - طرد قيد التوصيل</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Tracking Results */}
              <div className="lg:col-span-2">
                {trackingResult ? (
                  <div className="space-y-6">
                    {/* Package Summary */}
                    <Card>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="flex items-center">
                            <Package className="h-5 w-5 mr-2" />
                            طرد رقم {trackingResult.id}
                          </CardTitle>
                          <Badge className={getStatusColor(trackingResult.status)}>
                            {trackingResult.statusText}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div className="flex items-center space-x-3">
                              <User className="h-4 w-4 text-gray-500" />
                              <div>
                                <p className="text-sm text-gray-500">المستلم</p>
                                <p className="font-medium">{trackingResult.recipient}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-3">
                              <MapPin className="h-4 w-4 text-gray-500" />
                              <div>
                                <p className="text-sm text-gray-500">من - إلى</p>
                                <p className="font-medium">{trackingResult.origin} → {trackingResult.destination}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-3">
                              <Package className="h-4 w-4 text-gray-500" />
                              <div>
                                <p className="text-sm text-gray-500">الوزن</p>
                                <p className="font-medium">{trackingResult.weight}</p>
                              </div>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div className="flex items-center space-x-3">
                              <Truck className="h-4 w-4 text-gray-500" />
                              <div>
                                <p className="text-sm text-gray-500">نوع الخدمة</p>
                                <p className="font-medium">{trackingResult.serviceType}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-3">
                              <Calendar className="h-4 w-4 text-gray-500" />
                              <div>
                                <p className="text-sm text-gray-500">
                                  {trackingResult.actualDelivery ? "تاريخ التسليم" : "التسليم المتوقع"}
                                </p>
                                <p className="font-medium">
                                  {trackingResult.actualDelivery || trackingResult.estimatedDelivery}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-3">
                              <AlertCircle className="h-4 w-4 text-gray-500" />
                              <div>
                                <p className="text-sm text-gray-500">القيمة</p>
                                <p className="font-medium">{trackingResult.value}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Tracking Timeline */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Navigation className="h-5 w-5 mr-2" />
                          تاريخ التتبع
                        </CardTitle>
                        <CardDescription>
                          تفاصيل مسار الطرد من الإرسال حتى التسليم
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-6">
                          {trackingResult.trackingHistory.map((event: any, index: number) => (
                            <div key={index} className="flex items-start space-x-4">
                              <div className={`rounded-full p-2 ${
                                index === 0 ? 'bg-green-100' : 'bg-gray-100'
                              }`}>
                                {getStatusIcon(event.status)}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between">
                                  <h4 className="font-medium text-gray-900">{event.status}</h4>
                                  <span className="text-sm text-gray-500">{event.date}</span>
                                </div>
                                <p className="text-sm text-gray-600 mt-1">{event.description}</p>
                                <div className="flex items-center text-sm text-gray-500 mt-1">
                                  <MapPin className="h-3 w-3 mr-1" />
                                  {event.location}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ) : (
                  <Card>
                    <CardContent className="flex items-center justify-center h-64">
                      <div className="text-center">
                        <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">
                          ابحث عن طردك
                        </h3>
                        <p className="text-gray-500">
                          أدخل رقم التتبع في الحقل المجاور لبدء التتبع
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Recent Packages Tab */}
          <TabsContent value="recent">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Package className="h-5 w-5 mr-2" />
                  الطرود الأخيرة
                </CardTitle>
                <CardDescription>
                  جميع طرودك المرسلة مؤخراً
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentPackages.map((pkg) => (
                    <div key={pkg.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center space-x-4">
                        <div className="bg-red-100 p-2 rounded-full">
                          <Package className="h-4 w-4 text-red-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">#{pkg.id}</p>
                          <p className="text-sm text-gray-500">إلى: {pkg.recipient}</p>
                          <p className="text-sm text-gray-500">{pkg.destination}</p>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <Badge className={pkg.statusColor}>
                          {pkg.status}
                        </Badge>
                        <p className="text-sm text-gray-500 mt-1">{pkg.date}</p>
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-2"
                          onClick={() => {
                            setTrackingNumber(pkg.id)
                            handleTrackPackage()
                          }}
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          تتبع
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="text-center mt-6">
                  <Button variant="outline">
                    عرض المزيد
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

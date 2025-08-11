"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Truck,
  Package,
  MapPin,
  Clock,
  Shield,
  Users,
  BarChart3,
  Phone,
  Mail,
  MessageCircle,
  Search,
  CheckCircle,
  AlertCircle,
  Star,
  Globe,
  Zap,
  Award,
  TrendingUp,
  Calendar,
  Calculator,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  const [trackingCode, setTrackingCode] = useState("")
  const [trackingResult, setTrackingResult] = useState<any>(null)

  const handleTracking = (e: React.FormEvent) => {
    e.preventDefault()
    if (trackingCode === "123456") {
      setTrackingResult({
        status: "delivered",
        message: "تم تسليم الطرد بنجاح",
        location: "الدار البيضاء",
        date: "2025-01-06",
        time: "14:30",
      })
    } else if (trackingCode.length > 0) {
      setTrackingResult({
        status: "invalid",
        message: "رمز التتبع غير صحيح",
        location: "",
        date: "",
        time: "",
      })
    }
  }

  const services = [
    {
      icon: <Truck className="h-12 w-12 text-red-600" />,
      title: "النقل البري",
      description: "خدمات نقل سريعة وآمنة بين جميع المدن المغربية",
      features: ["تتبع مباشر", "تأمين شامل", "توصيل سريع"],
    },
    {
      icon: <Package className="h-12 w-12 text-red-600" />,
      title: "الشحن السريع",
      description: "خدمات الشحن العاجل للطرود والوثائق المهمة",
      features: ["توصيل في نفس اليوم", "خدمة 24/7", "ضمان الوقت"],
    },
    {
      icon: <Shield className="h-12 w-12 text-red-600" />,
      title: "التخزين الآمن",
      description: "مستودعات حديثة ومؤمنة لحفظ البضائع",
      features: ["أمان عالي", "مراقبة مستمرة", "تحكم في المناخ"],
    },
    {
      icon: <Globe className="h-12 w-12 text-red-600" />,
      title: "الاستيراد والتصدير",
      description: "خدمات شاملة للتجارة الدولية والإجراءات الجمركية",
      features: ["إجراءات جمركية", "شحن دولي", "استشارات تجارية"],
    },
  ]

  const stats = [
    { icon: <Package className="h-8 w-8" />, value: "50,000+", label: "طرد مُسلم" },
    { icon: <Users className="h-8 w-8" />, value: "5,000+", label: "عميل راضي" },
    { icon: <Truck className="h-8 w-8" />, value: "100+", label: "مركبة" },
    { icon: <MapPin className="h-8 w-8" />, value: "25+", label: "مدينة مغطاة" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-red-600 to-yellow-500 text-white shadow-2xl">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-white/20 p-3 rounded-full">
                <Truck className="h-8 w-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">GatExpress</h1>
                <p className="text-sm opacity-90">حلول النقل والوجستيك</p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="#home" className="hover:text-yellow-200 transition-colors font-medium">
                الرئيسية
              </Link>
              <Link href="#services" className="hover:text-yellow-200 transition-colors font-medium">
                الخدمات
              </Link>
              <Link href="#tracking" className="hover:text-yellow-200 transition-colors font-medium">
                التتبع
              </Link>
              <Link href="/simple-register" className="hover:text-yellow-200 transition-colors font-medium">
                إنشاء حساب
              </Link>
              <Link href="/fr/signin" className="hover:text-yellow-200 transition-colors font-medium">
                تسجيل الدخول
              </Link>
              <Link href="/system-status" className="hover:text-yellow-200 transition-colors font-medium">
                حالة النظام
              </Link>
              <Link href="#contact" className="hover:text-yellow-200 transition-colors font-medium">
                اتصل بنا
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-red-100 text-red-800 hover:bg-red-200">
                  <Star className="h-4 w-4 mr-2" />
                  الشركة الرائدة في المغرب
                </Badge>
                <h2 className="text-5xl font-bold text-gray-900 leading-tight">
                  حلول النقل والوجستيك
                  <span className="text-red-600"> الاحترافية</span>
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  نقدم خدمات نقل وشحن متطورة مع تتبع مباشر وضمان الجودة. شريكك الموثوق في عالم اللوجستيك.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link href="/simple-register">
                  <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white px-8 py-3">
                    <Package className="h-5 w-5 mr-2" />
                    إنشاء حساب جديد
                  </Button>
                </Link>
                <Link href="/system-status">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-red-600 text-red-600 hover:bg-red-50 px-8 py-3 bg-transparent"
                  >
                    <BarChart3 className="h-5 w-5 mr-2" />
                    حالة النظام
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-red-100 to-yellow-100 rounded-3xl p-8">
                <Image
                  src="/placeholder.svg?height=400&width=500"
                  alt="خدمات النقل"
                  width={500}
                  height={400}
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New System Features */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-green-100 text-green-800 hover:bg-green-200 mb-4">
              <CheckCircle className="h-4 w-4 mr-2" />
              النظام الجديد متاح الآن
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">نظام إدارة محدث وعامل</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              تم تطوير نظام متكامل لإدارة العملاء والسائقين مع ميزات متقدمة
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur">
              <CardHeader className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-xl">تسجيل المستخدمين</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600 text-center">نظام تسجيل محلي آمن ومتطور</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    <span>تشفير كلمات المرور</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    <span>دعم العملاء والسائقين</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    <span>واجهة باللغة العربية</span>
                  </div>
                </div>
                <Link href="/simple-register" className="block">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">ابدأ الآن</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur">
              <CardHeader className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-xl">مراقبة النظام</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600 text-center">مراقبة حالة النظام في الوقت الفعلي</p>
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
                    <span>تشخيص الأخطاء</span>
                  </div>
                </div>
                <Link href="/system-status" className="block">
                  <Button className="w-full bg-green-600 hover:bg-green-700">عرض الحالة</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur">
              <CardHeader className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl">لوحة التحكم</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600 text-center">لوحات تحكم متخصصة لكل نوع مستخدم</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    <span>لوحة العملاء</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    <span>لوحة السائقين</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    <span>لوحة الإدارة</span>
                  </div>
                </div>
                <Link href="/fr/signin" className="block">
                  <Button className="w-full bg-purple-600 hover:bg-purple-700">تسجيل الدخول</Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <Card className="inline-block shadow-lg bg-gradient-to-r from-green-500 to-blue-500 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-center space-x-4">
                  <CheckCircle className="h-8 w-8" />
                  <div className="text-left">
                    <h3 className="text-xl font-bold">النظام جاهز للاستخدام!</h3>
                    <p className="text-green-100">جميع الوظائف تعمل بشكل مثالي</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="text-red-600">{stat.icon}</div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Package Tracking */}
      <section id="tracking" className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">تتبع الطرود</h2>
              <p className="text-xl text-gray-600">تابع شحنتك في الوقت الفعلي</p>
            </div>

            <Card className="shadow-2xl border-0">
              <CardHeader className="bg-gradient-to-r from-red-600 to-yellow-500 text-white rounded-t-lg">
                <CardTitle className="text-2xl flex items-center">
                  <Search className="h-6 w-6 mr-3" />
                  نظام التتبع المتقدم
                </CardTitle>
                <CardDescription className="text-white/90">
                  أدخل رمز التتبع للحصول على معلومات مفصلة عن شحنتك
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <form onSubmit={handleTracking} className="space-y-6">
                  <div className="flex gap-4">
                    <Input
                      type="text"
                      placeholder="أدخل رمز التتبع (جرب: 123456)"
                      value={trackingCode}
                      onChange={(e) => setTrackingCode(e.target.value)}
                      className="text-lg py-3 text-right"
                    />
                    <Button type="submit" size="lg" className="bg-red-600 hover:bg-red-700 px-8">
                      <Search className="h-5 w-5 mr-2" />
                      بحث
                    </Button>
                  </div>
                </form>

                {trackingResult && (
                  <div className="mt-8 p-6 rounded-lg border-2 border-dashed">
                    {trackingResult.status === "delivered" ? (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                        <div className="flex items-center mb-4">
                          <CheckCircle className="h-8 w-8 text-green-600 mr-3" />
                          <div>
                            <h3 className="text-xl font-bold text-green-800">{trackingResult.message}</h3>
                            <p className="text-green-600">الموقع: {trackingResult.location}</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-2 text-green-600" />
                            <span>التاريخ: {trackingResult.date}</span>
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-2 text-green-600" />
                            <span>الوقت: {trackingResult.time}</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                        <div className="flex items-center">
                          <AlertCircle className="h-8 w-8 text-red-600 mr-3" />
                          <h3 className="text-xl font-bold text-red-800">{trackingResult.message}</h3>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">خدماتنا المتميزة</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              نقدم مجموعة شاملة من خدمات النقل والوجستيك المصممة لتلبية احتياجاتك
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg">
                <CardHeader className="text-center pb-4">
                  <div className="mb-4 group-hover:scale-110 transition-transform duration-300">{service.icon}</div>
                  <CardTitle className="text-xl text-gray-900">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600 text-center">{service.description}</p>
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-700">
                        <CheckCircle className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full bg-red-600 hover:bg-red-700 mt-4">
                    <Link href="/simple-register" className="text-white">
                      اطلب الخدمة
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">
                  <Award className="h-4 w-4 mr-2" />
                  15 سنة من الخبرة
                </Badge>
                <h2 className="text-4xl font-bold text-gray-900">من نحن؟</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  GatExpress هي شركة مغربية رائدة في مجال النقل والوجستيك، تأسست عام 2010 وتخدم أكثر من 5000 عميل في
                  جميع أنحاء المملكة المغربية.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="flex items-center">
                    <TrendingUp className="h-5 w-5 text-red-600 mr-2" />
                    <span className="font-semibold">نمو مستمر</span>
                  </div>
                  <p className="text-sm text-gray-600">نمو سنوي بنسبة 25%</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <Shield className="h-5 w-5 text-red-600 mr-2" />
                    <span className="font-semibold">أمان مضمون</span>
                  </div>
                  <p className="text-sm text-gray-600">تأمين شامل على جميع الشحنات</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button className="bg-red-600 hover:bg-red-700">
                  <Users className="h-5 w-5 mr-2" />
                  انضم لعملائنا
                </Button>
                <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50 bg-transparent">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  تقرير الأداء
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-yellow-100 to-red-100 rounded-3xl p-8">
                <Image
                  src="/placeholder.svg?height=400&width=500"
                  alt="فريق العمل"
                  width={500}
                  height={400}
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">تواصل معنا</h2>
            <p className="text-xl text-gray-600">نحن هنا لخدمتك على مدار الساعة</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card className="shadow-2xl border-0">
                <CardHeader>
                  <CardTitle className="text-2xl">أرسل رسالة</CardTitle>
                  <CardDescription>سنرد عليك في أقرب وقت ممكن</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input placeholder="الاسم الكامل" className="text-right" />
                    <Input placeholder="رقم الهاتف" type="tel" className="text-right" />
                  </div>
                  <Input placeholder="البريد الإلكتروني" type="email" className="text-right" />
                  <Input placeholder="الموضوع" className="text-right" />
                  <textarea
                    placeholder="رسالتك"
                    className="w-full p-3 border border-gray-300 rounded-md text-right min-h-[120px]"
                  />
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-lg py-3">
                    <Mail className="h-5 w-5 mr-2" />
                    إرسال الرسالة
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Phone className="h-6 w-6 text-red-600 mr-3" />
                    <h3 className="text-lg font-semibold">اتصل بنا</h3>
                  </div>
                  <p className="text-gray-600 mb-2"> <span dir="ltr"> +212 6 35 23 91 95</span> </p>
                  <p className="text-gray-600">+212 5 22 98 76 54</p>
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Mail className="h-6 w-6 text-red-600 mr-3" />
                    <h3 className="text-lg font-semibold">البريد الإلكتروني</h3>
                  </div>
                  <p className="text-gray-600 mb-2">info@gatexpress.ma</p>
                  <p className="text-gray-600">support@gatexpress.ma</p>
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <MapPin className="h-6 w-6 text-red-600 mr-3" />
                    <h3 className="text-lg font-semibold">العنوان</h3>
                  </div>
                  <p className="text-gray-600">
                    شارع محمد الخامس، رقم 123
                    <br />
                    الدار البيضاء، المغرب
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Section */}
      <section className="py-16 bg-gradient-to-r from-red-600 to-yellow-500">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">الوصول السريع للنظام</h2>
            <p className="text-white/90 text-lg">ابدأ استخدام النظام الجديد الآن</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            <Link href="/simple-register">
              <Card className="group hover:scale-105 transition-all duration-300 shadow-xl cursor-pointer bg-white/95 backdrop-blur">
                <CardContent className="p-6 text-center">
                  <Users className="h-12 w-12 text-red-600 mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2">إنشاء حساب</h3>
                  <p className="text-sm text-gray-600">تسجيل مستخدم جديد</p>
                </CardContent>
              </Card>
            </Link>
            
            <Link href="/fr/signin">
              <Card className="group hover:scale-105 transition-all duration-300 shadow-xl cursor-pointer bg-white/95 backdrop-blur">
                <CardContent className="p-6 text-center">
                  <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2">تسجيل الدخول</h3>
                  <p className="text-sm text-gray-600">الوصول للحساب</p>
                </CardContent>
              </Card>
            </Link>
            
            <Link href="/system-status">
              <Card className="group hover:scale-105 transition-all duration-300 shadow-xl cursor-pointer bg-white/95 backdrop-blur">
                <CardContent className="p-6 text-center">
                  <BarChart3 className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2">حالة النظام</h3>
                  <p className="text-sm text-gray-600">مراقبة الأداء</p>
                </CardContent>
              </Card>
            </Link>
            
            <Link href="/api/auth/register">
              <Card className="group hover:scale-105 transition-all duration-300 shadow-xl cursor-pointer bg-white/95 backdrop-blur">
                <CardContent className="p-6 text-center">
                  <Globe className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2">API النظام</h3>
                  <p className="text-sm text-gray-600">قائمة المستخدمين</p>
                </CardContent>
              </Card>
            </Link>
          </div>
          
          <div className="text-center mt-8">
            <Badge className="bg-white/20 text-white text-lg px-6 py-2">
              <CheckCircle className="h-5 w-5 mr-2" />
              النظام عامل ومحدث - 100% جاهز للاستخدام
            </Badge>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Truck className="h-8 w-8 text-red-500" />
                <h3 className="text-2xl font-bold">GatExpress</h3>
              </div>
              <p className="text-gray-400">شريكك الموثوق في عالم النقل والوجستيك</p>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold">الخدمات</h4>
              <ul className="space-y-2 text-gray-400">
                <li>النقل البري</li>
                <li>الشحن السريع</li>
                <li>التخزين الآمن</li>
                <li>الاستيراد والتصدير</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold">النظام الجديد</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/simple-register" className="hover:text-white transition-colors">إنشاء حساب</Link></li>
                <li><Link href="/fr/signin" className="hover:text-white transition-colors">تسجيل الدخول</Link></li>
                <li><Link href="/system-status" className="hover:text-white transition-colors">حالة النظام</Link></li>
                <li><Link href="/api/auth/register" className="hover:text-white transition-colors">قائمة المستخدمين</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold">تابعنا</h4>
              <div className="flex space-x-4">
                <Button
                  size="sm"
                  variant="outline"
                  className="border-gray-600 text-gray-400 hover:text-white bg-transparent"
                >
                  Facebook
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="border-gray-600 text-gray-400 hover:text-white bg-transparent"
                >
                  Instagram
                </Button>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 GatExpress. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float Button */}
      <Link
        href="https://wa.me/212612345678"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 z-50"
      >
        <MessageCircle className="h-6 w-6" />
      </Link>
    </div>
  )
}

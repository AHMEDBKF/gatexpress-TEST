"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Users, Truck, ArrowRight, User } from "lucide-react"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface LoginSelectionProps {
  params: Promise<{
    locale: string
  }>
}

export default function LoginSelection({ params }: LoginSelectionProps) {
  const [locale, setLocale] = useState('ar')
  const router = useRouter()

  useEffect(() => {
    params.then(({ locale: paramLocale }) => {
      setLocale(paramLocale)
    })
  }, [params])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center p-4" dir="rtl">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <div className="mx-auto bg-white/20 p-4 rounded-full w-fit mb-4">
            <Truck className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">
            GateExpress Logistics
          </h1>
          <p className="text-blue-100 text-lg">
            اختر نوع تسجيل الدخول المناسب لك
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Admin Login */}
          <Card className="hover:shadow-2xl transition-all duration-300 border-0 bg-gradient-to-br from-red-50 to-orange-50">
            <CardHeader className="text-center">
              <div className="mx-auto bg-red-100 p-4 rounded-full w-fit mb-4">
                <Shield className="h-10 w-10 text-red-600" />
              </div>
              <CardTitle className="text-2xl text-red-900">
                تسجيل دخول إداري
              </CardTitle>
              <CardDescription className="text-red-700">
                للوصول إلى لوحة التحكم الشاملة وإدارة النظام
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-white p-4 rounded-lg border border-red-200">
                <h3 className="font-semibold text-red-900 mb-2">المميزات الإدارية:</h3>
                <ul className="space-y-1 text-sm text-red-700">
                  <li>• إدارة شاملة للمستخدمين</li>
                  <li>• مراقبة جميع الطرود والتوصيلات</li>
                  <li>• إدارة السائقين والمخازن</li>
                  <li>• تقارير مفصلة وإحصائيات</li>
                  <li>• إعدادات النظام والأسعار</li>
                </ul>
              </div>
              <Button 
                className="w-full h-12 bg-red-600 hover:bg-red-700 text-lg"
                onClick={() => router.push(`/${locale}/admin/login`)}
              >
                <Shield className="h-5 w-5 ml-2" />
                الدخول كمدير
                <ArrowRight className="h-5 w-5 mr-2" />
              </Button>
            </CardContent>
          </Card>

          {/* Regular Login */}
          <Card className="hover:shadow-2xl transition-all duration-300 border-0 bg-gradient-to-br from-blue-50 to-cyan-50">
            <CardHeader className="text-center">
              <div className="mx-auto bg-blue-100 p-4 rounded-full w-fit mb-4">
                <Users className="h-10 w-10 text-blue-600" />
              </div>
              <CardTitle className="text-2xl text-blue-900">
                تسجيل دخول عادي
              </CardTitle>
              <CardDescription className="text-blue-700">
                للعملاء والسائقين للوصول إلى حساباتهم
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-white p-4 rounded-lg border border-blue-200">
                <h3 className="font-semibold text-blue-900 mb-2">أنواع الحسابات:</h3>
                <div className="space-y-2 text-sm text-blue-700">
                  <div className="flex items-center">
                    <User className="h-4 w-4 ml-2" />
                    <span>العملاء - إدارة الطرود والتتبع</span>
                  </div>
                  <div className="flex items-center">
                    <Truck className="h-4 w-4 ml-2" />
                    <span>السائقين - استلام وتوصيل الطرود</span>
                  </div>
                </div>
              </div>
              <Button 
                className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-lg"
                onClick={() => router.push(`/${locale}/signin`)}
              >
                <Users className="h-5 w-5 ml-2" />
                تسجيل الدخول العادي
                <ArrowRight className="h-5 w-5 mr-2" />
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-8">
          <p className="text-blue-100 mb-4">
            ليس لديك حساب؟
          </p>
          <Link 
            href={`/${locale}/register`}
            className="text-white hover:text-blue-200 font-medium underline text-lg"
          >
            إنشاء حساب جديد
          </Link>
        </div>

        <div className="text-center mt-8">
          <p className="text-xs text-blue-200">
            النظام الشامل لإدارة الشحن والنقل © 2024 GateExpress
          </p>
        </div>
      </div>
    </div>
  )
}

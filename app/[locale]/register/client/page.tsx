"use client"

import React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { User, Mail, Phone, Lock, MapPin, ArrowLeft, Building } from "lucide-react"
import { useRouter } from "next/navigation"
import Link from "next/link"

// Import all dictionaries
import arDict from "../../dictionaries/ar.json"
import enDict from "../../dictionaries/en.json"
import frDict from "../../dictionaries/fr.json"

const dictionaries = {
  ar: arDict,
  en: enDict,
  fr: frDict
}

interface RegisterClientProps {
  params: Promise<{ locale: string }>
}

function RegisterClientComponent({ locale }: { locale: string }) {

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    password: "",
    confirmPassword: ""
  })
  const [isLoading, setIsLoading] = useState(false)
  const [dict, setDict] = useState<any>(dictionaries.en) // إضافة type
  const router = useRouter()
  const isRTL = locale === 'ar'

  // Load dictionary
  useEffect(() => {
    const selectedDict = dictionaries[locale as keyof typeof dictionaries] || dictionaries.en
    setDict(selectedDict)
  }, [locale])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Basic validation
    if (formData.password !== formData.confirmPassword) {
      alert("كلمات المرور غير متطابقة!")
      setIsLoading(false)
      return
    }

    if (formData.password.length < 6) {
      alert("كلمة المرور يجب أن تكون على الأقل 6 أحرف!")
      setIsLoading(false)
      return
    }

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          userType: 'CLIENT'  // تم تصحيح نوع المستخدم
        })
      })

      const data = await response.json()

      if (data.success) {
        alert("تم إنشاء الحساب بنجاح! يمكنك الآن تسجيل الدخول.")
        router.push(`/${locale}/signin`)  // تم تصحيح المسار
      } else {
        alert(data.message || "فشل إنشاء الحساب. حاول مرة أخرى.")
      }
    } catch (error) {
      console.error('Registration error:', error)
      alert("فشل إنشاء الحساب. تحقق من اتصالك بالإنترنت وحاول مرة أخرى.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 to-yellow-500 flex items-center justify-center p-4" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="w-full max-w-lg">
        <Card className="shadow-2xl">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto bg-blue-100 p-3 rounded-full w-fit">
              <User className="h-8 w-8 text-blue-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">
              🧍‍♂️ {dict?.auth?.clientRegister?.title || "تسجيل عميل"}
            </CardTitle>
            <CardDescription>
              {dict?.auth?.clientRegister?.subtitle || "املأ بياناتك لإنشاء حساب جديد"}
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">{dict?.auth?.clientRegister?.fullName || "الاسم الكامل"} *</Label>
                <div className="relative">
                  <User className={`absolute top-3 h-4 w-4 text-gray-400 ${isRTL ? 'right-3' : 'left-3'}`} />
                  <Input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="أدخل اسمك الكامل"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={`${isRTL ? 'pr-10 text-right' : 'pl-10'}`}
                    dir={isRTL ? 'rtl' : 'ltr'}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">{dict?.auth?.clientRegister?.email || "البريد الإلكتروني"} *</Label>
                <div className="relative">
                  <Mail className={`absolute top-3 h-4 w-4 text-gray-400 ${isRTL ? 'right-3' : 'left-3'}`} />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="example@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={`${isRTL ? 'pr-10' : 'pl-10'}`}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">{dict?.auth?.clientRegister?.phone || "الهاتف"} *</Label>
                <div className="relative">
                  <Phone className={`absolute top-3 h-4 w-4 text-gray-400 ${isRTL ? 'right-3' : 'left-3'}`} />
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+212 6XX XXX XXX"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`${isRTL ? 'pr-10' : 'pl-10'}`}
                    dir="ltr"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="city">{dict?.auth?.clientRegister?.city || "المدينة"} *</Label>
                <div className="relative">
                  <Building className={`absolute top-3 h-4 w-4 text-gray-400 ${isRTL ? 'right-3' : 'left-3'}`} />
                  <Input
                    id="city"
                    name="city"
                    type="text"
                    placeholder="مثال: الدار البيضاء، الرباط، مراكش..."
                    value={formData.city}
                    onChange={handleChange}
                    className={`${isRTL ? 'pr-10 text-right' : 'pl-10'}`}
                    dir={isRTL ? 'rtl' : 'ltr'}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">{dict?.auth?.clientRegister?.address || "العنوان"} *</Label>
                <div className="relative">
                  <MapPin className={`absolute top-3 h-4 w-4 text-gray-400 ${isRTL ? 'right-3' : 'left-3'}`} />
                  <Input
                    id="address"
                    name="address"
                    type="text"
                    placeholder="الحي، الشارع، رقم المنزل..."
                    value={formData.address}
                    onChange={handleChange}
                    className={`${isRTL ? 'pr-10 text-right' : 'pl-10'}`}
                    dir={isRTL ? 'rtl' : 'ltr'}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">{dict?.auth?.clientRegister?.password || "كلمة المرور"} *</Label>
                <div className="relative">
                  <Lock className={`absolute top-3 h-4 w-4 text-gray-400 ${isRTL ? 'right-3' : 'left-3'}`} />
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="أنشئ كلمة مرور قوية"
                    value={formData.password}
                    onChange={handleChange}
                    className={`${isRTL ? 'pr-10' : 'pl-10'}`}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">{dict?.auth?.clientRegister?.confirmPassword || "تأكيد كلمة المرور"} *</Label>
                <div className="relative">
                  <Lock className={`absolute top-3 h-4 w-4 text-gray-400 ${isRTL ? 'right-3' : 'left-3'}`} />
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    placeholder="أعد كتابة كلمة المرور"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`${isRTL ? 'pr-10' : 'pl-10'}`}
                    required
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-3"
                disabled={isLoading}
              >
                {isLoading ? dict?.auth?.clientRegister?.submitting || "جاري التسجيل..." : dict?.auth?.clientRegister?.submitButton || "تسجيل"}
              </Button>
            </form>

            <div className="mt-6 text-center space-y-4">
              <Link 
                href={`/${locale}/register`} 
                className={`flex items-center justify-center text-gray-600 hover:text-gray-800 font-medium ${isRTL ? 'flex-row-reverse' : ''}`}
              >
                <ArrowLeft className={`h-4 w-4 ${isRTL ? 'mr-2' : 'ml-2'}`} />
                {dict?.auth?.clientRegister?.backToChoice || "الرجوع للاختيار"}
              </Link>
              
              <p className="text-sm text-gray-600">
                {dict?.auth?.register?.hasAccount || "هل لديك حساب؟"}{" "}
                <Link href={`/${locale}/signin`} className="text-red-600 hover:text-red-700 font-medium underline">
                  {dict?.auth?.register?.signInLink || "تسجيل الدخول"}
                </Link>
              </p>
              
              <p className="text-xs text-gray-500 leading-relaxed">
                {dict?.auth?.clientRegister?.termsAccept || "بتسجيلك أنت توافق على الشروط."}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default async function RegisterClient({ params }: RegisterClientProps) {
  const { locale } = await params // تم إصلاح استخراج locale لـ Next.js 15
  
  return <RegisterClientComponent locale={locale} />
}

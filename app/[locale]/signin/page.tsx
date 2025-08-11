"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Truck, Lock, User, Shield, UserCheck, Settings } from "lucide-react"
import { useRouter } from "next/navigation"
import Link from "next/link"

// Import all dictionaries
import arDict from "../dictionaries/ar.json"
import enDict from "../dictionaries/en.json"
import frDict from "../dictionaries/fr.json"
import esDict from "../dictionaries/es.json"

const dictionaries = {
  ar: arDict,
  en: enDict,
  fr: frDict,
  es: esDict
}

interface SignInProps {
  params: Promise<{
    locale: string
  }>
}

export default function SignIn({ params }: SignInProps) {
  const [credentials, setCredentials] = useState({ email: "", password: "" })
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("client")
  const [dict, setDict] = useState<any>(dictionaries.en) // Use any to fix type issues
  const [locale, setLocale] = useState('en')
  const [isRTL, setIsRTL] = useState(false)
  const router = useRouter()

  useEffect(() => {
    let isMounted = true

    async function init() {
      try {
        const p = params as any
        const resolved = typeof p?.then === 'function' ? await p : p
        const paramLocale = resolved?.locale
        if (!isMounted) return
        setLocale(paramLocale)
        setIsRTL(paramLocale === 'ar')
        const selectedDict = dictionaries[paramLocale as keyof typeof dictionaries] || dictionaries.en
        setDict(selectedDict)
      } catch {
        // fallback
        setLocale('fr')
        setIsRTL(false)
        setDict(dictionaries.en)
      }
    }

    init()
    return () => { isMounted = false }
  }, [params])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      // Use the real login route and include credentials so the HTTP-only cookie is stored
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(credentials)
      })
      const data = await response.json()

      if (data.success) {
        // Rely on server-set HTTP-only cookie; no client-side cookie setting

        // Redirect based on role
        switch (data.user.userType || data.user.user_type) {
          case 'ADMIN':
            router.push(`/${locale}/admin/super-dashboard`)
            break
          case 'CLIENT':
            router.push(`/${locale}/client/dashboard`)
            break
          case 'DRIVER':
            // Use 'livreur' for FR (and AR if you prefer), otherwise 'driver'
            if (locale === 'fr' || locale === 'ar') {
              router.push(`/${locale}/livreur/dashboard`)
            } else {
              router.push(`/${locale}/driver/dashboard`)
            }
            break
          default:
            router.push(`/${locale}`)
            break
        }
      } else {
        alert(data.error || dict.signin?.invalidCredentials || "بيانات الدخول غير صحيحة")
      }
    } catch (error) {
      console.error('Login error:', error)
      alert(dict.signin?.loginFailed || "فشل تسجيل الدخول. حاول مرة أخرى.")
    } finally {
      setIsLoading(false)
    }
  }

  const getDemoCredentials = () => {
    switch (activeTab) {
      case 'client':
        return { email: 'client@gatexpress.ma', password: 'client123' }
      case 'driver':
        return { email: 'driver@gatexpress.ma', password: 'driver123' }
      case 'admin':
        return { email: 'admin@gatexpress.ma', password: 'admin123' }
      default:
        return { email: '', password: '' }
    }
  }

  const fillDemoCredentials = () => {
    const demo = getDemoCredentials()
    setCredentials(demo)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 to-yellow-500 flex items-center justify-center p-4" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="w-full max-w-md">
        <Card className="shadow-2xl">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto bg-red-100 p-3 rounded-full w-fit">
              <Truck className="h-8 w-8 text-red-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">
              {dict.signin?.title || "تسجيل الدخول"}
            </CardTitle>
            <CardDescription>
              {dict.signin?.description || "اختر نوع حسابك وأدخل بياناتك للدخول"}
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="client" className="flex items-center space-x-2">
                  <User className="h-4 w-4" />
                  <span>{dict.signin?.client || "عميل"}</span>
                </TabsTrigger>
                <TabsTrigger value="driver" className="flex items-center space-x-2">
                  <Truck className="h-4 w-4" />
                  <span>{dict.signin?.driver || "سائق"}</span>
                </TabsTrigger>
                <TabsTrigger value="admin" className="flex items-center space-x-2">
                  <Shield className="h-4 w-4" />
                  <span>{dict.signin?.admin || "إدارة"}</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="client" className="space-y-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <UserCheck className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-blue-900">
                    {dict.signin?.clientLogin || "تسجيل دخول العملاء"}
                  </h3>
                  <p className="text-sm text-blue-700">
                    {dict.signin?.clientDescription || "للوصول إلى لوحة تحكم العملاء وإدارة طرودك"}
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="driver" className="space-y-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <Truck className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-green-900">
                    {dict.signin?.driverLogin || "تسجيل دخول السائقين"}
                  </h3>
                  <p className="text-sm text-green-700">
                    {dict.signin?.driverDescription || "للوصول إلى طلبات التوصيل وإدارة رحلاتك"}
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="admin" className="space-y-4">
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <Settings className="h-8 w-8 text-red-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-red-900">
                    {dict.signin?.adminLogin || "تسجيل دخول الإدارة"}
                  </h3>
                  <p className="text-sm text-red-700 mb-3">
                    {dict.signin?.adminDescription || "للوصول إلى لوحة التحكم الإدارية ومراقبة النظام"}
                  </p>
                  <Button 
                    className="w-full bg-red-600 hover:bg-red-700" 
                    onClick={() => router.push(`/${locale}/admin/login`)}
                  >
                    <Shield className="h-4 w-4 ml-2" />
                    الانتقال إلى الصفحة الإدارية
                  </Button>
                </div>
              </TabsContent>
            </Tabs>

            <form onSubmit={handleSubmit} className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label htmlFor="email">{dict.signin?.email || "البريد الإلكتروني"}</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="example@email.com"
                    value={credentials.email}
                    onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">{dict.signin?.password || "كلمة المرور"}</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    type="password"
                    placeholder={dict.signin?.passwordPlaceholder || "أدخل كلمة المرور"}
                    value={credentials.password}
                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="flex space-x-2">
                <Button 
                  type="submit" 
                  className="flex-1 bg-red-600 hover:bg-red-700"
                  disabled={isLoading}
                >
                  {isLoading ? (dict.signin?.signingIn || "جاري تسجيل الدخول...") : (dict.signin?.signIn || "تسجيل الدخول")}
                </Button>
                <Button 
                  type="button" 
                  variant="outline"
                  onClick={fillDemoCredentials}
                  className="px-4"
                >
                  {dict.signin?.demo || "تجريبي"}
                </Button>
              </div>
            </form>

            <div className="mt-6 text-center space-y-4">
              <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded-lg">
                <p className="font-medium mb-2">{dict.signin?.demoCredentials || "البيانات التجريبية"}:</p>
                <div className="space-y-1">
                  <div>👤 {dict.signin?.client || "عميل"}: client@gatexpress.ma / client123</div>
                  <div>🚚 {dict.signin?.driver || "سائق"}: driver@gatexpress.ma / driver123</div>
                  <div>🔧 {dict.signin?.admin || "إدارة"}: admin@gatexpress.ma / admin123</div>
                </div>
              </div>
              
              <div className="border-t pt-4">
                <p className="text-sm text-gray-600">
                  {dict.signin?.noAccount || "ليس لديك حساب؟"}{" "}
                  <Link href={`/${locale}/register`} className="text-red-600 hover:text-red-700 font-medium underline">
                    {dict.signin?.createAccount || "إنشاء حساب جديد"}
                  </Link>
                </p>
                <p className="text-xs text-gray-400 mt-2">
                  <Link href="/admin/login" className="hover:underline">
                    {dict.signin?.adminTraditional || "الدخول من الصفحة الإدارية التقليدية"}
                  </Link>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Shield, Lock, User, AlertCircle, CheckCircle } from "lucide-react"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface AdminLoginProps {
  params: {
    locale: string
  }
}

export default function AdminLogin({ params }: AdminLoginProps) {
  const { locale } = params
  const [credentials, setCredentials] = useState({ 
    email: "admin@gatexpress.ma", 
    password: "admin123" 
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    
    try {
      // محاكاة API call للمدير
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      if (credentials.email === 'admin@gatexpress.ma' && credentials.password === 'admin123') {
        // Set auth cookies (demo only)
        document.cookie = `auth_token=admin_token_${Date.now()}; path=/; max-age=86400`
        document.cookie = `user_role=ADMIN; path=/; max-age=86400`
        
        // التوجه إلى لوحة التحكم الشاملة
        router.push(`/${locale}/admin/super-dashboard`)
      } else {
        setError("بيانات الدخول غير صحيحة. يرجى التحقق من البريد الإلكتروني وكلمة المرور.")
      }
    } catch (error) {
      console.error('Login error:', error)
      setError("حدث خطأ أثناء تسجيل الدخول. حاول مرة أخرى.")
    } finally {
      setIsLoading(false)
    }
  }

  const fillDemoCredentials = () => {
    setCredentials({ 
      email: "admin@gatexpress.ma", 
      password: "admin123" 
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center p-4" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <div className="w-full max-w-md">
        <Card className="shadow-2xl border-0">
          <CardHeader className="text-center space-y-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
            <div className="mx-auto bg-white/20 p-4 rounded-full w-fit">
              <Shield className="h-10 w-10" />
            </div>
            <CardTitle className="text-2xl font-bold">
              لوحة التحكم الإدارية
            </CardTitle>
            <CardDescription className="text-blue-100">
              الدخول إلى النظام الإداري الشامل لـ GateExpress
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6 p-6">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
              <CheckCircle className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <h3 className="font-semibold text-blue-900 mb-1">
                الوصول إلى لوحة التحكم الشاملة
              </h3>
              <p className="text-sm text-blue-700">
                إدارة كاملة لجميع المستخدمين، الطرود، السائقين والمخازن
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-right block">البريد الإلكتروني الإداري</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@gatexpress.ma"
                    value={credentials.email}
                    onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                    className="pl-10 text-left"
                    required
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="text-right block">كلمة المرور الإدارية</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="أدخل كلمة المرور الإدارية"
                    value={credentials.password}
                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="flex space-x-2 rtl:space-x-reverse">
                <Button 
                  type="submit" 
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  disabled={isLoading}
                >
                  {isLoading ? "جاري الدخول..." : "دخول إلى النظام الإداري"}
                </Button>
                <Button 
                  type="button" 
                  variant="outline"
                  onClick={fillDemoCredentials}
                  className="px-4"
                >
                  تجريبي
                </Button>
              </div>
            </form>

            <div className="space-y-4">
              <div className="text-xs text-gray-500 bg-gray-50 p-4 rounded-lg">
                <p className="font-medium mb-2 text-center">🔐 بيانات الدخول الإدارية:</p>
                <div className="text-center space-y-1">
                  <div className="font-mono bg-white p-2 rounded border">
                    <div>📧 admin@gatexpress.ma</div>
                    <div>🔑 admin123</div>
                  </div>
                </div>
              </div>
              
              <div className="border-t pt-4 text-center">
                <p className="text-sm text-gray-600 mb-2">
                  للمستخدمين العاديين والسائقين:
                </p>
                <Link 
                  href={`/${locale}/signin`} 
                  className="text-blue-600 hover:text-blue-700 font-medium underline"
                >
                  تسجيل الدخول العادي
                </Link>
              </div>

              <div className="text-center">
                <p className="text-xs text-gray-400">
                  النظام الإداري الشامل © 2024 GateExpress
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

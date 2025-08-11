"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  ArrowLeft,
  Save, 
  Upload,
  Globe,
  User,
  Mail,
  Phone,
  MapPin,
  Building,
  Shield,
  Bell,
  Eye,
  EyeOff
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

interface ClientSettingsProps {
  params: Promise<{
    locale: string
  }>
}

export default function ClientSettings({ params }: ClientSettingsProps) {
  const [dict, setDict] = useState(dictionaries.en)
  const [locale, setLocale] = useState('en')
  const [isRTL, setIsRTL] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  // Form states
  const [personalInfo, setPersonalInfo] = useState({
    firstName: "أحمد",
    lastName: "محمد",
    email: "ahmed.mohamed@email.com",
    phone: "+212 6 12 34 56 78",
    company: "شركة التجارة المتقدمة",
    address: "شارع محمد الخامس، الرباط",
    city: "الرباط",
    postalCode: "10000"
  })

  const [preferences, setPreferences] = useState({
    language: "ar",
    notifications: {
      email: true,
      sms: true,
      push: true
    },
    privacy: {
      showProfile: true,
      showActivity: false
    }
  })

  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  })

  useEffect(() => {
    params.then(({ locale: paramLocale }) => {
      setLocale(paramLocale)
      setIsRTL(paramLocale === 'ar')
      const selectedDict = dictionaries[paramLocale as keyof typeof dictionaries] || dictionaries.en
      setDict(selectedDict)
    })
  }, [params])

  const handleLanguageChange = (newLanguage: string) => {
    setPreferences(prev => ({ ...prev, language: newLanguage }))
    router.push(`/${newLanguage}/client/settings`)
  }

  const handleSavePersonalInfo = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsLoading(false)
    alert("تم حفظ المعلومات الشخصية بنجاح")
  }

  const handleSavePreferences = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsLoading(false)
    alert("تم حفظ التفضيلات بنجاح")
  }

  const handleChangePassword = async () => {
    if (security.newPassword !== security.confirmPassword) {
      alert("كلمة المرور الجديدة وتأكيدها غير متطابقان")
      return
    }
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsLoading(false)
    setSecurity({ currentPassword: "", newPassword: "", confirmPassword: "" })
    alert("تم تغيير كلمة المرور بنجاح")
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
                <h1 className="text-xl font-semibold text-gray-900">الإعدادات</h1>
                <p className="text-sm text-gray-500">إدارة حسابك وتفضيلاتك</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="personal" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="personal" className="flex items-center space-x-2">
              <User className="h-4 w-4" />
              <span>المعلومات الشخصية</span>
            </TabsTrigger>
            <TabsTrigger value="preferences" className="flex items-center space-x-2">
              <Globe className="h-4 w-4" />
              <span>التفضيلات</span>
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center space-x-2">
              <Shield className="h-4 w-4" />
              <span>الأمان</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center space-x-2">
              <Bell className="h-4 w-4" />
              <span>الإشعارات</span>
            </TabsTrigger>
          </TabsList>

          {/* Personal Information Tab */}
          <TabsContent value="personal">
            <Card>
              <CardHeader>
                <CardTitle>المعلومات الشخصية</CardTitle>
                <CardDescription>
                  تحديث معلوماتك الشخصية ومعلومات الشركة
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Profile Picture */}
                <div className="flex items-center space-x-6">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src="/placeholder-user.jpg" />
                    <AvatarFallback className="text-lg">أم</AvatarFallback>
                  </Avatar>
                  <div>
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4 mr-2" />
                      تغيير الصورة
                    </Button>
                    <p className="text-sm text-gray-500 mt-2">
                      JPG، PNG أو GIF. الحد الأقصى 2MB
                    </p>
                  </div>
                </div>

                {/* Personal Info Form */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">الاسم الأول</Label>
                    <Input
                      id="firstName"
                      value={personalInfo.firstName}
                      onChange={(e) => setPersonalInfo(prev => ({ ...prev, firstName: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">اسم العائلة</Label>
                    <Input
                      id="lastName"
                      value={personalInfo.lastName}
                      onChange={(e) => setPersonalInfo(prev => ({ ...prev, lastName: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">البريد الإلكتروني</Label>
                    <Input
                      id="email"
                      type="email"
                      value={personalInfo.email}
                      onChange={(e) => setPersonalInfo(prev => ({ ...prev, email: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">رقم الهاتف</Label>
                    <Input
                      id="phone"
                      value={personalInfo.phone}
                      onChange={(e) => setPersonalInfo(prev => ({ ...prev, phone: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="company">اسم الشركة</Label>
                    <Input
                      id="company"
                      value={personalInfo.company}
                      onChange={(e) => setPersonalInfo(prev => ({ ...prev, company: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="address">العنوان</Label>
                    <Textarea
                      id="address"
                      value={personalInfo.address}
                      onChange={(e) => setPersonalInfo(prev => ({ ...prev, address: e.target.value }))}
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">المدينة</Label>
                    <Input
                      id="city"
                      value={personalInfo.city}
                      onChange={(e) => setPersonalInfo(prev => ({ ...prev, city: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="postalCode">الرمز البريدي</Label>
                    <Input
                      id="postalCode"
                      value={personalInfo.postalCode}
                      onChange={(e) => setPersonalInfo(prev => ({ ...prev, postalCode: e.target.value }))}
                    />
                  </div>
                </div>

                <Button onClick={handleSavePersonalInfo} disabled={isLoading} className="w-full">
                  <Save className="h-4 w-4 mr-2" />
                  {isLoading ? "جاري الحفظ..." : "حفظ المعلومات"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Preferences Tab */}
          <TabsContent value="preferences">
            <Card>
              <CardHeader>
                <CardTitle>تفضيلات الحساب</CardTitle>
                <CardDescription>
                  إعداد اللغة والتفضيلات العامة للنظام
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>اللغة المفضلة</Label>
                    <Select value={preferences.language} onValueChange={handleLanguageChange}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ar">العربية</SelectItem>
                        <SelectItem value="fr">Français</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="es">Español</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-4">
                    <Label>إعدادات الخصوصية</Label>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">إظهار الملف الشخصي</p>
                          <p className="text-sm text-gray-500">السماح للآخرين بمشاهدة ملفك الشخصي</p>
                        </div>
                        <Button
                          variant={preferences.privacy.showProfile ? "default" : "outline"}
                          size="sm"
                          onClick={() => setPreferences(prev => ({
                            ...prev,
                            privacy: { ...prev.privacy, showProfile: !prev.privacy.showProfile }
                          }))}
                        >
                          {preferences.privacy.showProfile ? "مفعل" : "معطل"}
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">إظهار النشاط</p>
                          <p className="text-sm text-gray-500">السماح للآخرين بمشاهدة نشاطك</p>
                        </div>
                        <Button
                          variant={preferences.privacy.showActivity ? "default" : "outline"}
                          size="sm"
                          onClick={() => setPreferences(prev => ({
                            ...prev,
                            privacy: { ...prev.privacy, showActivity: !prev.privacy.showActivity }
                          }))}
                        >
                          {preferences.privacy.showActivity ? "مفعل" : "معطل"}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                <Button onClick={handleSavePreferences} disabled={isLoading} className="w-full">
                  <Save className="h-4 w-4 mr-2" />
                  {isLoading ? "جاري الحفظ..." : "حفظ التفضيلات"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security">
            <Card>
              <CardHeader>
                <CardTitle>الأمان وكلمة المرور</CardTitle>
                <CardDescription>
                  تغيير كلمة المرور وإعدادات الأمان
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword">كلمة المرور الحالية</Label>
                    <div className="relative">
                      <Input
                        id="currentPassword"
                        type={showPassword ? "text" : "password"}
                        value={security.currentPassword}
                        onChange={(e) => setSecurity(prev => ({ ...prev, currentPassword: e.target.value }))}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute left-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newPassword">كلمة المرور الجديدة</Label>
                    <Input
                      id="newPassword"
                      type="password"
                      value={security.newPassword}
                      onChange={(e) => setSecurity(prev => ({ ...prev, newPassword: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">تأكيد كلمة المرور الجديدة</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={security.confirmPassword}
                      onChange={(e) => setSecurity(prev => ({ ...prev, confirmPassword: e.target.value }))}
                    />
                  </div>
                </div>

                <Button onClick={handleChangePassword} disabled={isLoading} className="w-full">
                  <Shield className="h-4 w-4 mr-2" />
                  {isLoading ? "جاري التغيير..." : "تغيير كلمة المرور"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>إعدادات الإشعارات</CardTitle>
                <CardDescription>
                  تحديد كيفية تلقي الإشعارات والتحديثات
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">إشعارات البريد الإلكتروني</p>
                      <p className="text-sm text-gray-500">تلقي التحديثات عبر البريد الإلكتروني</p>
                    </div>
                    <Button
                      variant={preferences.notifications.email ? "default" : "outline"}
                      size="sm"
                      onClick={() => setPreferences(prev => ({
                        ...prev,
                        notifications: { ...prev.notifications, email: !prev.notifications.email }
                      }))}
                    >
                      {preferences.notifications.email ? "مفعل" : "معطل"}
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">إشعارات الرسائل النصية</p>
                      <p className="text-sm text-gray-500">تلقي التحديثات عبر الرسائل النصية</p>
                    </div>
                    <Button
                      variant={preferences.notifications.sms ? "default" : "outline"}
                      size="sm"
                      onClick={() => setPreferences(prev => ({
                        ...prev,
                        notifications: { ...prev.notifications, sms: !prev.notifications.sms }
                      }))}
                    >
                      {preferences.notifications.sms ? "مفعل" : "معطل"}
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">الإشعارات الفورية</p>
                      <p className="text-sm text-gray-500">تلقي الإشعارات الفورية في المتصفح</p>
                    </div>
                    <Button
                      variant={preferences.notifications.push ? "default" : "outline"}
                      size="sm"
                      onClick={() => setPreferences(prev => ({
                        ...prev,
                        notifications: { ...prev.notifications, push: !prev.notifications.push }
                      }))}
                    >
                      {preferences.notifications.push ? "مفعل" : "معطل"}
                    </Button>
                  </div>
                </div>

                <Button onClick={handleSavePreferences} disabled={isLoading} className="w-full">
                  <Save className="h-4 w-4 mr-2" />
                  {isLoading ? "جاري الحفظ..." : "حفظ إعدادات الإشعارات"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

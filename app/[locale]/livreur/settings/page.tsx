'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  User, 
  ArrowLeft,
  Edit,
  Camera,
  Phone,
  Mail,
  MapPin,
  Bell,
  Shield,
  Globe,
  Truck,
  Clock,
  DollarSign,
  Save,
  Settings,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  Smartphone,
  Key,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle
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

interface LivreurSettingsPageProps {
  params: Promise<{
    locale: string
  }>
}

export default function LivreurSettingsPage({ params }: LivreurSettingsPageProps) {
  const { toast } = useToast()
  const router = useRouter()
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
  
  const [activeTab, setActiveTab] = useState('profile')
  const [showPassword, setShowPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)

  // Settings state
  const [settings, setSettings] = useState({
    // Profile settings
    fullName: 'محمد أحمد المُسلم',
    email: 'mohamed.livreur@example.com',
    phone: '+212 600 123 456',
    address: 'الدار البيضاء، المغرب',
    bio: 'مُسلم محترف مع خبرة 3 سنوات في التوصيل السريع',
    
    // Language & Region
    language: locale,
    timezone: 'Africa/Casablanca',
    currency: 'MAD',
    
    // Notification settings
    notifications: {
      newDelivery: true,
      paymentReceived: true,
      customerMessages: true,
      systemUpdates: false,
      promotions: true,
      pushNotifications: true,
      emailNotifications: true,
      smsNotifications: false,
      soundEnabled: true
    },
    
    // Privacy settings
    privacy: {
      showOnlineStatus: true,
      shareLocation: true,
      showRating: true,
      allowDirectContact: true,
      profileVisibility: 'public'
    },
    
    // Work preferences
    workPreferences: {
      availability: 'available',
      preferredHours: 'morning',
      maxDistance: '20',
      preferredAreas: ['الدار البيضاء', 'الرباط'],
      vehicleType: 'دراجة نارية',
      acceptUrgentDeliveries: true,
      acceptWeekendWork: true
    },
    
    // Security
    security: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
      twoFactorEnabled: false,
      loginAlerts: true
    },
    
    // Theme & Display
    appearance: {
      theme: 'light',
      fontSize: 'medium',
      compactMode: false
    }
  })

  const handleSave = (section: string) => {
    toast({
      title: "تم حفظ الإعدادات",
      description: `تم حفظ إعدادات ${section} بنجاح`,
    })
  }

  const handleLanguageChange = (newLanguage: string) => {
    setSettings(prev => ({ ...prev, language: newLanguage }))
    router.push(`/${newLanguage}/livreur/settings`)
  }

  const handlePasswordChange = () => {
    if (settings.security.newPassword !== settings.security.confirmPassword) {
      toast({
        title: "خطأ",
        description: "كلمة المرور الجديدة غير متطابقة",
        variant: "destructive"
      })
      return
    }
    
    toast({
      title: "تم تغيير كلمة المرور",
      description: "تم تغيير كلمة المرور بنجاح",
    })
    
    setSettings(prev => ({
      ...prev,
      security: {
        ...prev.security,
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      }
    }))
  }

  const tabs = [
    { id: 'profile', label: 'الملف الشخصي', icon: User },
    { id: 'language', label: 'اللغة والمنطقة', icon: Globe },
    { id: 'notifications', label: 'الإشعارات', icon: Bell },
    { id: 'privacy', label: 'الخصوصية', icon: Shield },
    { id: 'work', label: 'تفضيلات العمل', icon: Truck },
    { id: 'security', label: 'الأمان', icon: Key },
    { id: 'appearance', label: 'المظهر', icon: Settings }
  ]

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
              <Settings className="h-6 w-6 text-red-600" />
              <h1 className="text-xl font-semibold text-gray-900">الإعدادات</h1>
            </div>
            
            <Button 
              onClick={() => handleSave('جميع')}
              className="bg-red-600 hover:bg-red-700"
            >
              <Save className="h-4 w-4 mr-2" />
              حفظ جميع التغييرات
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-4">
                <nav className="space-y-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-right transition-colors ${
                        activeTab === tab.id
                          ? 'bg-red-100 text-red-700 font-medium'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <tab.icon className="h-4 w-4" />
                      <span>{tab.label}</span>
                    </button>
                  ))}
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            
            {/* Profile Settings */}
            {activeTab === 'profile' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="h-5 w-5 mr-2" />
                    المعلومات الشخصية
                  </CardTitle>
                  <CardDescription>
                    قم بتحديث معلوماتك الشخصية وصورتك الشخصية
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  {/* Profile Picture */}
                  <div className="flex items-center space-x-6">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src="/placeholder-user.jpg" alt={settings.fullName} />
                      <AvatarFallback className="text-lg">
                        {settings.fullName.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <Button variant="outline" size="sm">
                        <Camera className="h-4 w-4 mr-2" />
                        تغيير الصورة
                      </Button>
                      <p className="text-sm text-gray-500 mt-2">
                        JPG, PNG أو GIF. حد أقصى 2 ميجابايت.
                      </p>
                    </div>
                  </div>

                  <Separator />

                  {/* Basic Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="fullName">الاسم الكامل</Label>
                      <Input
                        id="fullName"
                        value={settings.fullName}
                        onChange={(e) => setSettings(prev => ({ ...prev, fullName: e.target.value }))}
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email">البريد الإلكتروني</Label>
                      <Input
                        id="email"
                        type="email"
                        value={settings.email}
                        onChange={(e) => setSettings(prev => ({ ...prev, email: e.target.value }))}
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone">رقم الهاتف</Label>
                      <Input
                        id="phone"
                        value={settings.phone}
                        onChange={(e) => setSettings(prev => ({ ...prev, phone: e.target.value }))}
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="address">العنوان</Label>
                      <Input
                        id="address"
                        value={settings.address}
                        onChange={(e) => setSettings(prev => ({ ...prev, address: e.target.value }))}
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="bio">نبذة شخصية</Label>
                    <Textarea
                      id="bio"
                      value={settings.bio}
                      onChange={(e) => setSettings(prev => ({ ...prev, bio: e.target.value }))}
                      className="mt-1"
                      rows={3}
                      placeholder="اكتب نبذة مختصرة عن خبرتك في التوصيل..."
                    />
                  </div>

                  <Button onClick={() => handleSave('الملف الشخصي')}>
                    <Save className="h-4 w-4 mr-2" />
                    حفظ التغييرات
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Language & Region Settings */}
            {activeTab === 'language' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Globe className="h-5 w-5 mr-2" />
                    اللغة والمنطقة
                  </CardTitle>
                  <CardDescription>
                    قم بتخصيص إعدادات اللغة والمنطقة الزمنية والعملة
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="language">اللغة</Label>
                      <Select value={settings.language} onValueChange={handleLanguageChange}>
                        <SelectTrigger className="mt-1">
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

                    <div>
                      <Label htmlFor="timezone">المنطقة الزمنية</Label>
                      <Select value={settings.timezone} onValueChange={(value) => 
                        setSettings(prev => ({ ...prev, timezone: value }))
                      }>
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Africa/Casablanca">المغرب (GMT+1)</SelectItem>
                          <SelectItem value="Europe/Paris">باريس (GMT+2)</SelectItem>
                          <SelectItem value="Europe/London">لندن (GMT+1)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="currency">العملة</Label>
                      <Select value={settings.currency} onValueChange={(value) => 
                        setSettings(prev => ({ ...prev, currency: value }))
                      }>
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="MAD">الدرهم المغربي (MAD)</SelectItem>
                          <SelectItem value="EUR">اليورو (EUR)</SelectItem>
                          <SelectItem value="USD">الدولار الأمريكي (USD)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-blue-900">ملاحظة</h4>
                        <p className="text-sm text-blue-700 mt-1">
                          تغيير اللغة سيؤدي إلى إعادة تحميل الصفحة. تأكد من حفظ أي تغييرات أخرى قبل المتابعة.
                        </p>
                      </div>
                    </div>
                  </div>

                  <Button onClick={() => handleSave('اللغة والمنطقة')}>
                    <Save className="h-4 w-4 mr-2" />
                    حفظ التغييرات
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Notifications Settings */}
            {activeTab === 'notifications' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bell className="h-5 w-5 mr-2" />
                    إعدادات الإشعارات
                  </CardTitle>
                  <CardDescription>
                    تحكم في الإشعارات التي تريد تلقيها
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  {/* Notification Types */}
                  <div>
                    <h4 className="font-medium mb-4">أنواع الإشعارات</h4>
                    <div className="space-y-4">
                      {[
                        { key: 'newDelivery', label: 'طلبات توصيل جديدة', description: 'إشعار عند توفر طلبات جديدة' },
                        { key: 'paymentReceived', label: 'استلام المدفوعات', description: 'إشعار عند استلام الأموال' },
                        { key: 'customerMessages', label: 'رسائل العملاء', description: 'إشعار عند وصول رسائل من العملاء' },
                        { key: 'systemUpdates', label: 'تحديثات النظام', description: 'إشعارات حول تحديثات التطبيق' },
                        { key: 'promotions', label: 'العروض والمكافآت', description: 'إشعارات حول العروض الخاصة' }
                      ].map((notification) => (
                        <div key={notification.key} className="flex items-center justify-between p-4 border rounded-lg">
                          <div>
                            <h5 className="font-medium">{notification.label}</h5>
                            <p className="text-sm text-gray-500">{notification.description}</p>
                          </div>
                          <Switch
                            checked={settings.notifications[notification.key as keyof typeof settings.notifications]}
                            onCheckedChange={(checked) => 
                              setSettings(prev => ({
                                ...prev,
                                notifications: { ...prev.notifications, [notification.key]: checked }
                              }))
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Delivery Methods */}
                  <div>
                    <h4 className="font-medium mb-4">طرق التوصيل</h4>
                    <div className="space-y-4">
                      {[
                        { key: 'pushNotifications', label: 'إشعارات فورية', icon: Smartphone },
                        { key: 'emailNotifications', label: 'إشعارات الإيميل', icon: Mail },
                        { key: 'smsNotifications', label: 'إشعارات الرسائل النصية', icon: Phone }
                      ].map((method) => (
                        <div key={method.key} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center space-x-3">
                            <method.icon className="h-5 w-5 text-gray-500" />
                            <span className="font-medium">{method.label}</span>
                          </div>
                          <Switch
                            checked={settings.notifications[method.key as keyof typeof settings.notifications]}
                            onCheckedChange={(checked) => 
                              setSettings(prev => ({
                                ...prev,
                                notifications: { ...prev.notifications, [method.key]: checked }
                              }))
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Sound Settings */}
                  <div>
                    <h4 className="font-medium mb-4">إعدادات الصوت</h4>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        {settings.notifications.soundEnabled ? (
                          <Volume2 className="h-5 w-5 text-gray-500" />
                        ) : (
                          <VolumeX className="h-5 w-5 text-gray-500" />
                        )}
                        <span className="font-medium">أصوات الإشعارات</span>
                      </div>
                      <Switch
                        checked={settings.notifications.soundEnabled}
                        onCheckedChange={(checked) => 
                          setSettings(prev => ({
                            ...prev,
                            notifications: { ...prev.notifications, soundEnabled: checked }
                          }))
                        }
                      />
                    </div>
                  </div>

                  <Button onClick={() => handleSave('الإشعارات')}>
                    <Save className="h-4 w-4 mr-2" />
                    حفظ التغييرات
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Privacy Settings */}
            {activeTab === 'privacy' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="h-5 w-5 mr-2" />
                    إعدادات الخصوصية
                  </CardTitle>
                  <CardDescription>
                    تحكم في خصوصية معلوماتك وبياناتك
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  <div className="space-y-4">
                    {[
                      { 
                        key: 'showOnlineStatus', 
                        label: 'إظهار الحالة الفورية', 
                        description: 'السماح للعملاء برؤية حالتك (متاح/غير متاح)' 
                      },
                      { 
                        key: 'shareLocation', 
                        label: 'مشاركة الموقع', 
                        description: 'السماح بمشاركة موقعك أثناء التوصيل' 
                      },
                      { 
                        key: 'showRating', 
                        label: 'إظهار التقييم', 
                        description: 'إظهار تقييمك في ملفك الشخصي' 
                      },
                      { 
                        key: 'allowDirectContact', 
                        label: 'السماح بالاتصال المباشر', 
                        description: 'السماح للعملاء بالاتصال بك مباشرة' 
                      }
                    ].map((setting) => (
                      <div key={setting.key} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h5 className="font-medium">{setting.label}</h5>
                          <p className="text-sm text-gray-500">{setting.description}</p>
                        </div>
                        <Switch
                          checked={settings.privacy[setting.key as keyof typeof settings.privacy]}
                          onCheckedChange={(checked) => 
                            setSettings(prev => ({
                              ...prev,
                              privacy: { ...prev.privacy, [setting.key]: checked }
                            }))
                          }
                        />
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div>
                    <Label htmlFor="profileVisibility">مستوى رؤية الملف الشخصي</Label>
                    <Select 
                      value={settings.privacy.profileVisibility} 
                      onValueChange={(value) => 
                        setSettings(prev => ({
                          ...prev,
                          privacy: { ...prev.privacy, profileVisibility: value }
                        }))
                      }
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">عام - يمكن لجميع العملاء رؤية ملفك</SelectItem>
                        <SelectItem value="limited">محدود - معلومات أساسية فقط</SelectItem>
                        <SelectItem value="private">خاص - معلومات محدودة جداً</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button onClick={() => handleSave('الخصوصية')}>
                    <Save className="h-4 w-4 mr-2" />
                    حفظ التغييرات
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Work Preferences */}
            {activeTab === 'work' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Truck className="h-5 w-5 mr-2" />
                    تفضيلات العمل
                  </CardTitle>
                  <CardDescription>
                    قم بتخصيص إعدادات العمل والتوصيل
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="availability">الحالة الحالية</Label>
                      <Select 
                        value={settings.workPreferences.availability} 
                        onValueChange={(value) => 
                          setSettings(prev => ({
                            ...prev,
                            workPreferences: { ...prev.workPreferences, availability: value }
                          }))
                        }
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="available">متاح للعمل</SelectItem>
                          <SelectItem value="busy">مشغول</SelectItem>
                          <SelectItem value="offline">غير متاح</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="preferredHours">الساعات المفضلة</Label>
                      <Select 
                        value={settings.workPreferences.preferredHours} 
                        onValueChange={(value) => 
                          setSettings(prev => ({
                            ...prev,
                            workPreferences: { ...prev.workPreferences, preferredHours: value }
                          }))
                        }
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="morning">الصباح (8:00 - 14:00)</SelectItem>
                          <SelectItem value="afternoon">بعد الظهر (14:00 - 20:00)</SelectItem>
                          <SelectItem value="evening">المساء (20:00 - 02:00)</SelectItem>
                          <SelectItem value="flexible">مرن - جميع الأوقات</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="maxDistance">أقصى مسافة للتوصيل (كم)</Label>
                      <Input
                        id="maxDistance"
                        type="number"
                        value={settings.workPreferences.maxDistance}
                        onChange={(e) => setSettings(prev => ({
                          ...prev,
                          workPreferences: { ...prev.workPreferences, maxDistance: e.target.value }
                        }))}
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="vehicleType">نوع المركبة</Label>
                      <Select 
                        value={settings.workPreferences.vehicleType} 
                        onValueChange={(value) => 
                          setSettings(prev => ({
                            ...prev,
                            workPreferences: { ...prev.workPreferences, vehicleType: value }
                          }))
                        }
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="دراجة نارية">دراجة نارية</SelectItem>
                          <SelectItem value="سيارة">سيارة</SelectItem>
                          <SelectItem value="دراجة هوائية">دراجة هوائية</SelectItem>
                          <SelectItem value="مشي">مشي</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label>المناطق المفضلة</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {settings.workPreferences.preferredAreas.map((area, index) => (
                        <Badge key={index} variant="secondary">
                          {area}
                        </Badge>
                      ))}
                    </div>
                    <Button variant="outline" size="sm" className="mt-2">
                      <Edit className="h-4 w-4 mr-2" />
                      تحرير المناطق
                    </Button>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h5 className="font-medium">قبول الطلبات العاجلة</h5>
                        <p className="text-sm text-gray-500">تلقي طلبات عالية الأولوية</p>
                      </div>
                      <Switch
                        checked={settings.workPreferences.acceptUrgentDeliveries}
                        onCheckedChange={(checked) => 
                          setSettings(prev => ({
                            ...prev,
                            workPreferences: { ...prev.workPreferences, acceptUrgentDeliveries: checked }
                          }))
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h5 className="font-medium">العمل في عطلة نهاية الأسبوع</h5>
                        <p className="text-sm text-gray-500">قبول طلبات السبت والأحد</p>
                      </div>
                      <Switch
                        checked={settings.workPreferences.acceptWeekendWork}
                        onCheckedChange={(checked) => 
                          setSettings(prev => ({
                            ...prev,
                            workPreferences: { ...prev.workPreferences, acceptWeekendWork: checked }
                          }))
                        }
                      />
                    </div>
                  </div>

                  <Button onClick={() => handleSave('تفضيلات العمل')}>
                    <Save className="h-4 w-4 mr-2" />
                    حفظ التغييرات
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Security Settings */}
            {activeTab === 'security' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Key className="h-5 w-5 mr-2" />
                    الأمان والحماية
                  </CardTitle>
                  <CardDescription>
                    قم بتأمين حسابك وتغيير كلمة المرور
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  {/* Password Change */}
                  <div>
                    <h4 className="font-medium mb-4">تغيير كلمة المرور</h4>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="currentPassword">كلمة المرور الحالية</Label>
                        <div className="relative mt-1">
                          <Input
                            id="currentPassword"
                            type={showPassword ? "text" : "password"}
                            value={settings.security.currentPassword}
                            onChange={(e) => setSettings(prev => ({
                              ...prev,
                              security: { ...prev.security, currentPassword: e.target.value }
                            }))}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute left-2 top-0 h-full"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </Button>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="newPassword">كلمة المرور الجديدة</Label>
                        <div className="relative mt-1">
                          <Input
                            id="newPassword"
                            type={showNewPassword ? "text" : "password"}
                            value={settings.security.newPassword}
                            onChange={(e) => setSettings(prev => ({
                              ...prev,
                              security: { ...prev.security, newPassword: e.target.value }
                            }))}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute left-2 top-0 h-full"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                          >
                            {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </Button>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="confirmPassword">تأكيد كلمة المرور الجديدة</Label>
                        <Input
                          id="confirmPassword"
                          type="password"
                          value={settings.security.confirmPassword}
                          onChange={(e) => setSettings(prev => ({
                            ...prev,
                            security: { ...prev.security, confirmPassword: e.target.value }
                          }))}
                          className="mt-1"
                        />
                      </div>

                      <Button onClick={handlePasswordChange}>
                        <Key className="h-4 w-4 mr-2" />
                        تغيير كلمة المرور
                      </Button>
                    </div>
                  </div>

                  <Separator />

                  {/* Two-Factor Authentication */}
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h5 className="font-medium">المصادقة الثنائية</h5>
                      <p className="text-sm text-gray-500">طبقة حماية إضافية لحسابك</p>
                    </div>
                    <Switch
                      checked={settings.security.twoFactorEnabled}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({
                          ...prev,
                          security: { ...prev.security, twoFactorEnabled: checked }
                        }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h5 className="font-medium">تنبيهات تسجيل الدخول</h5>
                      <p className="text-sm text-gray-500">إشعار عند تسجيل الدخول من جهاز جديد</p>
                    </div>
                    <Switch
                      checked={settings.security.loginAlerts}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({
                          ...prev,
                          security: { ...prev.security, loginAlerts: checked }
                        }))
                      }
                    />
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-green-900">حسابك آمن</h4>
                        <p className="text-sm text-green-700 mt-1">
                          حسابك محمي بكلمة مرور قوية وإعدادات أمان محدثة.
                        </p>
                      </div>
                    </div>
                  </div>

                  <Button onClick={() => handleSave('الأمان')}>
                    <Save className="h-4 w-4 mr-2" />
                    حفظ التغييرات
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Appearance Settings */}
            {activeTab === 'appearance' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Settings className="h-5 w-5 mr-2" />
                    إعدادات المظهر
                  </CardTitle>
                  <CardDescription>
                    تخصيص مظهر التطبيق حسب تفضيلاتك
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  <div>
                    <Label htmlFor="theme">المظهر</Label>
                    <div className="grid grid-cols-3 gap-4 mt-2">
                      {[
                        { value: 'light', label: 'فاتح', icon: Sun },
                        { value: 'dark', label: 'داكن', icon: Moon },
                        { value: 'system', label: 'تلقائي', icon: Settings }
                      ].map((theme) => (
                        <div
                          key={theme.value}
                          onClick={() => setSettings(prev => ({
                            ...prev,
                            appearance: { ...prev.appearance, theme: theme.value }
                          }))}
                          className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                            settings.appearance.theme === theme.value
                              ? 'border-red-500 bg-red-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <theme.icon className="h-6 w-6 mx-auto mb-2" />
                          <p className="text-center font-medium">{theme.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="fontSize">حجم الخط</Label>
                    <Select 
                      value={settings.appearance.fontSize} 
                      onValueChange={(value) => 
                        setSettings(prev => ({
                          ...prev,
                          appearance: { ...prev.appearance, fontSize: value }
                        }))
                      }
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="small">صغير</SelectItem>
                        <SelectItem value="medium">متوسط</SelectItem>
                        <SelectItem value="large">كبير</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h5 className="font-medium">الوضع المضغوط</h5>
                      <p className="text-sm text-gray-500">عرض المزيد من المحتوى في مساحة أصغر</p>
                    </div>
                    <Switch
                      checked={settings.appearance.compactMode}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({
                          ...prev,
                          appearance: { ...prev.appearance, compactMode: checked }
                        }))
                      }
                    />
                  </div>

                  <Button onClick={() => handleSave('المظهر')}>
                    <Save className="h-4 w-4 mr-2" />
                    حفظ التغييرات
                  </Button>
                </CardContent>
              </Card>
            )}

          </div>
        </div>
      </main>

      <Toaster />
    </div>
  )
}

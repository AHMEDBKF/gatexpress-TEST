"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { User, Mail, Phone, Lock, MapPin, ArrowLeft, Building, Truck, CreditCard, Calendar } from "lucide-react"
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

interface RegisterLivreurProps {
  params: { locale: string }
}

function RegisterLivreurComponent({ locale }: { locale: string }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    password: "",
    confirmPassword: "",
    // Driver specific fields
    licenseNumber: "",
    licenseExpiry: "",
    vehicleType: "",
    vehiclePlate: "",
    vehicleModel: "",
    vehicleYear: "",
    bankAccount: "",
    emergencyContact: "",
    emergencyPhone: ""
  })
  const [isLoading, setIsLoading] = useState(false)
  const [dict, setDict] = useState<any>(dictionaries.en) // Add type annotation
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

    // Validate license expiry date
    const today = new Date()
    const expiryDate = new Date(formData.licenseExpiry)
    if (expiryDate <= today) {
      alert("تاريخ انتهاء رخصة القيادة يجب أن يكون في المستقبل!")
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
          userType: 'DRIVER'  // تم تصحيح نوع المستخدم
        })
      })

      const data = await response.json()

      if (data.success) {
        alert("تم إنشاء حساب السائق بنجاح! سيتم مراجعة طلبك قريباً. تحقق من بريدك للتفعيل.")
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

  const handleSelectChange = (value: string, name: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 to-yellow-500 flex items-center justify-center p-4" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="w-full max-w-2xl">
        <Card className="shadow-2xl">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto bg-green-100 p-3 rounded-full w-fit">
              <Truck className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">
              🚚 {dict?.auth?.driverRegister?.title || "تسجيل سائق"}
            </CardTitle>
            <CardDescription>{dict?.auth?.driverRegister?.subtitle || "املأ بياناتك لإنشاء حساب سائق"}</CardDescription>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                  {dict?.auth?.driverRegister?.personalInfo || "المعلومات الشخصية"}
                </h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">{dict?.auth?.driverRegister?.fullName || "الاسم الكامل"} *</Label>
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
                    <Label htmlFor="email">{dict?.auth?.driverRegister?.email || "البريد الإلكتروني"} *</Label>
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
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">{dict?.auth?.driverRegister?.phone || "الهاتف"} *</Label>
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
                    <Label htmlFor="city">{dict?.auth?.driverRegister?.city || "المدينة"} *</Label>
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
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">{dict?.auth?.driverRegister?.address || "العنوان"} *</Label>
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
              </div>

              {/* License Information Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                  {dict?.auth?.driverRegister?.licenseInfo || "معلومات رخصة القيادة"}
                </h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="licenseNumber">{dict?.auth?.driverRegister?.licenseNumber || "رقم الرخصة"} *</Label>
                    <div className="relative">
                      <CreditCard className={`absolute top-3 h-4 w-4 text-gray-400 ${isRTL ? 'right-3' : 'left-3'}`} />
                      <Input
                        id="licenseNumber"
                        name="licenseNumber"
                        type="text"
                        placeholder="مثال: A123456789"
                        value={formData.licenseNumber}
                        onChange={handleChange}
                        className={`${isRTL ? 'pr-10' : 'pl-10'}`}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="licenseExpiry">{dict?.auth?.driverRegister?.licenseExpiry || "تاريخ انتهاء الرخصة"} *</Label>
                    <div className="relative">
                      <Calendar className={`absolute top-3 h-4 w-4 text-gray-400 ${isRTL ? 'right-3' : 'left-3'}`} />
                      <Input
                        id="licenseExpiry"
                        name="licenseExpiry"
                        type="date"
                        value={formData.licenseExpiry}
                        onChange={handleChange}
                        className={`${isRTL ? 'pr-10' : 'pl-10'}`}
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Vehicle Information Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                  {dict?.auth?.driverRegister?.vehicleInfo || "معلومات المركبة"}
                </h3>
                
                <div className="space-y-2">
                  <Label htmlFor="vehicleType">{dict?.auth?.driverRegister?.vehicleType || "نوع المركبة"} *</Label>
                  <Select onValueChange={(value) => handleSelectChange(value, "vehicleType")}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر نوع المركبة" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="motorcycle">{dict?.auth?.driverRegister?.vehicleTypes?.motorcycle || "دراجة نارية"}</SelectItem>
                      <SelectItem value="car">{dict?.auth?.driverRegister?.vehicleTypes?.car || "سيارة"}</SelectItem>
                      <SelectItem value="van">{dict?.auth?.driverRegister?.vehicleTypes?.van || "شاحنة صغيرة"}</SelectItem>
                      <SelectItem value="truck">{dict?.auth?.driverRegister?.vehicleTypes?.truck || "شاحنة كبيرة"}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="vehiclePlate">{dict?.auth?.driverRegister?.vehiclePlate || "لوحة المركبة"} *</Label>
                    <Input
                      id="vehiclePlate"
                      name="vehiclePlate"
                      type="text"
                      placeholder="مثال: 12345 أ 6"
                      value={formData.vehiclePlate}
                      onChange={handleChange}
                      className={`${isRTL ? 'text-right' : ''}`}
                      dir={isRTL ? 'rtl' : 'ltr'}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="vehicleModel">{dict?.auth?.driverRegister?.vehicleModel || "موديل المركبة"} *</Label>
                    <Input
                      id="vehicleModel"
                      name="vehicleModel"
                      type="text"
                      placeholder="مثال: تويوتا كورولا"
                      value={formData.vehicleModel}
                      onChange={handleChange}
                      className={`${isRTL ? 'text-right' : ''}`}
                      dir={isRTL ? 'rtl' : 'ltr'}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="vehicleYear">{dict?.auth?.driverRegister?.vehicleYear || "سنة الصنع"} *</Label>
                  <Input
                    id="vehicleYear"
                    name="vehicleYear"
                    type="number"
                    placeholder="مثال: 2020"
                    value={formData.vehicleYear}
                    onChange={handleChange}
                    min="2000"
                    max={new Date().getFullYear()}
                    required
                  />
                </div>
              </div>

              {/* Emergency Contact Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                  {dict?.auth?.driverRegister?.emergencyContact || "جهة الاتصال في حالات الطوارئ"}
                </h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="emergencyContact">{dict?.auth?.driverRegister?.emergencyContactName || "اسم جهة الاتصال"} *</Label>
                    <Input
                      id="emergencyContact"
                      name="emergencyContact"
                      type="text"
                      placeholder="اسم قريب أو صديق"
                      value={formData.emergencyContact}
                      onChange={handleChange}
                      className={`${isRTL ? 'text-right' : ''}`}
                      dir={isRTL ? 'rtl' : 'ltr'}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="emergencyPhone">{dict?.auth?.driverRegister?.emergencyPhone || "هاتف الطوارئ"} *</Label>
                    <Input
                      id="emergencyPhone"
                      name="emergencyPhone"
                      type="tel"
                      placeholder="+212 6XX XXX XXX"
                      value={formData.emergencyPhone}
                      onChange={handleChange}
                      dir="ltr"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Bank Information Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                  {dict?.auth?.driverRegister?.bankInfo || "المعلومات المصرفية"}
                </h3>
                
                <div className="space-y-2">
                  <Label htmlFor="bankAccount">{dict?.auth?.driverRegister?.bankAccount || "الحساب البنكي"}</Label>
                  <Input
                    id="bankAccount"
                    name="bankAccount"
                    type="text"
                    placeholder="MA64 0000 0000 0000 0000 0000 00 (اختياري)"
                    value={formData.bankAccount}
                    onChange={handleChange}
                  />
                  <p className="text-xs text-gray-500">{dict?.auth?.driverRegister?.bankAccountNote || "سيتم استخدامه لدفع أجور التوصيل"}</p>
                </div>
              </div>

              {/* Password Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                  {dict?.auth?.driverRegister?.passwordInfo || "كلمة المرور"}
                </h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="password">{dict?.auth?.driverRegister?.password || "كلمة المرور"} *</Label>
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
                    <Label htmlFor="confirmPassword">{dict?.auth?.driverRegister?.confirmPassword || "تأكيد كلمة المرور"} *</Label>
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
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-green-600 hover:bg-green-700 text-lg py-3"
                disabled={isLoading}
              >
                {isLoading ? (dict?.auth?.driverRegister?.submitting || "جاري التسجيل...") : (dict?.auth?.driverRegister?.submitButton || "تسجيل")}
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
              
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
                <p className="text-sm text-yellow-800">
                  <strong>ملاحظة:</strong> {dict?.auth?.driverRegister?.reviewNote || "سيتم مراجعة طلبك من قبل فريقنا خلال 24-48 ساعة"}
                </p>
              </div>
              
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

export default function RegisterLivreur({ params }: RegisterLivreurProps) {
  const { locale } = params
  return <RegisterLivreurComponent locale={locale} />
}

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { 
  ArrowLeft,
  Package,
  MapPin,
  User,
  Phone,
  Mail,
  Calculator,
  Clock,
  Truck,
  Shield,
  Plus,
  Minus,
  Calendar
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

interface NewOrderProps {
  params: Promise<{
    locale: string
  }>
}

export default function NewOrder({ params }: NewOrderProps) {
  const [dict, setDict] = useState(dictionaries.en)
  const [locale, setLocale] = useState('en')
  const [isRTL, setIsRTL] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const router = useRouter()

  // Form states
  const [orderData, setOrderData] = useState({
    // Sender Information
    senderName: "أحمد محمد",
    senderPhone: "+212 6 12 34 56 78",
    senderEmail: "ahmed.mohamed@email.com",
    senderAddress: "شارع محمد الخامس، الرباط",
    senderCity: "الرباط",
    
    // Recipient Information
    recipientName: "",
    recipientPhone: "",
    recipientEmail: "",
    recipientAddress: "",
    recipientCity: "",
    
    // Package Information
    packageType: "",
    weight: "",
    dimensions: {
      length: "",
      width: "",
      height: ""
    },
    value: "",
    description: "",
    fragile: false,
    
    // Service Options
    serviceType: "",
    deliveryDate: "",
    timeSlot: "",
    insurance: false,
    signature: false,
    
    // Additional Services
    packaging: false,
    tracking: true,
    notes: ""
  })

  const [pricing, setPricing] = useState({
    basePrice: 0,
    insurance: 0,
    packaging: 0,
    express: 0,
    total: 0
  })

  useEffect(() => {
    params.then(({ locale: paramLocale }) => {
      setLocale(paramLocale)
      setIsRTL(paramLocale === 'ar')
      const selectedDict = dictionaries[paramLocale as keyof typeof dictionaries] || dictionaries.en
      setDict(selectedDict)
    })
  }, [params])

  // Calculate pricing based on selections
  useEffect(() => {
    let base = 50 // Base price
    let insurance = orderData.insurance ? parseFloat(orderData.value) * 0.02 : 0
    let packaging = orderData.packaging ? 20 : 0
    let express = orderData.serviceType === "express" ? 30 : 0
    
    let total = base + insurance + packaging + express
    
    setPricing({
      basePrice: base,
      insurance: insurance,
      packaging: packaging,
      express: express,
      total: total
    })
  }, [orderData])

  const handleInputChange = (field: string, value: any) => {
    setOrderData(prev => ({ ...prev, [field]: value }))
  }

  const handleDimensionChange = (dimension: string, value: string) => {
    setOrderData(prev => ({
      ...prev,
      dimensions: { ...prev.dimensions, [dimension]: value }
    }))
  }

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmitOrder = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsLoading(false)
    alert("تم إرسال طلب الشحن بنجاح! سيتم التواصل معك قريباً")
    router.push(`/${locale}/client/dashboard`)
  }

  const moroccanCities = [
    "الرباط", "الدار البيضاء", "فاس", "مراكش", "أغادير", "طنجة", 
    "مكناس", "وجدة", "القنيطرة", "تطوان", "سلا", "المحمدية"
  ]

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
                <h1 className="text-xl font-semibold text-gray-900">طلب شحنة جديدة</h1>
                <p className="text-sm text-gray-500">إنشاء طلب شحن سريع وآمن</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[
              { step: 1, title: "معلومات المرسل" },
              { step: 2, title: "معلومات المستلم" },
              { step: 3, title: "تفاصيل الطرد" },
              { step: 4, title: "الخدمات والدفع" }
            ].map((item, index) => (
              <div key={item.step} className="flex items-center">
                <div className={`rounded-full h-10 w-10 flex items-center justify-center text-sm font-medium ${
                  currentStep >= item.step 
                    ? 'bg-red-600 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {item.step}
                </div>
                <div className="ml-4">
                  <p className={`text-sm font-medium ${
                    currentStep >= item.step ? 'text-red-600' : 'text-gray-500'
                  }`}>
                    {item.title}
                  </p>
                </div>
                {index < 3 && (
                  <div className={`flex-1 h-1 mx-4 ${
                    currentStep > item.step ? 'bg-red-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">
                {/* Step 1: Sender Information */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4 flex items-center">
                        <User className="h-5 w-5 mr-2" />
                        معلومات المرسل
                      </h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="senderName">الاسم الكامل</Label>
                        <Input
                          id="senderName"
                          value={orderData.senderName}
                          onChange={(e) => handleInputChange('senderName', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="senderPhone">رقم الهاتف</Label>
                        <Input
                          id="senderPhone"
                          value={orderData.senderPhone}
                          onChange={(e) => handleInputChange('senderPhone', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="senderEmail">البريد الإلكتروني</Label>
                        <Input
                          id="senderEmail"
                          type="email"
                          value={orderData.senderEmail}
                          onChange={(e) => handleInputChange('senderEmail', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="senderAddress">العنوان التفصيلي</Label>
                        <Textarea
                          id="senderAddress"
                          value={orderData.senderAddress}
                          onChange={(e) => handleInputChange('senderAddress', e.target.value)}
                          rows={3}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="senderCity">المدينة</Label>
                        <Select value={orderData.senderCity} onValueChange={(value) => handleInputChange('senderCity', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="اختر المدينة" />
                          </SelectTrigger>
                          <SelectContent>
                            {moroccanCities.map(city => (
                              <SelectItem key={city} value={city}>{city}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Recipient Information */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4 flex items-center">
                        <MapPin className="h-5 w-5 mr-2" />
                        معلومات المستلم
                      </h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="recipientName">الاسم الكامل</Label>
                        <Input
                          id="recipientName"
                          value={orderData.recipientName}
                          onChange={(e) => handleInputChange('recipientName', e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="recipientPhone">رقم الهاتف</Label>
                        <Input
                          id="recipientPhone"
                          value={orderData.recipientPhone}
                          onChange={(e) => handleInputChange('recipientPhone', e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="recipientEmail">البريد الإلكتروني (اختياري)</Label>
                        <Input
                          id="recipientEmail"
                          type="email"
                          value={orderData.recipientEmail}
                          onChange={(e) => handleInputChange('recipientEmail', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="recipientAddress">العنوان التفصيلي</Label>
                        <Textarea
                          id="recipientAddress"
                          value={orderData.recipientAddress}
                          onChange={(e) => handleInputChange('recipientAddress', e.target.value)}
                          rows={3}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="recipientCity">المدينة</Label>
                        <Select value={orderData.recipientCity} onValueChange={(value) => handleInputChange('recipientCity', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="اختر المدينة" />
                          </SelectTrigger>
                          <SelectContent>
                            {moroccanCities.map(city => (
                              <SelectItem key={city} value={city}>{city}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Package Details */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4 flex items-center">
                        <Package className="h-5 w-5 mr-2" />
                        تفاصيل الطرد
                      </h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="packageType">نوع الطرد</Label>
                        <Select value={orderData.packageType} onValueChange={(value) => handleInputChange('packageType', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="اختر نوع الطرد" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="document">وثائق</SelectItem>
                            <SelectItem value="clothing">ملابس</SelectItem>
                            <SelectItem value="electronics">إلكترونيات</SelectItem>
                            <SelectItem value="food">مواد غذائية</SelectItem>
                            <SelectItem value="fragile">أشياء قابلة للكسر</SelectItem>
                            <SelectItem value="other">أخرى</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="weight">الوزن (كيلوغرام)</Label>
                        <Input
                          id="weight"
                          type="number"
                          step="0.1"
                          value={orderData.weight}
                          onChange={(e) => handleInputChange('weight', e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="length">الطول (سم)</Label>
                        <Input
                          id="length"
                          type="number"
                          value={orderData.dimensions.length}
                          onChange={(e) => handleDimensionChange('length', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="width">العرض (سم)</Label>
                        <Input
                          id="width"
                          type="number"
                          value={orderData.dimensions.width}
                          onChange={(e) => handleDimensionChange('width', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="height">الارتفاع (سم)</Label>
                        <Input
                          id="height"
                          type="number"
                          value={orderData.dimensions.height}
                          onChange={(e) => handleDimensionChange('height', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="value">القيمة المالية (درهم)</Label>
                        <Input
                          id="value"
                          type="number"
                          value={orderData.value}
                          onChange={(e) => handleInputChange('value', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="description">وصف المحتويات</Label>
                        <Textarea
                          id="description"
                          value={orderData.description}
                          onChange={(e) => handleInputChange('description', e.target.value)}
                          rows={3}
                          placeholder="وصف تفصيلي لمحتويات الطرد..."
                        />
                      </div>
                      <div className="flex items-center space-x-2 md:col-span-2">
                        <Checkbox
                          id="fragile"
                          checked={orderData.fragile}
                          onCheckedChange={(checked) => handleInputChange('fragile', checked)}
                        />
                        <Label htmlFor="fragile" className="text-sm">
                          طرد قابل للكسر - يتطلب عناية خاصة
                        </Label>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Services and Payment */}
                {currentStep === 4 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4 flex items-center">
                        <Truck className="h-5 w-5 mr-2" />
                        الخدمات والدفع
                      </h3>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="serviceType">نوع الخدمة</Label>
                          <Select value={orderData.serviceType} onValueChange={(value) => handleInputChange('serviceType', value)}>
                            <SelectTrigger>
                              <SelectValue placeholder="اختر نوع الخدمة" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="standard">عادي (2-3 أيام)</SelectItem>
                              <SelectItem value="express">سريع (24 ساعة)</SelectItem>
                              <SelectItem value="same-day">نفس اليوم</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="deliveryDate">تاريخ التسليم المفضل</Label>
                          <Input
                            id="deliveryDate"
                            type="date"
                            value={orderData.deliveryDate}
                            onChange={(e) => handleInputChange('deliveryDate', e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <Label>خدمات إضافية</Label>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center space-x-3">
                              <Checkbox
                                id="insurance"
                                checked={orderData.insurance}
                                onCheckedChange={(checked) => handleInputChange('insurance', checked)}
                              />
                              <div>
                                <Label htmlFor="insurance" className="font-medium">التأمين</Label>
                                <p className="text-sm text-gray-500">حماية الطرد ضد الفقدان أو التلف</p>
                              </div>
                            </div>
                            <span className="text-sm text-gray-600">2% من القيمة</span>
                          </div>
                          
                          <div className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center space-x-3">
                              <Checkbox
                                id="packaging"
                                checked={orderData.packaging}
                                onCheckedChange={(checked) => handleInputChange('packaging', checked)}
                              />
                              <div>
                                <Label htmlFor="packaging" className="font-medium">التغليف الإضافي</Label>
                                <p className="text-sm text-gray-500">تغليف محترف للحماية الإضافية</p>
                              </div>
                            </div>
                            <span className="text-sm text-gray-600">20 درهم</span>
                          </div>
                          
                          <div className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center space-x-3">
                              <Checkbox
                                id="signature"
                                checked={orderData.signature}
                                onCheckedChange={(checked) => handleInputChange('signature', checked)}
                              />
                              <div>
                                <Label htmlFor="signature" className="font-medium">التوقيع عند التسليم</Label>
                                <p className="text-sm text-gray-500">يتطلب توقيع المستلم</p>
                              </div>
                            </div>
                            <span className="text-sm text-gray-600">مجاني</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="notes">ملاحظات إضافية</Label>
                        <Textarea
                          id="notes"
                          value={orderData.notes}
                          onChange={(e) => handleInputChange('notes', e.target.value)}
                          rows={3}
                          placeholder="أي ملاحظات أو تعليمات خاصة..."
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8 pt-6 border-t">
                  <Button
                    variant="outline"
                    onClick={handlePrevStep}
                    disabled={currentStep === 1}
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    السابق
                  </Button>
                  
                  {currentStep < 4 ? (
                    <Button onClick={handleNextStep}>
                      التالي
                      <ArrowLeft className="h-4 w-4 ml-2 rotate-180" />
                    </Button>
                  ) : (
                    <Button onClick={handleSubmitOrder} disabled={isLoading}>
                      <Package className="h-4 w-4 mr-2" />
                      {isLoading ? "جاري الإرسال..." : "تأكيد الطلب"}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Pricing Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calculator className="h-5 w-5 mr-2" />
                  ملخص التكلفة
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">التكلفة الأساسية</span>
                    <span className="text-sm font-medium">{pricing.basePrice} درهم</span>
                  </div>
                  {orderData.serviceType === "express" && (
                    <div className="flex justify-between">
                      <span className="text-sm">خدمة سريعة</span>
                      <span className="text-sm font-medium">{pricing.express} درهم</span>
                    </div>
                  )}
                  {orderData.insurance && (
                    <div className="flex justify-between">
                      <span className="text-sm">التأمين</span>
                      <span className="text-sm font-medium">{pricing.insurance.toFixed(2)} درهم</span>
                    </div>
                  )}
                  {orderData.packaging && (
                    <div className="flex justify-between">
                      <span className="text-sm">التغليف</span>
                      <span className="text-sm font-medium">{pricing.packaging} درهم</span>
                    </div>
                  )}
                </div>
                
                <div className="border-t pt-3">
                  <div className="flex justify-between font-semibold">
                    <span>المجموع</span>
                    <span className="text-lg text-red-600">{pricing.total.toFixed(2)} درهم</span>
                  </div>
                </div>

                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="flex items-center text-blue-800">
                    <Clock className="h-4 w-4 mr-2" />
                    <span className="text-sm font-medium">وقت التسليم المتوقع</span>
                  </div>
                  <p className="text-sm text-blue-600 mt-1">
                    {orderData.serviceType === "express" ? "24 ساعة" : 
                     orderData.serviceType === "same-day" ? "نفس اليوم" : "2-3 أيام"}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

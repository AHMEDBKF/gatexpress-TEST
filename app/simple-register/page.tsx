'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Loader2 } from 'lucide-react'

export default function SimpleRegisterPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    phone: '',
    address: '',
    city: 'الرباط',
    userType: 'CLIENT',
    licenseNumber: '',
    vehicleType: '',
    vehiclePlate: '',
    vehicleModel: ''
  })
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')
    
    try {
      // Basic validation
      if (formData.password !== formData.confirmPassword) {
        setError('كلمات المرور غير متطابقة')
        return
      }
      
      if (formData.password.length < 6) {
        setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل')
        return
      }
      
      console.log('🚀 Submitting registration...')
      
      const response = await fetch('/api/auth/register-unified', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      const data = await response.json()
      console.log('📥 Registration response:', data)
      
      if (data.success) {
        setSuccess('تم إنشاء الحساب بنجاح! يمكنك تسجيل الدخول الآن.')
        setTimeout(() => {
          router.push('/fr/signin')
        }, 2000)
      } else {
        setError(data.error || 'فشل في إنشاء الحساب')
      }
    } catch (error: any) {
      console.error('💥 Registration error:', error)
      setError('حدث خطأ في الشبكة. حاول مرة أخرى.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">إنشاء حساب جديد</CardTitle>
          <CardDescription>
            املأ البيانات لإنشاء حساب في GateExpress
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Error/Success Messages */}
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            
            {success && (
              <Alert className="border-green-200 bg-green-50">
                <AlertDescription className="text-green-700">{success}</AlertDescription>
              </Alert>
            )}
            
            {/* User Type */}
            <div>
              <Label htmlFor="userType">نوع الحساب</Label>
              <Select 
                value={formData.userType} 
                onValueChange={(value) => setFormData(prev => ({...prev, userType: value}))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="اختر نوع الحساب" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CLIENT">عميل</SelectItem>
                  <SelectItem value="DRIVER">سائق</SelectItem>
                  <SelectItem value="ADMIN">مدير</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fullName">الاسم الكامل</Label>
                <Input
                  id="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData(prev => ({...prev, fullName: e.target.value}))}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="email">البريد الإلكتروني</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                  required
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="password">كلمة المرور</Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({...prev, password: e.target.value}))}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="confirmPassword">تأكيد كلمة المرور</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData(prev => ({...prev, confirmPassword: e.target.value}))}
                  required
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="phone">رقم الهاتف</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({...prev, phone: e.target.value}))}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="city">المدينة</Label>
                <Input
                  id="city"
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData(prev => ({...prev, city: e.target.value}))}
                  required
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="address">العنوان</Label>
              <Input
                id="address"
                type="text"
                value={formData.address}
                onChange={(e) => setFormData(prev => ({...prev, address: e.target.value}))}
              />
            </div>
            
            {/* Driver Specific Fields */}
            {formData.userType === 'DRIVER' && (
              <div className="border-t pt-4">
                <h3 className="font-medium mb-3">بيانات السائق</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="licenseNumber">رقم رخصة القيادة</Label>
                    <Input
                      id="licenseNumber"
                      type="text"
                      value={formData.licenseNumber}
                      onChange={(e) => setFormData(prev => ({...prev, licenseNumber: e.target.value}))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="vehicleType">نوع المركبة</Label>
                    <Input
                      id="vehicleType"
                      type="text"
                      value={formData.vehicleType}
                      onChange={(e) => setFormData(prev => ({...prev, vehicleType: e.target.value}))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="vehiclePlate">رقم اللوحة</Label>
                    <Input
                      id="vehiclePlate"
                      type="text"
                      value={formData.vehiclePlate}
                      onChange={(e) => setFormData(prev => ({...prev, vehiclePlate: e.target.value}))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="vehicleModel">موديل المركبة</Label>
                    <Input
                      id="vehicleModel"
                      type="text"
                      value={formData.vehicleModel}
                      onChange={(e) => setFormData(prev => ({...prev, vehicleModel: e.target.value}))}
                    />
                  </div>
                </div>
              </div>
            )}
            
            <Button 
              type="submit" 
              className="w-full"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  جاري إنشاء الحساب...
                </>
              ) : (
                'إنشاء الحساب'
              )}
            </Button>
            
            <div className="text-center text-sm text-gray-600">
              لديك حساب بالفعل؟{' '}
              <button
                type="button"
                onClick={() => router.push('/fr/signin')}
                className="text-blue-600 hover:underline"
              >
                تسجيل الدخول
              </button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

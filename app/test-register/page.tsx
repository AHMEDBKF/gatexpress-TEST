'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle, AlertCircle } from 'lucide-react';

export default function TestAccountCreation() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    phone: '',
    address: '',
    city: '',
    userType: '',
    // Driver fields
    licenseNumber: '',
    vehicleType: '',
    vehiclePlate: '',
    vehicleModel: '',
    vehicleYear: ''
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      setResult({
        success: false,
        message: 'فشل في الاتصال مع الخادم'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold mb-2">🧪 اختبار إنشاء حساب جديد</h1>
          <p className="text-gray-600">اختبر إنشاء حسابات جديدة في النظام</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>إنشاء حساب جديد</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="fullName">الاسم الكامل</Label>
                  <Input
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    placeholder="أدخل الاسم الكامل"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">البريد الإلكتروني</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="example@email.com"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="password">كلمة المرور</Label>
                  <Input
                    id="password"
                    type="password"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    placeholder="أدخل كلمة المرور"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone">رقم الهاتف</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="+212 6XX XXX XXX"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="address">العنوان</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    placeholder="أدخل العنوان"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="city">المدينة</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    placeholder="أدخل المدينة"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="userType">نوع المستخدم</Label>
                <Select onValueChange={(value) => handleInputChange('userType', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر نوع المستخدم" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CLIENT">عميل</SelectItem>
                    <SelectItem value="DRIVER">سائق</SelectItem>
                    <SelectItem value="ADMIN">مدير</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Driver specific fields */}
              {formData.userType === 'DRIVER' && (
                <div className="space-y-4 p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-semibold text-blue-800">معلومات السائق</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="licenseNumber">رقم الرخصة</Label>
                      <Input
                        id="licenseNumber"
                        value={formData.licenseNumber}
                        onChange={(e) => handleInputChange('licenseNumber', e.target.value)}
                        placeholder="رقم رخصة القيادة"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="vehicleType">نوع المركبة</Label>
                      <Input
                        id="vehicleType"
                        value={formData.vehicleType}
                        onChange={(e) => handleInputChange('vehicleType', e.target.value)}
                        placeholder="سيارة، شاحنة، دراجة نارية..."
                        required
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="vehiclePlate">لوحة المركبة</Label>
                      <Input
                        id="vehiclePlate"
                        value={formData.vehiclePlate}
                        onChange={(e) => handleInputChange('vehiclePlate', e.target.value)}
                        placeholder="رقم اللوحة"
                      />
                    </div>
                    <div>
                      <Label htmlFor="vehicleModel">موديل المركبة</Label>
                      <Input
                        id="vehicleModel"
                        value={formData.vehicleModel}
                        onChange={(e) => handleInputChange('vehicleModel', e.target.value)}
                        placeholder="تويوتا، فورد..."
                      />
                    </div>
                    <div>
                      <Label htmlFor="vehicleYear">سنة الصنع</Label>
                      <Input
                        id="vehicleYear"
                        type="number"
                        value={formData.vehicleYear}
                        onChange={(e) => handleInputChange('vehicleYear', e.target.value)}
                        placeholder="2020"
                      />
                    </div>
                  </div>
                </div>
              )}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'جاري إنشاء الحساب...' : 'إنشاء حساب جديد'}
              </Button>
            </form>

            {/* Result */}
            {result && (
              <div className="mt-6">
                <Alert className={result.success ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}>
                  {result.success ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-red-600" />
                  )}
                  <AlertDescription className={result.success ? 'text-green-800' : 'text-red-800'}>
                    <div className="font-semibold mb-2">
                      {result.success ? '✅ نجح إنشاء الحساب!' : '❌ فشل في إنشاء الحساب'}
                    </div>
                    <div className="text-sm">{result.message}</div>
                    {result.success && result.user && (
                      <div className="mt-3 p-3 bg-white rounded border">
                        <div className="text-sm">
                          <div><strong>ID:</strong> {result.user.id}</div>
                          <div><strong>البريد:</strong> {result.user.email}</div>
                          <div><strong>النوع:</strong> {result.user.user_type}</div>
                          <div><strong>الحالة:</strong> {result.user.status}</div>
                        </div>
                      </div>
                    )}
                    {result.error && (
                      <div className="mt-2 text-xs text-red-600">
                        تفاصيل الخطأ: {result.error}
                      </div>
                    )}
                  </AlertDescription>
                </Alert>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="mt-6 text-center text-sm text-gray-500">
          <p>💡 يمكنك أيضاً إنشاء حسابات من خلال:</p>
          <div className="mt-2 space-x-4 space-x-reverse">
            <a href="/ar/register" className="text-blue-600 hover:underline">صفحة التسجيل العادية</a>
            <a href="/ar/signin" className="text-blue-600 hover:underline">صفحة تسجيل الدخول</a>
          </div>
        </div>
      </div>
    </div>
  );
}

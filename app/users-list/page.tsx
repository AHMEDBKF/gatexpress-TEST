'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { RefreshCw, Users, UserCheck, Truck, Shield } from 'lucide-react';

interface User {
  id: string;
  email: string;
  full_name: string;
  phone: string;
  city: string;
  user_type: 'CLIENT' | 'DRIVER' | 'ADMIN';
  status: string;
  created_at: string;
}

interface UserListResponse {
  success: boolean;
  total_users: number;
  summary: {
    clients: number;
    drivers: number;
    admins: number;
  };
  users: User[];
  message: string;
}

export default function UsersListPage() {
  const [data, setData] = useState<UserListResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/auth/register-unified');
      const result = await response.json();
      if (result.success) {
        // تحويل البيانات للتوافق مع الواجهة
        const transformedData = {
          success: true,
          total_users: result.total,
          summary: {
            clients: result.users.filter((u: any) => u.user_type === 'CLIENT').length,
            drivers: result.users.filter((u: any) => u.user_type === 'DRIVER').length,
            admins: result.users.filter((u: any) => u.user_type === 'ADMIN').length,
          },
          users: result.users,
          message: result.message
        };
        setData(transformedData);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const getUserIcon = (userType: string) => {
    switch (userType) {
      case 'CLIENT': return <Users className="h-4 w-4" />;
      case 'DRIVER': return <Truck className="h-4 w-4" />;
      case 'ADMIN': return <Shield className="h-4 w-4" />;
      default: return <UserCheck className="h-4 w-4" />;
    }
  };

  const getUserTypeLabel = (userType: string) => {
    switch (userType) {
      case 'CLIENT': return 'عميل';
      case 'DRIVER': return 'سائق';
      case 'ADMIN': return 'مدير';
      default: return userType;
    }
  };

  const getUserTypeBadgeColor = (userType: string) => {
    switch (userType) {
      case 'CLIENT': return 'bg-blue-100 text-blue-800';
      case 'DRIVER': return 'bg-green-100 text-green-800';
      case 'ADMIN': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>جاري جلب قائمة المستخدمين...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold">👥 قائمة المستخدمين</h1>
            <Button onClick={fetchUsers} disabled={loading}>
              <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              تحديث
            </Button>
          </div>
          
          {data && (
            <div className="text-center mb-6">
              <p className="text-lg text-gray-600">{data.message}</p>
            </div>
          )}
        </div>

        {/* Summary Cards */}
        {data && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">إجمالي المستخدمين</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{data.total_users}</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-blue-600 flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  العملاء
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{data.summary.clients}</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-green-600 flex items-center">
                  <Truck className="h-4 w-4 mr-1" />
                  السائقين
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{data.summary.drivers}</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-purple-600 flex items-center">
                  <Shield className="h-4 w-4 mr-1" />
                  المديرين
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">{data.summary.admins}</div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Users List */}
        {data && data.users.length > 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>تفاصيل المستخدمين</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {data.users.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg bg-white">
                    <div className="flex items-center space-x-4 space-x-reverse">
                      <div className="flex-shrink-0">
                        {getUserIcon(user.user_type)}
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center space-x-2 space-x-reverse mb-1">
                          <h3 className="font-semibold">{user.full_name}</h3>
                          <Badge className={getUserTypeBadgeColor(user.user_type)}>
                            {getUserTypeLabel(user.user_type)}
                          </Badge>
                        </div>
                        <div className="text-sm text-gray-600">
                          <div>📧 {user.email}</div>
                          <div>📱 {user.phone}</div>
                          <div>🏙️ {user.city}</div>
                        </div>
                      </div>
                    </div>
                    <div className="text-right text-sm text-gray-500">
                      <div className="mb-1">
                        <Badge variant={user.status === 'ACTIVE' ? 'default' : 'secondary'}>
                          {user.status === 'ACTIVE' ? 'نشط' : user.status}
                        </Badge>
                      </div>
                      <div>
                        {new Date(user.created_at).toLocaleDateString('ar-MA')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="text-center py-8">
              <Users className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600">لا توجد مستخدمين في النظام</p>
            </CardContent>
          </Card>
        )}

        {/* Quick Actions */}
        <div className="mt-6 text-center space-x-4 space-x-reverse">
          <Button asChild>
            <a href="/test-register">إنشاء حساب جديد</a>
          </Button>
          <Button variant="outline" asChild>
            <a href="/ar/signin">تسجيل الدخول</a>
          </Button>
          <Button variant="outline" asChild>
            <a href="/system-status">حالة النظام</a>
          </Button>
        </div>
      </div>
    </div>
  );
}

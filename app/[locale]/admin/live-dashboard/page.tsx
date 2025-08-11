'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import RealTimeDashboard from '@/components/real-time-dashboard'
import { ActivityLogger } from '@/lib/activity-logger'
import { 
  Users, 
  Package, 
  Truck, 
  MapPin, 
  BarChart3, 
  Settings,
  Search,
  Filter,
  Download,
  Bell,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  RefreshCw,
  Eye
} from 'lucide-react'

interface User {
  id: string
  email: string
  full_name: string
  phone: string
  user_type: string
  status: string
  created_at: string
  last_login?: string
}

interface Package {
  id: string
  tracking_number: string
  sender_name: string
  receiver_name: string
  from_city: string
  to_city: string
  status: string
  service_type: string
  total_price: number
  created_at: string
  estimated_delivery?: string
}

interface Driver {
  id: string
  full_name: string
  phone: string
  license_number: string
  vehicle_plate: string
  is_available: boolean
  rating: number
  total_deliveries: number
  status: string
}

export default function LiveAdminDashboard() {
  const [users, setUsers] = useState<User[]>([])
  const [packages, setPackages] = useState<Package[]>([])
  const [drivers, setDrivers] = useState<Driver[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [notifications, setNotifications] = useState<any[]>([])

  useEffect(() => {
    fetchAllData()
    fetchNotifications()
    
    // Auto refresh every 30 seconds
    const interval = setInterval(() => {
      fetchAllData()
      fetchNotifications()
    }, 30000)
    
    return () => clearInterval(interval)
  }, [])

  const fetchAllData = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('auth-token')
      
      const headers = {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
      
      // Fetch all data in parallel
      const [usersRes, packagesRes, driversRes] = await Promise.all([
        fetch('/api/admin/users', { headers }),
        fetch('/api/admin/packages', { headers }),
        fetch('/api/admin/drivers', { headers })
      ])
      
      const [usersData, packagesData, driversData] = await Promise.all([
        usersRes.json(),
        packagesRes.json(),
        driversRes.json()
      ])
      
      if (usersData.success) setUsers(usersData.data || [])
      if (packagesData.success) setPackages(packagesData.data || [])
      if (driversData.success) setDrivers(driversData.data || [])
      
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem('auth-token')
      const response = await fetch('/api/notifications?unread=true', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      const data = await response.json()
      if (data.success) {
        setNotifications(data.data || [])
      }
    } catch (error) {
      console.error('Error fetching notifications:', error)
    }
  }

  const handleUserStatusChange = async (userId: string, newStatus: string) => {
    try {
      const token = localStorage.getItem('auth-token')
      const response = await fetch(`/api/admin/users/${userId}/status`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      })
      
      if (response.ok) {
        // Update local state
        setUsers(users.map(user => 
          user.id === userId ? { ...user, status: newStatus } : user
        ))
        
        // Log the action
        const adminId = JSON.parse(localStorage.getItem('user') || '{}').id
        await ActivityLogger.logAdminAction(
          adminId,
          'USER_STATUS_CHANGED',
          'USER',
          userId,
          { new_status: newStatus }
        )
        
        // Create notification for user
        await ActivityLogger.createNotification(userId, {
          title: 'تم تحديث حالة حسابك',
          message: `تم تغيير حالة حسابك إلى: ${newStatus === 'ACTIVE' ? 'نشط' : newStatus === 'SUSPENDED' ? 'موقوف' : 'غير نشط'}`,
          type: newStatus === 'ACTIVE' ? 'SUCCESS' : 'WARNING',
          priority: 'HIGH'
        })
        
        fetchAllData() // Refresh data
      }
    } catch (error) {
      console.error('Error updating user status:', error)
    }
  }

  const handlePackageStatusChange = async (packageId: string, newStatus: string) => {
    try {
      const token = localStorage.getItem('auth-token')
      const packageInfo = packages.find(p => p.id === packageId)
      
      const response = await fetch(`/api/admin/packages/${packageId}/status`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      })
      
      if (response.ok && packageInfo) {
        // Update local state
        setPackages(packages.map(pkg => 
          pkg.id === packageId ? { ...pkg, status: newStatus } : pkg
        ))
        
        // Log the action
        const adminId = JSON.parse(localStorage.getItem('user') || '{}').id
        await ActivityLogger.logPackageStatusUpdate(
          adminId,
          packageId,
          packageInfo.status,
          newStatus,
          packageInfo.tracking_number
        )
        
        fetchAllData() // Refresh data
      }
    } catch (error) {
      console.error('Error updating package status:', error)
    }
  }

  const handleDriverAssignment = async (packageId: string, driverId: string) => {
    try {
      const token = localStorage.getItem('auth-token')
      const packageInfo = packages.find(p => p.id === packageId)
      
      const response = await fetch(`/api/admin/packages/${packageId}/assign-driver`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ driver_id: driverId })
      })
      
      if (response.ok && packageInfo) {
        // Log the assignment
        const adminId = JSON.parse(localStorage.getItem('user') || '{}').id
        await ActivityLogger.logDeliveryAssignment(
          adminId,
          driverId,
          packageId,
          packageInfo.tracking_number
        )
        
        fetchAllData() // Refresh data
      }
    } catch (error) {
      console.error('Error assigning driver:', error)
    }
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'ACTIVE':
      case 'DELIVERED':
        return 'default'
      case 'PENDING':
      case 'IN_TRANSIT':
        return 'secondary'
      case 'SUSPENDED':
      case 'CANCELLED':
        return 'destructive'
      default:
        return 'outline'
    }
  }

  const statusTranslations = {
    'ACTIVE': 'نشط',
    'PENDING': 'في الانتظار',
    'SUSPENDED': 'موقوف',
    'INACTIVE': 'غير نشط',
    'COLLECTED': 'تم الاستلام',
    'IN_TRANSIT': 'في الطريق',
    'OUT_FOR_DELIVERY': 'في التوصيل',
    'DELIVERED': 'تم التسليم',
    'CANCELLED': 'ملغية',
    'RETURNED': 'مرتجعة'
  }

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const filteredPackages = packages.filter(pkg => {
    const matchesSearch = pkg.tracking_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pkg.sender_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pkg.receiver_name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || pkg.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const filteredDrivers = drivers.filter(driver => {
    const matchesSearch = driver.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         driver.license_number.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || driver.status === statusFilter
    return matchesSearch && matchesStatus
  })

  if (loading && users.length === 0) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex justify-center">
          <RefreshCw className="h-8 w-8 animate-spin" />
        </div>
        <div className="text-center">جاري تحميل البيانات المباشرة...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6" dir="rtl">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">لوحة الإدارة المباشرة</h1>
            <p className="text-muted-foreground">إدارة وقراءة جميع العمليات مباشرة من قاعدة البيانات</p>
          </div>
          <div className="flex gap-2 items-center">
            {notifications.length > 0 && (
              <Badge variant="destructive" className="flex items-center gap-1">
                <Bell className="h-3 w-3" />
                {notifications.length} إشعار جديد
              </Badge>
            )}
            <Button onClick={fetchAllData} disabled={loading}>
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              تحديث البيانات
            </Button>
          </div>
        </div>

        <Tabs defaultValue="dashboard" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              الإحصائيات المباشرة
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              المستخدمين ({users.length})
            </TabsTrigger>
            <TabsTrigger value="packages" className="flex items-center gap-2">
              <Package className="h-4 w-4" />
              الطرود ({packages.length})
            </TabsTrigger>
            <TabsTrigger value="drivers" className="flex items-center gap-2">
              <Truck className="h-4 w-4" />
              السائقين ({drivers.length})
            </TabsTrigger>
            <TabsTrigger value="activity" className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              النشاط المباشر
            </TabsTrigger>
          </TabsList>

          {/* Real-time Dashboard */}
          <TabsContent value="dashboard">
            <RealTimeDashboard />
          </TabsContent>

          {/* Users Management */}
          <TabsContent value="users" className="space-y-4">
            <div className="flex gap-4 items-center">
              <div className="relative flex-1">
                <Search className="absolute right-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="البحث في المستخدمين..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-8"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="تصفية حسب الحالة" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">جميع الحالات</SelectItem>
                  <SelectItem value="ACTIVE">نشط</SelectItem>
                  <SelectItem value="PENDING">في الانتظار</SelectItem>
                  <SelectItem value="SUSPENDED">موقوف</SelectItem>
                  <SelectItem value="INACTIVE">غير نشط</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>إدارة المستخدمين المباشرة</CardTitle>
                <CardDescription>عرض وإدارة جميع مستخدمي النظام مع التحديث التلقائي</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredUsers.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium">{user.full_name}</div>
                        <div className="text-sm text-muted-foreground">{user.email}</div>
                        <div className="text-sm text-muted-foreground">{user.phone}</div>
                        <div className="text-xs text-muted-foreground">
                          نوع المستخدم: {user.user_type} | تاريخ التسجيل: {new Date(user.created_at).toLocaleDateString('ar-MA')}
                        </div>
                        {user.last_login && (
                          <div className="text-xs text-green-600">
                            آخر دخول: {new Date(user.last_login).toLocaleString('ar-MA')}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={getStatusBadgeVariant(user.status)}>
                          {statusTranslations[user.status as keyof typeof statusTranslations] || user.status}
                        </Badge>
                        <Select value={user.status} onValueChange={(value) => handleUserStatusChange(user.id, value)}>
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="ACTIVE">تفعيل</SelectItem>
                            <SelectItem value="SUSPENDED">إيقاف</SelectItem>
                            <SelectItem value="INACTIVE">إلغاء تفعيل</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Packages Management */}
          <TabsContent value="packages" className="space-y-4">
            <div className="flex gap-4 items-center">
              <div className="relative flex-1">
                <Search className="absolute right-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="البحث في الطرود..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-8"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="تصفية حسب الحالة" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">جميع الحالات</SelectItem>
                  <SelectItem value="PENDING">في الانتظار</SelectItem>
                  <SelectItem value="COLLECTED">تم الاستلام</SelectItem>
                  <SelectItem value="IN_TRANSIT">في الطريق</SelectItem>
                  <SelectItem value="OUT_FOR_DELIVERY">في التوصيل</SelectItem>
                  <SelectItem value="DELIVERED">تم التسليم</SelectItem>
                  <SelectItem value="CANCELLED">ملغية</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>إدارة الطرود المباشرة</CardTitle>
                <CardDescription>تتبع وإدارة جميع الطرود مع تسجيل تلقائي للأنشطة</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredPackages.map((pkg) => (
                    <div key={pkg.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium">#{pkg.tracking_number}</div>
                        <div className="text-sm text-muted-foreground">
                          من: {pkg.sender_name} | إلى: {pkg.receiver_name}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {pkg.from_city} → {pkg.to_city}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          النوع: {pkg.service_type} | السعر: {pkg.total_price} د.م
                        </div>
                        <div className="text-xs text-blue-600">
                          تاريخ الإنشاء: {new Date(pkg.created_at).toLocaleString('ar-MA')}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={getStatusBadgeVariant(pkg.status)}>
                          {statusTranslations[pkg.status as keyof typeof statusTranslations] || pkg.status}
                        </Badge>
                        <Select value={pkg.status} onValueChange={(value) => handlePackageStatusChange(pkg.id, value)}>
                          <SelectTrigger className="w-40">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="COLLECTED">استلام</SelectItem>
                            <SelectItem value="IN_TRANSIT">في الطريق</SelectItem>
                            <SelectItem value="OUT_FOR_DELIVERY">في التوصيل</SelectItem>
                            <SelectItem value="DELIVERED">تم التسليم</SelectItem>
                            <SelectItem value="CANCELLED">إلغاء</SelectItem>
                          </SelectContent>
                        </Select>
                        {pkg.status === 'PENDING' && (
                          <Select onValueChange={(driverId) => handleDriverAssignment(pkg.id, driverId)}>
                            <SelectTrigger className="w-32">
                              <SelectValue placeholder="تعيين سائق" />
                            </SelectTrigger>
                            <SelectContent>
                              {drivers.filter(d => d.is_available).map(driver => (
                                <SelectItem key={driver.id} value={driver.id}>
                                  {driver.full_name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Drivers Management */}
          <TabsContent value="drivers" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>إدارة السائقين المباشرة</CardTitle>
                <CardDescription>متابعة أداء وحالة جميع السائقين مع التحديث الفوري</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredDrivers.map((driver) => (
                    <div key={driver.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium">{driver.full_name}</div>
                        <div className="text-sm text-muted-foreground">
                          رقم الرخصة: {driver.license_number}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          لوحة المركبة: {driver.vehicle_plate}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          التقييم: {driver.rating}/5 | المهام المكتملة: {driver.total_deliveries}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={driver.is_available ? 'default' : 'secondary'}>
                          {driver.is_available ? 'متاح' : 'غير متاح'}
                        </Badge>
                        <Badge variant={getStatusBadgeVariant(driver.status)}>
                          {statusTranslations[driver.status as keyof typeof statusTranslations] || driver.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Real-time Activity */}
          <TabsContent value="activity">
            <Card>
              <CardHeader>
                <CardTitle>النشاط المباشر</CardTitle>
                <CardDescription>جميع الأنشطة والتغييرات في النظام</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center py-8">
                    <Clock className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">عرض النشاط المباشر قيد التطوير</p>
                    <p className="text-sm text-muted-foreground">سيظهر هنا جميع الأنشطة والتغييرات مباشرة</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  Users, 
  Package, 
  Truck, 
  TrendingUp, 
  TrendingDown,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign,
  Eye,
  RefreshCw,
  Bell
} from 'lucide-react'
import { createClient } from '@supabase/supabase-js'

// Use environment variables or fallback
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY

export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

interface Statistics {
  overview: {
    totalUsers: number
    activeUsers: number
    newUsersToday: number
    totalClients: number
    totalDrivers: number
    activeDrivers: number
  }
  packages: {
    total: number
    delivered: number
    inTransit: number
    pending: number
    statusDistribution: Record<string, number>
  }
  revenue: {
    total: number
    today: number
    monthly: Record<string, number>
  }
  performance: {
    averageDeliveryTime: number
    customerSatisfaction: number
    unreadNotifications: number
  }
  storageZones: Array<{
    name: string
    capacity: number
    current_load: number
    status: string
  }>
  recentActivity: Array<{
    action: string
    entity_type: string
    created_at: string
    users: { full_name: string; user_type: string }
  }>
  lastUpdated: string
}

const statusTranslations: Record<string, string> = {
  'PENDING': 'في الانتظار',
  'COLLECTED': 'تم الاستلام',
  'IN_TRANSIT': 'في الطريق',
  'OUT_FOR_DELIVERY': 'في التوصيل',
  'DELIVERED': 'تم التسليم',
  'CANCELLED': 'ملغية',
  'RETURNED': 'مرتجعة'
}

const actionTranslations: Record<string, string> = {
  'USER_REGISTERED': 'تسجيل مستخدم جديد',
  'PACKAGE_CREATED': 'إنشاء طرد جديد',
  'PACKAGE_DELIVERED': 'تسليم طرد',
  'DRIVER_LOGIN': 'دخول السائق',
  'ADMIN_ACTION': 'إجراء إداري'
}

export default function RealTimeDashboard() {
  const [statistics, setStatistics] = useState<Statistics | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastRefresh, setLastRefresh] = useState<string>(new Date().toISOString())
  const [autoRefresh, setAutoRefresh] = useState(true)

  const fetchStatistics = async () => {
    try {
      setLoading(true)
      const token = typeof document !== 'undefined'
        ? (document.cookie.match(/(?:^|; )auth-token=([^;]+)/)?.[1] || '')
        : ''
      
      const response = await fetch('/api/statistics', {
        headers: {
          'Authorization': token ? `Bearer ${decodeURIComponent(token)}` : '',
          'Content-Type': 'application/json'
        },
        credentials: 'include'
      })
      
      const data = await response.json()
      
      if (data.success) {
        setStatistics(data.data)
        setError(null)
        setLastRefresh(new Date().toISOString())
      } else {
        setError(data.error || 'فشل في جلب البيانات')
      }
    } catch (err) {
      setError('خطأ في الاتصال بالخادم')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStatistics()
  }, [])

  // Subscribe to Supabase realtime changes to refresh stats
  useEffect(() => {
    const channel = supabase.channel('realtime-dashboard')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'users' }, () => fetchStatistics())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'packages' }, () => fetchStatistics())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'notifications' }, () => fetchStatistics())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'storage_zones' }, () => fetchStatistics())
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(fetchStatistics, 30000)
      return () => clearInterval(interval)
    }
  }, [autoRefresh])

  if (loading && !statistics) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex justify-center">
          <RefreshCw className="h-8 w-8 animate-spin" />
        </div>
        <div className="text-center">جاري تحميل الإحصائيات...</div>
      </div>
    )
  }

  if (error && !statistics) {
    return (
      <Alert variant="destructive" className="m-6">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    )
  }

  const overview = statistics?.overview
  const packages = statistics?.packages
  const revenue = statistics?.revenue
  const performance = statistics?.performance

  return (
    <div className="p-6 space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">لوحة المراقبة المباشرة</h1>
          <p className="text-muted-foreground">
            آخر تحديث: {new Date(lastRefresh).toLocaleString('ar-MA')}
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={autoRefresh ? "default" : "outline"}
            onClick={() => setAutoRefresh(!autoRefresh)}
          >
            {autoRefresh ? "إيقاف التحديث التلقائي" : "تشغيل التحديث التلقائي"}
          </Button>
          <Button onClick={fetchStatistics} disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            تحديث
          </Button>
        </div>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي المستخدمين</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overview?.totalUsers || 0}</div>
            <p className="text-xs text-muted-foreground">
              نشط: {overview?.activeUsers || 0} | جديد اليوم: {overview?.newUsersToday || 0}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">الطرود</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{packages?.total || 0}</div>
            <p className="text-xs text-muted-foreground">
              في الطريق: {packages?.inTransit || 0} | تم التسليم اليوم: {packages?.delivered || 0}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">السائقين</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overview?.activeDrivers || 0}</div>
            <p className="text-xs text-muted-foreground">
              من أصل {overview?.totalDrivers || 0} سائق
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">الإيرادات</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{revenue?.total?.toFixed(2) || '0.00'} د.م</div>
            <p className="text-xs text-muted-foreground">
              اليوم: {revenue?.today?.toFixed(2) || '0.00'} د.م
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Package Status Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>توزيع حالات الطرود</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {Object.entries(packages?.statusDistribution || {}).map(([status, count]) => (
              <div key={status} className="text-center">
                <div className="text-2xl font-bold">{count}</div>
                <div className="text-sm text-muted-foreground">
                  {statusTranslations[status] || status}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Storage Zones */}
      <Card>
        <CardHeader>
          <CardTitle>مناطق التخزين</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {statistics?.storageZones?.map((zone, index) => {
              const utilization = zone.current_load / zone.capacity * 100
              return (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium">{zone.name}</span>
                      <Badge variant={zone.status === 'ACTIVE' ? 'default' : 'secondary'}>
                        {zone.status === 'ACTIVE' ? 'نشط' : 'غير نشط'}
                      </Badge>
                    </div>
                    <Progress value={utilization} className="h-2" />
                    <div className="text-sm text-muted-foreground mt-1">
                      {zone.current_load} / {zone.capacity} ({utilization.toFixed(1)}%)
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>متوسط وقت التسليم</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{performance?.averageDeliveryTime || 0} ساعة</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>رضا العملاء</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{performance?.customerSatisfaction || 0}/5</div>
            <Progress value={(performance?.customerSatisfaction || 0) * 20} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>الإشعارات غير المقروءة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Bell className="h-6 w-6" />
              <div className="text-3xl font-bold">{performance?.unreadNotifications || 0}</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>النشاط الأخير</CardTitle>
          <CardDescription>آخر 24 ساعة</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {statistics?.recentActivity?.map((activity, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-muted/50 rounded">
                <div>
                  <div className="font-medium">
                    {actionTranslations[activity.action] || activity.action}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    بواسطة: {activity.users?.full_name} ({activity.users?.user_type})
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  {new Date(activity.created_at).toLocaleString('ar-MA')}
                </div>
              </div>
            )) || (
              <div className="text-center text-muted-foreground py-8">
                لا توجد أنشطة حديثة
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

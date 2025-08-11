"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  Users, 
  Package, 
  Truck, 
  TrendingUp, 
  Search,
  MoreHorizontal,
  Eye,
  UserCheck,
  UserX,
  Edit,
  Trash2,
  LogOut,
  Settings,
  Shield,
  Clock,
  MapPin,
  DollarSign,
  Warehouse,
  Bell,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  Filter,
  Download,
  RefreshCw,
  BarChart3,
  PieChart,
  CreditCard,
  Globe,
  Smartphone,
  Mail,
  Phone,
  MessageSquare,
  Timer,
  Star,
  Activity,
  FileText,
  Archive,
  Home,
  ChevronDown
} from "lucide-react"
import { useRouter } from "next/navigation"

export default function SuperAdminDashboard() {
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedUser, setSelectedUser] = useState<any>(null)
  const [showUserModal, setShowUserModal] = useState(false)
  const [rejectionReason, setRejectionReason] = useState("")
  
  const { toast } = useToast()
  const router = useRouter()

  // Mock data - في التطبيق الحقيقي ستأتي من API
  const [stats] = useState({
    totalUsers: 1247,
    activeUsers: 1156,
    pendingUsers: 91,
    totalPackages: 3421,
    deliveredPackages: 2834,
    inTransitPackages: 287,
    pendingPackages: 300,
    totalRevenue: 156780,
    monthlyRevenue: 45230,
    activeDrivers: 89,
    totalZones: 12,
    storageUtilization: 67,
    deliveryRate: 82.8,
    recentPackages: 23,
    recentUsers: 5,
    activeDeliveries: 12,
    completedDeliveries: 156,
    plannedDeliveries: 8,
    totalCapacity: 5000,
    usedCapacity: 3350
  })

  const [users] = useState([
    {
      id: '1',
      fullName: 'أحمد محمد',
      email: 'ahmed@email.com',
      phone: '+212666123456',
      userType: 'CLIENT',
      status: 'ACTIVE',
      city: 'الدار البيضاء',
      createdAt: '2024-01-15',
      totalOrders: 12,
      rating: 4.8,
      profileImage: '',
      vehicleInfo: null,
      totalDeliveries: 0,
      earnings: 0
    },
    {
      id: '2',
      fullName: 'فاطمة الزهراء',
      email: 'fatima@email.com',
      phone: '+212677234567',
      userType: 'CLIENT',
      status: 'PENDING',
      city: 'الرباط',
      createdAt: '2024-01-20',
      totalOrders: 0,
      rating: 0,
      profileImage: '',
      vehicleInfo: null,
      totalDeliveries: 0,
      earnings: 0
    },
    {
      id: '3',
      fullName: 'يوسف السائق',
      email: 'youssef@email.com',
      phone: '+212688345678',
      userType: 'DRIVER',
      status: 'ACTIVE',
      city: 'فاس',
      createdAt: '2024-01-10',
      totalDeliveries: 156,
      rating: 4.9,
      earnings: 12450,
      profileImage: '',
      vehicleInfo: {
        type: 'دراجة نارية',
        plate: '12345-أ-06',
        model: 'Honda CBR 125',
        color: 'أزرق'
      },
      totalOrders: 0
    }
  ])

  const [storageZones] = useState([
    {
      id: '1',
      name: 'مخزن الدار البيضاء المركزي',
      code: 'CAS-001',
      capacity: 1000,
      currentLoad: 650,
      location: 'حي الحسن',
      city: 'الدار البيضاء',
      temperature: 'AMBIENT',
      securityLevel: 'HIGH',
      status: 'ACTIVE',
      managerName: 'محمد الإدريسي',
      packages: []
    },
    {
      id: '2',
      name: 'مخزن الرباط الشمالي',
      code: 'RAB-002',
      capacity: 800,
      currentLoad: 420,
      location: 'حي الرياض',
      city: 'الرباط',
      temperature: 'REFRIGERATED',
      securityLevel: 'MEDIUM',
      status: 'ACTIVE',
      managerName: 'خديجة بنعلي',
      packages: []
    }
  ])

  const [notifications] = useState([
    {
      id: '1',
      title: 'طرد جديد',
      message: 'تم إنشاء طرد جديد من أحمد محمد',
      type: 'INFO',
      priority: 'MEDIUM',
      isRead: false,
      createdAt: '2024-01-20T10:30:00Z'
    },
    {
      id: '2',
      title: 'مستخدم جديد',
      message: 'طلب تسجيل جديد من فاطمة الزهراء',
      type: 'WARNING',
      priority: 'HIGH',
      isRead: false,
      createdAt: '2024-01-20T09:15:00Z'
    },
    {
      id: '3',
      title: 'تم التوصيل',
      message: 'تم تسليم الطرد رقم TR-12345 بنجاح',
      type: 'SUCCESS',
      priority: 'LOW',
      isRead: false,
      createdAt: '2024-01-20T08:45:00Z'
    }
  ])

  const [packages] = useState([
    {
      id: '1',
      trackingNumber: 'GX2024001234',
      senderName: 'أحمد محمد',
      receiverName: 'سارة أحمد',
      fromCity: 'الدار البيضاء',
      toCity: 'الرباط',
      status: 'IN_TRANSIT',
      priority: 'HIGH',
      serviceType: 'EXPRESS',
      totalPrice: 145,
      createdAt: '2024-01-22',
      estimatedDelivery: '2024-01-23',
      driverName: 'يوسف السائق'
    },
    {
      id: '2',
      trackingNumber: 'GX2024001235',
      senderName: 'محمد علي',
      receiverName: 'نورا حسن',
      fromCity: 'فاس',
      toCity: 'مراكش',
      status: 'PENDING',
      priority: 'NORMAL',
      serviceType: 'STANDARD',
      totalPrice: 89,
      createdAt: '2024-01-22',
      estimatedDelivery: '2024-01-25'
    }
  ])

  const handleApproveUser = async (userId: string) => {
    setIsLoading(true)
    try {
      // محاكاة استدعاء API
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      toast({
        title: "تم قبول المستخدم",
        description: "تم قبول المستخدم بنجاح ويمكنه الآن استخدام النظام.",
      })
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء قبول المستخدم.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleRejectUser = async () => {
    if (!selectedUser || !rejectionReason.trim()) return

    setIsLoading(true)
    try {
      // محاكاة استدعاء API
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setShowUserModal(false)
      setRejectionReason("")
      setSelectedUser(null)
      
      toast({
        title: "تم رفض المستخدم",
        description: "تم رفض المستخدم وإرسال سبب الرفض.",
      })
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء رفض المستخدم.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    const colors = {
      'ACTIVE': 'bg-green-100 text-green-800',
      'PENDING': 'bg-yellow-100 text-yellow-800',
      'SUSPENDED': 'bg-red-100 text-red-800',
      'DELIVERED': 'bg-green-100 text-green-800',
      'IN_TRANSIT': 'bg-blue-100 text-blue-800',
      'CANCELLED': 'bg-red-100 text-red-800'
    }
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  const getPriorityBadge = (priority: string) => {
    const colors = {
      'LOW': 'bg-gray-100 text-gray-800',
      'NORMAL': 'bg-blue-100 text-blue-800',
      'HIGH': 'bg-orange-100 text-orange-800',
      'URGENT': 'bg-red-100 text-red-800'
    }
    return colors[priority as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ar-MA', {
      style: 'currency',
      currency: 'MAD'
    }).format(amount)
  }

  const getStatusBadgeColor = (status: string) => {
    const colors = {
      'ACTIVE': 'bg-green-100 text-green-800',
      'PENDING': 'bg-yellow-100 text-yellow-800',
      'SUSPENDED': 'bg-red-100 text-red-800',
      'DELIVERED': 'bg-green-100 text-green-800',
      'IN_TRANSIT': 'bg-blue-100 text-blue-800',
      'CANCELLED': 'bg-red-100 text-red-800',
      'OFFLINE': 'bg-gray-100 text-gray-800',
      'BUSY': 'bg-orange-100 text-orange-800',
      'MAINTENANCE': 'bg-red-100 text-red-800',
      'INACTIVE': 'bg-gray-100 text-gray-800'
    }
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 rtl:space-x-reverse">
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Shield className="h-8 w-8 text-blue-600" />
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">لوحة التحكم الشاملة</h1>
                  <p className="text-sm text-gray-600">إدارة كاملة لنظام GateExpress</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 rtl:space-x-reverse">
              <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
                <RefreshCw className="h-4 w-4 ml-2" />
                تحديث
              </Button>
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4 ml-2" />
                الإشعارات
                <Badge className="mr-2 bg-red-500">3</Badge>
              </Button>
              <Button variant="outline" size="sm" onClick={() => router.push('/ar/signin')}>
                <LogOut className="h-4 w-4 ml-2" />
                تسجيل الخروج
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">إجمالي المستخدمين</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +{stats.pendingUsers} في الانتظار
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">إجمالي الطرود</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalPackages.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {stats.inTransitPackages} في الطريق
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">الإيرادات الشهرية</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.monthlyRevenue.toLocaleString()} DH</div>
              <p className="text-xs text-muted-foreground">
                من إجمالي {stats.totalRevenue.toLocaleString()} DH
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">استخدام المخازن</CardTitle>
              <Warehouse className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.storageUtilization}%</div>
              <p className="text-xs text-muted-foreground">
                من {stats.totalZones} منطقة تخزين
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
            <TabsTrigger value="users">المستخدمين</TabsTrigger>
            <TabsTrigger value="packages">الطرود</TabsTrigger>
            <TabsTrigger value="drivers">السائقين</TabsTrigger>
            <TabsTrigger value="storage">المخازن</TabsTrigger>
            <TabsTrigger value="reports">التقارير</TabsTrigger>
            <TabsTrigger value="settings">الإعدادات</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Activity className="h-5 w-5 ml-2" />
                    النشاط الأخير
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4 rtl:space-x-reverse">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">تم توصيل طرد GX2024001230</p>
                        <p className="text-xs text-gray-500">منذ دقيقتين</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 rtl:space-x-reverse">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">مستخدم جديد في انتظار الموافقة</p>
                        <p className="text-xs text-gray-500">منذ 5 دقائق</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 rtl:space-x-reverse">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">طرد عالي الأولوية يحتاج معالجة</p>
                        <p className="text-xs text-gray-500">منذ 10 دقائق</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Performance Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="h-5 w-5 ml-2" />
                    إحصائيات الأداء
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm">
                        <span>معدل التسليم</span>
                        <span>94%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{width: '94%'}}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm">
                        <span>رضا العملاء</span>
                        <span>4.8/5</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{width: '96%'}}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm">
                        <span>كفاءة السائقين</span>
                        <span>91%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-orange-600 h-2 rounded-full" style={{width: '91%'}}></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>إجراءات سريعة</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button className="h-20 flex-col space-y-2">
                    <Plus className="h-6 w-6" />
                    <span>إضافة طرد جديد</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col space-y-2">
                    <UserCheck className="h-6 w-6" />
                    <span>موافقة المستخدمين</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col space-y-2">
                    <MapPin className="h-6 w-6" />
                    <span>تخطيط الطرق</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col space-y-2">
                    <FileText className="h-6 w-6" />
                    <span>تقرير يومي</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>إدارة المستخدمين</CardTitle>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <Input
                      placeholder="بحث..."
                      className="w-64"
                    />
                    <Select>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="نوع المستخدم" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">جميع الأنواع</SelectItem>
                        <SelectItem value="CLIENT">عملاء</SelectItem>
                        <SelectItem value="DRIVER">سائقين</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button>
                      <Plus className="h-4 w-4 ml-2" />
                      إضافة مستخدم
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>الاسم</TableHead>
                      <TableHead>البريد الإلكتروني</TableHead>
                      <TableHead>النوع</TableHead>
                      <TableHead>المدينة</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>تاريخ التسجيل</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">{user.fullName}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            {user.userType === 'CLIENT' ? 'عميل' : 'سائق'}
                          </Badge>
                        </TableCell>
                        <TableCell>{user.city}</TableCell>
                        <TableCell>
                          <Badge className={getStatusBadge(user.status)}>
                            {user.status === 'ACTIVE' ? 'نشط' : 
                             user.status === 'PENDING' ? 'في الانتظار' : 'معلق'}
                          </Badge>
                        </TableCell>
                        <TableCell>{new Date(user.createdAt).toLocaleDateString('ar-MA')}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2 rtl:space-x-reverse">
                            {user.status === 'PENDING' && (
                              <>
                                <Button
                                  size="sm"
                                  onClick={() => handleApproveUser(user.id)}
                                  disabled={isLoading}
                                >
                                  <UserCheck className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    setSelectedUser(user)
                                    setShowUserModal(true)
                                  }}
                                >
                                  <UserX className="h-4 w-4" />
                                </Button>
                              </>
                            )}
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Packages Tab */}
          <TabsContent value="packages" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>إدارة الطرود</CardTitle>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <Input
                      placeholder="رقم التتبع أو اسم المرسل..."
                      className="w-64"
                    />
                    <Select>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="الحالة" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">جميع الحالات</SelectItem>
                        <SelectItem value="PENDING">في الانتظار</SelectItem>
                        <SelectItem value="IN_TRANSIT">في الطريق</SelectItem>
                        <SelectItem value="DELIVERED">تم التسليم</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button>
                      <Plus className="h-4 w-4 ml-2" />
                      طرد جديد
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم التتبع</TableHead>
                      <TableHead>المرسل</TableHead>
                      <TableHead>المستقبل</TableHead>
                      <TableHead>من - إلى</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>الأولوية</TableHead>
                      <TableHead>القيمة</TableHead>
                      <TableHead>التاريخ</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {packages.map((pkg) => (
                      <TableRow key={pkg.id}>
                        <TableCell className="font-medium font-mono">
                          {pkg.trackingNumber}
                        </TableCell>
                        <TableCell>{pkg.senderName}</TableCell>
                        <TableCell>{pkg.receiverName}</TableCell>
                        <TableCell>{pkg.fromCity} → {pkg.toCity}</TableCell>
                        <TableCell>
                          <Badge className={getStatusBadge(pkg.status)}>
                            {pkg.status === 'IN_TRANSIT' ? 'في الطريق' :
                             pkg.status === 'PENDING' ? 'في الانتظار' :
                             pkg.status === 'DELIVERED' ? 'تم التسليم' : pkg.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getPriorityBadge(pkg.priority)}>
                            {pkg.priority === 'HIGH' ? 'عالية' :
                             pkg.priority === 'NORMAL' ? 'عادية' :
                             pkg.priority === 'URGENT' ? 'عاجلة' : pkg.priority}
                          </Badge>
                        </TableCell>
                        <TableCell>{pkg.totalPrice} DH</TableCell>
                        <TableCell>{new Date(pkg.createdAt).toLocaleDateString('ar-MA')}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2 rtl:space-x-reverse">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <MapPin className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Drivers Tab */}
          <TabsContent value="drivers" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>السائقين النشطين</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {users.filter(u => u.userType === 'DRIVER').map((driver) => (
                      <div key={driver.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4 rtl:space-x-reverse">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <Truck className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-medium">{driver.fullName}</h3>
                            <p className="text-sm text-gray-500">{driver.city}</p>
                          </div>
                        </div>
                        <div className="text-left rtl:text-right">
                          <p className="text-sm font-medium">{driver.totalDeliveries} توصيلة</p>
                          <p className="text-sm text-gray-500">تقييم: {driver.rating}/5</p>
                        </div>
                        <div className="text-left rtl:text-right">
                          <p className="text-sm font-medium">{driver.earnings} DH</p>
                          <p className="text-sm text-gray-500">الأرباح</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800">متاح</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>إحصائيات السائقين</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600">{stats.activeDrivers}</div>
                      <p className="text-sm text-gray-500">سائق نشط</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">4.7</div>
                      <p className="text-sm text-gray-500">متوسط التقييم</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-orange-600">94%</div>
                      <p className="text-sm text-gray-500">معدل إنجاز التوصيلات</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Storage Tab */}
          <TabsContent value="storage" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({length: 6}, (_, i) => (
                <Card key={i}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>مخزن الدار البيضاء {i + 1}</span>
                      <Badge className="bg-green-100 text-green-800">نشط</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm">السعة:</span>
                        <span className="text-sm font-medium">500/750</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{width: '67%'}}></div>
                      </div>
                      <div className="flex justify-between text-sm text-gray-500">
                        <span>المدير: أحمد المدير</span>
                        <span>هاتف: +212666123456</span>
                      </div>
                      <div className="flex space-x-2 rtl:space-x-reverse">
                        <Button size="sm" variant="outline" className="flex-1">
                          <Eye className="h-4 w-4 ml-1" />
                          عرض
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          <Edit className="h-4 w-4 ml-1" />
                          تعديل
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>تقارير سريعة</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                      <FileText className="h-4 w-4 ml-2" />
                      تقرير يومي
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <BarChart3 className="h-4 w-4 ml-2" />
                      تقرير شهري
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <PieChart className="h-4 w-4 ml-2" />
                      تحليل الأداء
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <DollarSign className="h-4 w-4 ml-2" />
                      تقرير مالي
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>إحصائيات مفصلة</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span>إجمالي الطرود اليوم:</span>
                      <span className="font-bold">47</span>
                    </div>
                    <div className="flex justify-between">
                      <span>متوسط وقت التسليم:</span>
                      <span className="font-bold">2.3 يوم</span>
                    </div>
                    <div className="flex justify-between">
                      <span>معدل الإلغاء:</span>
                      <span className="font-bold">2.1%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>أكثر المدن طلباً:</span>
                      <span className="font-bold">الدار البيضاء</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>الإعدادات العامة</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">تفعيل الإشعارات</label>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">الموافقة التلقائية</label>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">إشعارات SMS</label>
                    <Switch defaultChecked />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">لغة النظام الافتراضية</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="العربية" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ar">العربية</SelectItem>
                        <SelectItem value="fr">الفرنسية</SelectItem>
                        <SelectItem value="en">الإنجليزية</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>إعدادات التسعير</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">السعر الأساسي (DH)</label>
                    <Input type="number" defaultValue="50" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">سعر الكيلومتر (DH)</label>
                    <Input type="number" defaultValue="2" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">سعر الكيلوغرام (DH)</label>
                    <Input type="number" defaultValue="5" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">رسوم التخزين اليومية (DH)</label>
                    <Input type="number" defaultValue="10" />
                  </div>
                  <Button className="w-full">
                    حفظ الإعدادات
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Drivers Tab */}
          <TabsContent value="drivers" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>إدارة السائقين</CardTitle>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <Input placeholder="بحث..." className="w-64" />
                    <Select>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="حالة السائق" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">جميع الحالات</SelectItem>
                        <SelectItem value="ACTIVE">نشط</SelectItem>
                        <SelectItem value="OFFLINE">غير متصل</SelectItem>
                        <SelectItem value="BUSY">مشغول</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {users.filter(u => u.userType === 'DRIVER').map((driver) => (
                    <Card key={driver.id} className="p-4">
                      <div className="flex items-center space-x-3 rtl:space-x-reverse mb-3">
                        <Avatar>
                          <AvatarImage src={driver.profileImage} />
                          <AvatarFallback>{driver.fullName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h3 className="font-medium">{driver.fullName}</h3>
                          <p className="text-sm text-gray-600">{driver.phone}</p>
                        </div>
                        <Badge className={getStatusBadgeColor(driver.status)}>
                          {driver.status}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>المدينة:</span>
                          <span>{driver.city || 'غير محدد'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>التقييم:</span>
                          <div className="flex items-center">
                            <Star className="h-4 w-4 text-yellow-400 mr-1" />
                            <span>{driver.rating || 0}/5</span>
                          </div>
                        </div>
                        <div className="flex justify-between">
                          <span>عدد التوصيلات:</span>
                          <span>{driver.totalDeliveries || 0}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>الأرباح:</span>
                          <span className="font-medium text-green-600">
                            {formatCurrency(driver.earnings || 0)}
                          </span>
                        </div>
                        <Separator />
                        {driver.vehicleInfo && (
                          <div className="space-y-1">
                            <div className="flex justify-between">
                              <span>المركبة:</span>
                              <span>{driver.vehicleInfo.type}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>اللوحة:</span>
                              <span>{driver.vehicleInfo.plate}</span>
                            </div>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex space-x-2 rtl:space-x-reverse mt-4">
                        <Button size="sm" variant="outline" className="flex-1">
                          <Eye className="h-4 w-4 ml-2" />
                          عرض
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          <MessageSquare className="h-4 w-4 ml-2" />
                          مراسلة
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Storage Tab */}
          <TabsContent value="storage" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>إدارة المخازن</CardTitle>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <Select>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="المدينة" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">جميع المدن</SelectItem>
                        <SelectItem value="Casablanca">الدار البيضاء</SelectItem>
                        <SelectItem value="Rabat">الرباط</SelectItem>
                        <SelectItem value="Marrakech">مراكش</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button>
                      <Plus className="h-4 w-4 ml-2" />
                      إضافة مخزن
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {storageZones.map((zone) => (
                    <Card key={zone.id} className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-medium">{zone.name}</h3>
                          <p className="text-sm text-gray-600">{zone.code}</p>
                        </div>
                        <Badge className={getStatusBadgeColor(zone.status)}>
                          {zone.status}
                        </Badge>
                      </div>
                      
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>السعة المستخدمة</span>
                            <span>{zone.currentLoad}/{zone.capacity}</span>
                          </div>
                          <Progress 
                            value={(zone.currentLoad / zone.capacity) * 100} 
                            className="h-2"
                          />
                        </div>
                        
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>الموقع:</span>
                            <span>{zone.location}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>المدينة:</span>
                            <span>{zone.city}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>درجة الحرارة:</span>
                            <span>{zone.temperature}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>مستوى الأمان:</span>
                            <span>{zone.securityLevel}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>المدير:</span>
                            <span>{zone.managerName || 'غير محدد'}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2 rtl:space-x-reverse mt-4">
                        <Button size="sm" variant="outline" className="flex-1">
                          <Eye className="h-4 w-4 ml-2" />
                          عرض
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          <Edit className="h-4 w-4 ml-2" />
                          تعديل
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>تقرير الأداء اليومي</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>الطرود المُسلمة اليوم</span>
                      <span className="text-2xl font-bold text-green-600">{stats.recentPackages}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>معدل التسليم</span>
                      <span className="text-xl font-semibold">{(stats.deliveryRate || 0).toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>الإيرادات اليومية</span>
                      <span className="text-xl font-semibold text-green-600">
                        {formatCurrency((stats.monthlyRevenue || 0) / 30)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>الإحصائيات الشهرية</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>إجمالي الطرود هذا الشهر</span>
                      <span className="text-2xl font-bold">{stats.totalPackages}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>المستخدمون الجدد</span>
                      <span className="text-xl font-semibold">{stats.recentUsers}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>الإيرادات الشهرية</span>
                      <span className="text-xl font-semibold text-green-600">
                        {formatCurrency(stats.monthlyRevenue || 0)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>استخدام المخازن</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>الاستخدام الإجمالي</span>
                      <span>{(stats.storageUtilization || 0).toFixed(1)}%</span>
                    </div>
                    <Progress value={stats.storageUtilization || 0} />
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">السعة الكلية</span>
                        <div className="font-medium">{stats.totalCapacity} متر مكعب</div>
                      </div>
                      <div>
                        <span className="text-gray-600">المساحة المستخدمة</span>
                        <div className="font-medium">{stats.usedCapacity} متر مكعب</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>حالة التوصيلات</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>جاري التوصيل</span>
                      <Badge className="bg-blue-100 text-blue-800">{stats.activeDeliveries}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>مكتملة</span>
                      <Badge className="bg-green-100 text-green-800">{stats.completedDeliveries}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>مخططة</span>
                      <Badge className="bg-yellow-100 text-yellow-800">{stats.plannedDeliveries}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>إعدادات عامة</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">اسم النظام</label>
                    <Input placeholder="GateExpress Logistics" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">بريد الدعم</label>
                    <Input placeholder="support@gateexpress.com" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">هاتف الدعم</label>
                    <Input placeholder="+212 6XX XXX XXX" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">اللغة الافتراضية</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="اختر اللغة" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ar">العربية</SelectItem>
                        <SelectItem value="fr">الفرنسية</SelectItem>
                        <SelectItem value="en">الإنجليزية</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>إعدادات الأسعار</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">السعر الأساسي (درهم)</label>
                    <Input type="number" placeholder="30" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">السعر لكل كيلومتر (درهم)</label>
                    <Input type="number" placeholder="2" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">السعر لكل كيلوغرام (درهم)</label>
                    <Input type="number" placeholder="5" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">رسوم التخزين اليومية (درهم)</label>
                    <Input type="number" placeholder="10" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>إعدادات الإشعارات</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">إشعارات البريد الإلكتروني</label>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">الرسائل النصية</label>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">الإشعارات التلقائية</label>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">إشعارات الدفع</label>
                    <Switch />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>إعدادات التوصيل</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">مدة التوصيل العادي (أيام)</label>
                    <Input type="number" placeholder="3" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">مدة التوصيل السريع (ساعات)</label>
                    <Input type="number" placeholder="24" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">أقصى وزن للطرد (كيلوغرام)</label>
                    <Input type="number" placeholder="30" />
                  </div>
                  <div className="pt-4">
                    <Button className="w-full">
                      حفظ الإعدادات
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* User Rejection Modal */}
      <Dialog open={showUserModal} onOpenChange={setShowUserModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>رفض المستخدم</DialogTitle>
            <DialogDescription>
              يرجى إدخال سبب رفض المستخدم {selectedUser?.fullName}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Textarea
              placeholder="سبب الرفض..."
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUserModal(false)}>
              إلغاء
            </Button>
            <Button 
              onClick={handleRejectUser}
              disabled={!rejectionReason.trim() || isLoading}
            >
              {isLoading ? 'جاري الرفض...' : 'رفض المستخدم'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Real-time Notifications */}
      <div className="fixed bottom-4 right-4 space-y-2 max-w-sm">
        {notifications.slice(0, 3).map((notification) => (
          <Alert key={notification.id} className="shadow-lg">
            <Bell className="h-4 w-4" />
            <AlertDescription>
              <div className="font-medium">{notification.title}</div>
              <div className="text-sm text-gray-600">{notification.message}</div>
            </AlertDescription>
          </Alert>
        ))}
      </div>

      <Toaster />
    </div>
  )
}

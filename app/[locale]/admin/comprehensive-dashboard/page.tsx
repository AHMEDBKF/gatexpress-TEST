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
import { Calendar, CalendarIcon } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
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
  Calendar as CalendarIcon2,
  Bell,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  Filter,
  Download,
  RefreshCw
} from "lucide-react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { format } from "date-fns"

// Types
interface User {
  id: string
  fullName: string
  email: string
  phone: string
  userType: 'client' | 'livreur'
  status: 'active' | 'pending' | 'suspended' | 'rejected'
  createdAt: string
  city?: string
  rejectionReason?: string
  storagePreference?: boolean
}

interface Package {
  id: string
  trackingNumber: string
  clientId: string
  clientName: string
  livreurId?: string
  livreurName?: string
  fromCity: string
  toCity: string
  fromAddress: string
  toAddress: string
  status: 'pending' | 'in_storage' | 'assigned' | 'picked_up' | 'in_transit' | 'delivered' | 'cancelled'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  deliveryType: 'immediate' | 'storage' | 'scheduled'
  scheduledDate?: string
  storageStartDate?: string
  storageEndDate?: string
  createdAt: string
  weight: number
  dimensions: { length: number; width: number; height: number }
  value: number
  fragile: boolean
  requiresSignature: boolean
  paymentStatus: 'pending' | 'paid' | 'cash_on_delivery'
  storageFee?: number
}

interface StorageZone {
  id: string
  name: string
  capacity: number
  currentOccupancy: number
  location: string
  temperature: 'ambient' | 'refrigerated' | 'frozen'
  packages: string[]
}

interface Delivery {
  id: string
  driverId: string
  driverName: string
  packages: string[]
  route: string[]
  estimatedTime: string
  status: 'planned' | 'in_progress' | 'completed' | 'delayed'
  startTime?: string
  endTime?: string
}

export default function ComprehensiveAdminDashboard() {
  // State management
  const [users, setUsers] = useState<User[]>([])
  const [packages, setPackages] = useState<Package[]>([])
  const [storageZones, setStorageZones] = useState<StorageZone[]>([])
  const [deliveries, setDeliveries] = useState<Delivery[]>([])
  const [selectedDate, setSelectedDate] = useState<Date>()
  
  // Modal states
  const [showRejectionModal, setShowRejectionModal] = useState(false)
  const [showPackageModal, setShowPackageModal] = useState(false)
  const [showStorageModal, setShowStorageModal] = useState(false)
  const [showDeliveryModal, setShowDeliveryModal] = useState(false)
  
  // Selected items
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null)
  const [selectedZone, setSelectedZone] = useState<StorageZone | null>(null)
  
  // Form states
  const [rejectionReason, setRejectionReason] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  
  // Filters
  const [userFilter, setUserFilter] = useState("all")
  const [packageFilter, setPackageFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  
  const { toast } = useToast()
  const router = useRouter()

  // Stats calculation
  const stats = {
    totalUsers: users.length,
    pendingUsers: users.filter(u => u.status === 'pending').length,
    activeUsers: users.filter(u => u.status === 'active').length,
    totalPackages: packages.length,
    pendingPackages: packages.filter(p => p.status === 'pending').length,
    inStoragePackages: packages.filter(p => p.status === 'in_storage').length,
    inTransitPackages: packages.filter(p => p.status === 'in_transit').length,
    deliveredPackages: packages.filter(p => p.status === 'delivered').length,
    totalStorageCapacity: storageZones.reduce((acc, zone) => acc + zone.capacity, 0),
    usedStorageCapacity: storageZones.reduce((acc, zone) => acc + zone.currentOccupancy, 0),
    activeDe: deliveries.filter(d => d.status === 'in_progress').length,
    monthlyRevenue: 15420 // Mock value
  }

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    // Mock data - in real app, these would be API calls
    const mockUsers: User[] = [
      {
        id: "1",
        fullName: "أحمد محمد الحسني",
        email: "ahmed.hassan@email.com",
        phone: "+212612345678",
        userType: "client",
        status: "pending",
        createdAt: "2025-01-22",
        city: "الدار البيضاء",
        storagePreference: true
      },
      {
        id: "2",
        fullName: "فاطمة الزهراء العلوي",
        email: "fatima.alaoui@email.com",
        phone: "+212623456789",
        userType: "client",
        status: "active",
        createdAt: "2025-01-20",
        city: "الرباط",
        storagePreference: false
      },
      {
        id: "3",
        fullName: "يوسف بن علي السائق",
        email: "youssef.driver@email.com",
        phone: "+212634567890",
        userType: "livreur",
        status: "pending",
        createdAt: "2025-01-21",
        city: "فاس"
      }
    ]

    const mockPackages: Package[] = [
      {
        id: "1",
        trackingNumber: "PKG001",
        clientId: "2",
        clientName: "فاطمة الزهراء العلوي",
        fromCity: "الرباط",
        toCity: "الدار البيضاء",
        fromAddress: "حي أكدال، شارع الأمير مولاي عبد الله",
        toAddress: "حي المعاريف، شارع محمد الخامس",
        status: "in_storage",
        priority: "medium",
        deliveryType: "storage",
        storageStartDate: "2025-01-20",
        storageEndDate: "2025-01-25",
        createdAt: "2025-01-20",
        weight: 2.5,
        dimensions: { length: 30, width: 20, height: 15 },
        value: 150,
        fragile: false,
        requiresSignature: true,
        paymentStatus: "paid",
        storageFee: 25
      },
      {
        id: "2",
        trackingNumber: "PKG002",
        clientId: "1",
        clientName: "أحمد محمد الحسني",
        fromCity: "الدار البيضاء",
        toCity: "مراكش",
        fromAddress: "حي المعاريف، شارع محمد الخامس",
        toAddress: "حي جليز، شارع محمد السادس",
        status: "pending",
        priority: "urgent",
        deliveryType: "immediate",
        createdAt: "2025-01-22",
        weight: 1.2,
        dimensions: { length: 25, width: 15, height: 10 },
        value: 80,
        fragile: true,
        requiresSignature: false,
        paymentStatus: "pending"
      }
    ]

    const mockStorageZones: StorageZone[] = [
      {
        id: "1",
        name: "منطقة التخزين أ - الدار البيضاء",
        capacity: 1000,
        currentOccupancy: 245,
        location: "الدار البيضاء - المنطقة الصناعية",
        temperature: "ambient",
        packages: ["1"]
      },
      {
        id: "2",
        name: "منطقة التخزين ب - الرباط",
        capacity: 800,
        currentOccupancy: 156,
        location: "الرباط - المنطقة اللوجستية",
        temperature: "refrigerated",
        packages: []
      }
    ]

    const mockDeliveries: Delivery[] = [
      {
        id: "1",
        driverId: "3",
        driverName: "يوسف بن علي السائق",
        packages: ["2"],
        route: ["الدار البيضاء", "مراكش"],
        estimatedTime: "3 ساعات",
        status: "planned",
        startTime: "09:00"
      }
    ]

    setUsers(mockUsers)
    setPackages(mockPackages)
    setStorageZones(mockStorageZones)
    setDeliveries(mockDeliveries)
  }

  // User management functions
  const handleApproveUser = async (userId: string) => {
    setIsLoading(true)
    try {
      // API call would go here
      setUsers(users.map(user => 
        user.id === userId ? { ...user, status: 'active' as const } : user
      ))
      toast({
        title: "تم قبول المستخدم بنجاح",
        description: "تم تفعيل حساب المستخدم وإرسال إشعار إليه",
      })
    } catch (error) {
      toast({
        title: "خطأ في الموافقة",
        description: "حدث خطأ أثناء محاولة الموافقة على المستخدم",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleRejectUser = async () => {
    if (!selectedUser || !rejectionReason.trim()) return

    setIsLoading(true)
    try {
      // API call would go here
      setUsers(users.map(user => 
        user.id === selectedUser.id 
          ? { ...user, status: 'rejected' as const, rejectionReason }
          : user
      ))
      setShowRejectionModal(false)
      setSelectedUser(null)
      setRejectionReason("")
      toast({
        title: "تم رفض المستخدم",
        description: "تم رفض طلب التسجيل وإرسال إشعار للمستخدم",
      })
    } catch (error) {
      toast({
        title: "خطأ في الرفض",
        description: "حدث خطأ أثناء محاولة رفض المستخدم",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Package management functions
  const handleUpdatePackageStatus = async (packageId: string, newStatus: Package['status']) => {
    setIsLoading(true)
    try {
      // API call would go here
      setPackages(packages.map(pkg => 
        pkg.id === packageId ? { ...pkg, status: newStatus } : pkg
      ))
      toast({
        title: "تم تحديث حالة الطرد",
        description: `تم تغيير حالة الطرد إلى ${getStatusLabel(newStatus)}`,
      })
    } catch (error) {
      toast({
        title: "خطأ في التحديث",
        description: "حدث خطأ أثناء تحديث حالة الطرد",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleMoveToStorage = async (packageId: string, zoneId: string) => {
    setIsLoading(true)
    try {
      // API call would go here
      setPackages(packages.map(pkg => 
        pkg.id === packageId 
          ? { 
              ...pkg, 
              status: 'in_storage' as const,
              storageStartDate: new Date().toISOString().split('T')[0]
            } 
          : pkg
      ))
      
      setStorageZones(zones => zones.map(zone => 
        zone.id === zoneId 
          ? { 
              ...zone, 
              currentOccupancy: zone.currentOccupancy + 1,
              packages: [...zone.packages, packageId]
            }
          : zone
      ))

      toast({
        title: "تم نقل الطرد للتخزين",
        description: "تم نقل الطرد إلى منطقة التخزين بنجاح",
      })
    } catch (error) {
      toast({
        title: "خطأ في النقل",
        description: "حدث خطأ أثناء نقل الطرد للتخزين",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Utility functions
  const getStatusBadge = (status: string) => {
    const statusMap = {
      active: { className: "bg-green-100 text-green-800", label: "نشط" },
      pending: { className: "bg-yellow-100 text-yellow-800", label: "في الانتظار" },
      suspended: { className: "bg-red-100 text-red-800", label: "معلق" },
      rejected: { className: "bg-red-100 text-red-800", label: "مرفوض" },
      in_storage: { className: "bg-blue-100 text-blue-800", label: "في التخزين" },
      assigned: { className: "bg-purple-100 text-purple-800", label: "مُعيّن" },
      picked_up: { className: "bg-indigo-100 text-indigo-800", label: "تم الاستلام" },
      in_transit: { className: "bg-blue-100 text-blue-800", label: "قيد النقل" },
      delivered: { className: "bg-green-100 text-green-800", label: "تم التسليم" },
      cancelled: { className: "bg-red-100 text-red-800", label: "ملغي" },
      paid: { className: "bg-green-100 text-green-800", label: "مدفوع" },
      cash_on_delivery: { className: "bg-yellow-100 text-yellow-800", label: "الدفع عند التسليم" }
    }
    const statusInfo = statusMap[status as keyof typeof statusMap] || statusMap.pending
    return <Badge className={statusInfo.className}>{statusInfo.label}</Badge>
  }

  const getStatusLabel = (status: string) => {
    const labels = {
      pending: "في الانتظار",
      in_storage: "في التخزين", 
      assigned: "مُعيّن",
      picked_up: "تم الاستلام",
      in_transit: "قيد النقل",
      delivered: "تم التسليم",
      cancelled: "ملغي"
    }
    return labels[status as keyof typeof labels] || status
  }

  const getPriorityBadge = (priority: string) => {
    const priorityMap = {
      low: { className: "bg-gray-100 text-gray-800", label: "منخفضة" },
      medium: { className: "bg-yellow-100 text-yellow-800", label: "متوسطة" },
      high: { className: "bg-orange-100 text-orange-800", label: "عالية" },
      urgent: { className: "bg-red-100 text-red-800", label: "عاجلة" }
    }
    const priorityInfo = priorityMap[priority as keyof typeof priorityMap] || priorityMap.medium
    return <Badge className={priorityInfo.className}>{priorityInfo.label}</Badge>
  }

  // Filter functions
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = userFilter === "all" || user.userType === userFilter
    const matchesStatus = statusFilter === "all" || user.status === statusFilter
    return matchesSearch && matchesFilter && matchesStatus
  })

  const filteredPackages = packages.filter(pkg => {
    const matchesSearch = pkg.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pkg.clientName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = packageFilter === "all" || pkg.status === packageFilter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Shield className="h-8 w-8 text-red-600" />
              <div>
                <h1 className="text-xl font-semibold text-gray-900">لوحة تحكم الإدارة الشاملة</h1>
                <p className="text-sm text-gray-500">GateExpress Logistics</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4 mr-2" />
                الإشعارات
                <Badge className="mr-2 bg-red-500 text-white">3</Badge>
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                الإعدادات
              </Button>
              <Button variant="outline" size="sm">
                <LogOut className="h-4 w-4 mr-2" />
                تسجيل الخروج
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Real-time Stats Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="relative overflow-hidden">
            <CardContent className="flex items-center p-6">
              <Users className="h-8 w-8 text-blue-600 mr-4" />
              <div>
                <p className="text-sm font-medium text-gray-600">إجمالي المستخدمين</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalUsers}</p>
                <p className="text-xs text-gray-500">{stats.pendingUsers} في الانتظار</p>
              </div>
              <div className="absolute top-2 left-2">
                <Badge className="bg-blue-100 text-blue-800">+12%</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <CardContent className="flex items-center p-6">
              <Package className="h-8 w-8 text-green-600 mr-4" />
              <div>
                <p className="text-sm font-medium text-gray-600">إجمالي الطرود</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalPackages}</p>
                <p className="text-xs text-gray-500">{stats.inTransitPackages} قيد النقل</p>
              </div>
              <div className="absolute top-2 left-2">
                <Badge className="bg-green-100 text-green-800">+8%</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <CardContent className="flex items-center p-6">
              <Warehouse className="h-8 w-8 text-purple-600 mr-4" />
              <div>
                <p className="text-sm font-medium text-gray-600">سعة التخزين</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.round((stats.usedStorageCapacity / stats.totalStorageCapacity) * 100)}%
                </p>
                <p className="text-xs text-gray-500">{stats.inStoragePackages} طرد في التخزين</p>
              </div>
              <div className="absolute top-2 left-2">
                <Badge className="bg-purple-100 text-purple-800">
                  {stats.usedStorageCapacity}/{stats.totalStorageCapacity}
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <CardContent className="flex items-center p-6">
              <DollarSign className="h-8 w-8 text-yellow-600 mr-4" />
              <div>
                <p className="text-sm font-medium text-gray-600">الإيرادات الشهرية</p>
                <p className="text-2xl font-bold text-gray-900">{stats.monthlyRevenue.toLocaleString()} DH</p>
                <p className="text-xs text-gray-500">من رسوم التوصيل والتخزين</p>
              </div>
              <div className="absolute top-2 left-2">
                <Badge className="bg-yellow-100 text-yellow-800">+23%</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Management Tabs */}
        <Tabs defaultValue="users" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="users">إدارة المستخدمين</TabsTrigger>
            <TabsTrigger value="packages">إدارة الطرود</TabsTrigger>
            <TabsTrigger value="storage">إدارة التخزين</TabsTrigger>
            <TabsTrigger value="deliveries">جدولة التوصيل</TabsTrigger>
            <TabsTrigger value="analytics">التحليلات</TabsTrigger>
          </TabsList>

          {/* Users Management Tab */}
          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>إدارة المستخدمين</CardTitle>
                  <CardDescription>
                    موافقة ورفض طلبات التسجيل وإدارة المستخدمين النشطين
                  </CardDescription>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    تصدير
                  </Button>
                  <Button size="sm">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    تحديث
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent>
                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="البحث في المستخدمين..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pr-10"
                    />
                  </div>
                  <Select value={userFilter} onValueChange={setUserFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="نوع المستخدم" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">جميع المستخدمين</SelectItem>
                      <SelectItem value="client">العملاء فقط</SelectItem>
                      <SelectItem value="livreur">السائقين فقط</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="الحالة" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">جميع الحالات</SelectItem>
                      <SelectItem value="pending">في الانتظار</SelectItem>
                      <SelectItem value="active">نشط</SelectItem>
                      <SelectItem value="suspended">معلق</SelectItem>
                      <SelectItem value="rejected">مرفوض</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>الاسم الكامل</TableHead>
                      <TableHead>البريد الإلكتروني</TableHead>
                      <TableHead>نوع المستخدم</TableHead>
                      <TableHead>المدينة</TableHead>
                      <TableHead>تفضيل التخزين</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>تاريخ التسجيل</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">{user.fullName}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <Badge variant={user.userType === 'client' ? 'default' : 'secondary'}>
                            {user.userType === 'client' ? 'عميل' : 'سائق'}
                          </Badge>
                        </TableCell>
                        <TableCell>{user.city}</TableCell>
                        <TableCell>
                          {user.userType === 'client' && (
                            <Badge variant={user.storagePreference ? 'default' : 'outline'}>
                              {user.storagePreference ? 'يفضل التخزين' : 'توصيل فوري'}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>{getStatusBadge(user.status)}</TableCell>
                        <TableCell>{user.createdAt}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {user.status === 'pending' ? (
                              <>
                                <Button 
                                  variant="default" 
                                  size="sm"
                                  onClick={() => handleApproveUser(user.id)}
                                  disabled={isLoading}
                                  className="bg-green-600 hover:bg-green-700 text-white"
                                >
                                  <UserCheck className="h-4 w-4 mr-1" />
                                  قبول
                                </Button>
                                <Button 
                                  variant="destructive" 
                                  size="sm"
                                  onClick={() => {
                                    setSelectedUser(user)
                                    setShowRejectionModal(true)
                                  }}
                                  disabled={isLoading}
                                >
                                  <UserX className="h-4 w-4 mr-1" />
                                  رفض
                                </Button>
                              </>
                            ) : (
                              <>
                                <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Packages Management Tab */}
          <TabsContent value="packages" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>إدارة الطرود</CardTitle>
                  <CardDescription>
                    متابعة وإدارة جميع الطرود من الطلب حتى التسليم
                  </CardDescription>
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  إضافة طرد جديد
                </Button>
              </CardHeader>
              
              <CardContent>
                {/* Package Filters */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="البحث برقم التتبع أو اسم العميل..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pr-10"
                    />
                  </div>
                  <Select value={packageFilter} onValueChange={setPackageFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="حالة الطرد" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">جميع الحالات</SelectItem>
                      <SelectItem value="pending">في الانتظار</SelectItem>
                      <SelectItem value="in_storage">في التخزين</SelectItem>
                      <SelectItem value="assigned">مُعيّن</SelectItem>
                      <SelectItem value="in_transit">قيد النقل</SelectItem>
                      <SelectItem value="delivered">تم التسليم</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم التتبع</TableHead>
                      <TableHead>العميل</TableHead>
                      <TableHead>المسار</TableHead>
                      <TableHead>نوع التوصيل</TableHead>
                      <TableHead>الأولوية</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>الدفع</TableHead>
                      <TableHead>التاريخ</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPackages.map((pkg) => (
                      <TableRow key={pkg.id}>
                        <TableCell className="font-medium">{pkg.trackingNumber}</TableCell>
                        <TableCell>{pkg.clientName}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1">
                            <span className="text-sm">{pkg.fromCity}</span>
                            <span>→</span>
                            <span className="text-sm">{pkg.toCity}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={pkg.deliveryType === 'immediate' ? 'default' : 'secondary'}>
                            {pkg.deliveryType === 'immediate' ? 'فوري' : 
                             pkg.deliveryType === 'storage' ? 'تخزين' : 'مجدول'}
                          </Badge>
                        </TableCell>
                        <TableCell>{getPriorityBadge(pkg.priority)}</TableCell>
                        <TableCell>{getStatusBadge(pkg.status)}</TableCell>
                        <TableCell>{getStatusBadge(pkg.paymentStatus)}</TableCell>
                        <TableCell>{pkg.createdAt}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            {pkg.status === 'pending' && (
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => setShowStorageModal(true)}
                              >
                                <Warehouse className="h-4 w-4 mr-1" />
                                تخزين
                              </Button>
                            )}
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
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

          {/* Storage Management Tab */}
          <TabsContent value="storage" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Storage Zones Overview */}
              <Card>
                <CardHeader>
                  <CardTitle>مناطق التخزين</CardTitle>
                  <CardDescription>
                    إدارة مناطق التخزين وسعتها الحالية
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {storageZones.map((zone) => (
                    <div key={zone.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-medium">{zone.name}</h3>
                        <Badge variant={zone.temperature === 'ambient' ? 'default' : 'secondary'}>
                          {zone.temperature === 'ambient' ? 'عادي' : 
                           zone.temperature === 'refrigerated' ? 'مبرد' : 'مجمد'}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{zone.location}</p>
                      
                      {/* Capacity Bar */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>السعة المستخدمة</span>
                          <span>{zone.currentOccupancy}/{zone.capacity}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${(zone.currentOccupancy / zone.capacity) * 100}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>{Math.round((zone.currentOccupancy / zone.capacity) * 100)}% مملوء</span>
                          <span>{zone.capacity - zone.currentOccupancy} متاح</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Storage Settings */}
              <Card>
                <CardHeader>
                  <CardTitle>إعدادات التخزين</CardTitle>
                  <CardDescription>
                    تكوين خيارات التخزين والرسوم
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <label className="text-sm font-medium">تفعيل خيار التخزين المجاني</label>
                        <p className="text-xs text-gray-500">السماح للعملاء باختيار التخزين المؤقت</p>
                      </div>
                      <Switch />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium">مدة التخزين المجاني (بالأيام)</label>
                      <Input type="number" defaultValue="3" />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium">رسوم التخزين اليومية (درهم)</label>
                      <Input type="number" defaultValue="5" />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium">الحد الأقصى لمدة التخزين (أيام)</label>
                      <Input type="number" defaultValue="30" />
                    </div>
                  </div>
                  
                  <Button className="w-full">
                    حفظ الإعدادات
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Packages in Storage */}
            <Card>
              <CardHeader>
                <CardTitle>الطرود في التخزين</CardTitle>
                <CardDescription>
                  قائمة الطرود المخزنة حالياً ومدة بقائها
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم التتبع</TableHead>
                      <TableHead>العميل</TableHead>
                      <TableHead>منطقة التخزين</TableHead>
                      <TableHead>تاريخ الدخول</TableHead>
                      <TableHead>تاريخ الانتهاء</TableHead>
                      <TableHead>الرسوم المتراكمة</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {packages.filter(pkg => pkg.status === 'in_storage').map((pkg) => (
                      <TableRow key={pkg.id}>
                        <TableCell className="font-medium">{pkg.trackingNumber}</TableCell>
                        <TableCell>{pkg.clientName}</TableCell>
                        <TableCell>منطقة التخزين أ</TableCell>
                        <TableCell>{pkg.storageStartDate}</TableCell>
                        <TableCell>{pkg.storageEndDate}</TableCell>
                        <TableCell>{pkg.storageFee} DH</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleUpdatePackageStatus(pkg.id, 'assigned')}
                            >
                              <Truck className="h-4 w-4 mr-1" />
                              تجهيز للتوصيل
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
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

          {/* Delivery Scheduling Tab */}
          <TabsContent value="deliveries" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Calendar/Schedule View */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>جدولة التوصيل</CardTitle>
                  <CardDescription>
                    تنظيم وجدولة رحلات التوصيل للسائقين
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Delivery Routes Table */}
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>السائق</TableHead>
                        <TableHead>عدد الطرود</TableHead>
                        <TableHead>المسار</TableHead>
                        <TableHead>الوقت المقدر</TableHead>
                        <TableHead>الحالة</TableHead>
                        <TableHead>الإجراءات</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {deliveries.map((delivery) => (
                        <TableRow key={delivery.id}>
                          <TableCell className="font-medium">{delivery.driverName}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{delivery.packages.length} طرد</Badge>
                          </TableCell>
                          <TableCell>{delivery.route.join(' → ')}</TableCell>
                          <TableCell>{delivery.estimatedTime}</TableCell>
                          <TableCell>{getStatusBadge(delivery.status)}</TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="outline" size="sm">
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

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>إجراءات سريعة</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full" variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    إنشاء رحلة توصيل جديدة
                  </Button>
                  
                  <Button className="w-full" variant="outline">
                    <CalendarIcon2 className="h-4 w-4 mr-2" />
                    جدولة توصيل دفعي
                  </Button>
                  
                  <Button className="w-full" variant="outline">
                    <Truck className="h-4 w-4 mr-2" />
                    تحسين المسارات
                  </Button>
                  
                  <div className="pt-4 border-t">
                    <h4 className="font-medium mb-2">الإحصائيات اليومية</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>رحلات مكتملة:</span>
                        <span className="font-medium">12</span>
                      </div>
                      <div className="flex justify-between">
                        <span>قيد التنفيذ:</span>
                        <span className="font-medium text-blue-600">{stats.activeDe}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>متأخرة:</span>
                        <span className="font-medium text-red-600">2</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>تحليلات الأداء</CardTitle>
                  <CardDescription>
                    مؤشرات الأداء الرئيسية للنظام
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Mock analytics data */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">95%</div>
                      <div className="text-sm text-gray-600">معدل التسليم الناجح</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">2.5 ساعة</div>
                      <div className="text-sm text-gray-600">متوسط وقت التوصيل</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">78%</div>
                      <div className="text-sm text-gray-600">معدل استخدام التخزين</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">4.8/5</div>
                      <div className="text-sm text-gray-600">تقييم العملاء</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>التوصيات الذكية</CardTitle>
                  <CardDescription>
                    توصيات لتحسين العمليات
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                    <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">تحسين المسارات</p>
                      <p className="text-xs text-gray-600">يمكن توفير 20% من وقت التوصيل بتحسين مسارات الرحلات</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">زيادة استخدام التخزين</p>
                      <p className="text-xs text-gray-600">تشجيع المزيد من العملاء على استخدام خيار التخزين</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg">
                    <Clock className="h-5 w-5 text-yellow-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">تحديث أسعار التخزين</p>
                      <p className="text-xs text-gray-600">مراجعة أسعار التخزين بناءً على الطلب الحالي</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Modals */}
      {/* User Rejection Modal */}
      <Dialog open={showRejectionModal} onOpenChange={setShowRejectionModal}>
        <DialogContent className="sm:max-w-[425px]" dir="rtl">
          <DialogHeader>
            <DialogTitle>رفض طلب التسجيل</DialogTitle>
            <DialogDescription>
              هل أنت متأكد من رفض طلب تسجيل {selectedUser?.fullName}؟ يرجى إدخال سبب الرفض.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <label htmlFor="rejection-reason" className="text-sm font-medium">
                سبب الرفض <span className="text-red-500">*</span>
              </label>
              <Textarea
                id="rejection-reason"
                placeholder="أدخل سبب رفض هذا الطلب..."
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                className="min-h-[100px]"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowRejectionModal(false)
                setSelectedUser(null)
                setRejectionReason("")
              }}
              disabled={isLoading}
            >
              إلغاء
            </Button>
            <Button
              variant="destructive"
              onClick={handleRejectUser}
              disabled={isLoading || !rejectionReason.trim()}
            >
              {isLoading ? "جاري الرفض..." : "رفض الطلب"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Storage Assignment Modal */}
      <Dialog open={showStorageModal} onOpenChange={setShowStorageModal}>
        <DialogContent className="sm:max-w-[500px]" dir="rtl">
          <DialogHeader>
            <DialogTitle>نقل الطرد للتخزين</DialogTitle>
            <DialogDescription>
              اختر منطقة التخزين المناسبة لهذا الطرد
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-4">
              {storageZones.map((zone) => (
                <div 
                  key={zone.id} 
                  className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                  onClick={() => setSelectedZone(zone)}
                >
                  <div>
                    <p className="font-medium">{zone.name}</p>
                    <p className="text-sm text-gray-600">{zone.location}</p>
                    <p className="text-xs text-gray-500">
                      {zone.currentOccupancy}/{zone.capacity} مستخدم
                    </p>
                  </div>
                  <Badge variant={zone.temperature === 'ambient' ? 'default' : 'secondary'}>
                    {zone.temperature === 'ambient' ? 'عادي' : 'مبرد'}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowStorageModal(false)}
            >
              إلغاء
            </Button>
            <Button
              onClick={() => {
                if (selectedZone && selectedPackage) {
                  handleMoveToStorage(selectedPackage.id, selectedZone.id)
                  setShowStorageModal(false)
                }
              }}
              disabled={!selectedZone}
            >
              نقل للتخزين
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Toaster />
    </div>
  )
}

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
  Shield
} from "lucide-react"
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
}

interface Package {
  id: string
  trackingNumber: string
  clientName: string
  livreurName?: string
  fromCity: string
  toCity: string
  status: 'pending' | 'in_transit' | 'delivered' | 'cancelled'
  createdAt: string
  weight: number
  value: number
}

interface AdminDashboardProps {
  params: Promise<{
    locale: string
  }>
}

export default function AdminDashboard({ params }: AdminDashboardProps) {
  const [dict, setDict] = useState(dictionaries.en)
  const [locale, setLocale] = useState('en')
  const [isRTL, setIsRTL] = useState(false)
  const [users, setUsers] = useState<User[]>([])
  const [packages, setPackages] = useState<Package[]>([])
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalClients: 0,
    totalLivreurs: 0,
    totalPackages: 0,
    pendingPackages: 0,
    deliveredPackages: 0,
    monthlyRevenue: 0,
    pendingUsers: 0
  })
  const [searchTerm, setSearchTerm] = useState("")
  const [userFilter, setUserFilter] = useState("all")
  const [packageFilter, setPackageFilter] = useState("all")
  const [showRejectionModal, setShowRejectionModal] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [rejectionReason, setRejectionReason] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  useEffect(() => {
    params.then(({ locale: paramLocale }) => {
      setLocale(paramLocale)
      setIsRTL(paramLocale === 'ar')
      const selectedDict = dictionaries[paramLocale as keyof typeof dictionaries] || dictionaries.en
      setDict(selectedDict)
    })
  }, [params])

  useEffect(() => {
    loadDashboardData()
  }, [])

  const handleLogout = () => {
    document.cookie = 'auth_token=; path=/; max-age=0'
    document.cookie = 'user_role=; path=/; max-age=0'
    router.push(`/${locale}/signin`)
  }

  const loadDashboardData = async () => {
    // Mock data - in real app, these would be API calls
    const mockUsers: User[] = [
      {
        id: "1",
        fullName: "أحمد محمد",
        email: "ahmed@example.com",
        phone: "+212 6XX XXX XXX",
        userType: "client",
        status: "active",
        createdAt: "2025-01-15",
        city: "الدار البيضاء"
      },
      {
        id: "2",
        fullName: "فاطمة العلوي",
        email: "fatima@example.com",
        phone: "+212 6XX XXX XXX",
        userType: "client",
        status: "active",
        createdAt: "2025-01-18",
        city: "الرباط"
      },
      {
        id: "3",
        fullName: "يوسف السائق",
        email: "youssef@example.com",
        phone: "+212 6XX XXX XXX",
        userType: "livreur",
        status: "pending",
        createdAt: "2025-01-20",
        city: "فاس"
      },
      {
        id: "4",
        fullName: "سارة الكريم",
        email: "sara@example.com", 
        phone: "+212 6XX XXX XXX",
        userType: "client",
        status: "pending",
        createdAt: "2025-01-21",
        city: "مراكش"
      },
      {
        id: "5",
        fullName: "محمد السائق",
        email: "mohamed.driver@example.com",
        phone: "+212 6XX XXX XXX", 
        userType: "livreur",
        status: "pending",
        createdAt: "2025-01-22",
        city: "أكادير"
      },
      {
        id: "6",
        fullName: "نادية المرفوضة",
        email: "nadia@example.com",
        phone: "+212 6XX XXX XXX",
        userType: "client", 
        status: "rejected",
        createdAt: "2025-01-19",
        city: "طنجة",
        rejectionReason: "وثائق غير مكتملة"
      }
    ]

    const mockPackages: Package[] = [
      {
        id: "1",
        trackingNumber: "PKG001",
        clientName: "أحمد محمد",
        livreurName: "يوسف السائق",
        fromCity: "الدار البيضاء",
        toCity: "الرباط",
        status: "in_transit",
        createdAt: "2025-01-22",
        weight: 2.5,
        value: 150
      },
      {
        id: "2",
        trackingNumber: "PKG002",
        clientName: "فاطمة العلوي",
        fromCity: "الرباط",
        toCity: "فاس",
        status: "pending",
        createdAt: "2025-01-22",
        weight: 1.2,
        value: 80
      }
    ]

    setUsers(mockUsers)
    setPackages(mockPackages)
    
    // Calculate stats
    setStats({
      totalUsers: mockUsers.length,
      totalClients: mockUsers.filter(u => u.userType === 'client').length,
      totalLivreurs: mockUsers.filter(u => u.userType === 'livreur').length,
      totalPackages: mockPackages.length,
      pendingPackages: mockPackages.filter(p => p.status === 'pending').length,
      deliveredPackages: mockPackages.filter(p => p.status === 'delivered').length,
      monthlyRevenue: 2840,
      pendingUsers: mockUsers.filter(u => u.status === 'pending').length
    })
  }

  const getStatusBadge = (status: string) => {
    const statusMap = {
      active: { className: "bg-green-100 text-green-800", label: "نشط" },
      pending: { className: "bg-yellow-100 text-yellow-800", label: "في الانتظار" },
      suspended: { className: "bg-red-100 text-red-800", label: "معلق" },
      rejected: { className: "bg-red-100 text-red-800", label: "مرفوض" },
      in_transit: { className: "bg-blue-100 text-blue-800", label: "قيد النقل" },
      delivered: { className: "bg-green-100 text-green-800", label: "تم التسليم" },
      cancelled: { className: "bg-red-100 text-red-800", label: "ملغي" }
    }
    const statusInfo = statusMap[status as keyof typeof statusMap] || statusMap.pending
    return <Badge className={statusInfo.className}>{statusInfo.label}</Badge>
  }

  const handleApproveUser = async (userId: string) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/admin/users', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          action: 'approve'
        })
      })

      if (response.ok) {
        // Update local state
        setUsers(users.map(user => 
          user.id === userId 
            ? { ...user, status: 'active' as const }
            : user
        ))
        
        // Update stats
        setStats(prev => ({
          ...prev,
          pendingUsers: prev.pendingUsers - 1
        }))

        toast({
          title: "تم قبول المستخدم بنجاح",
          description: "تم تفعيل حساب المستخدم وإرسال إشعار إليه",
        })
      } else {
        throw new Error('Failed to approve user')
      }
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
    if (!selectedUser || !rejectionReason.trim()) {
      toast({
        title: "خطأ في البيانات",
        description: "يرجى إدخال سبب الرفض",
        variant: "destructive"
      })
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/admin/users', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: selectedUser.id,
          action: 'reject',
          rejectionReason
        })
      })

      if (response.ok) {
        // Update local state
        setUsers(users.map(user => 
          user.id === selectedUser.id 
            ? { ...user, status: 'rejected' as const, rejectionReason }
            : user
        ))
        
        // Update stats
        setStats(prev => ({
          ...prev,
          pendingUsers: prev.pendingUsers - 1
        }))

        // Close modal and reset state
        setShowRejectionModal(false)
        setSelectedUser(null)
        setRejectionReason("")

        toast({
          title: "تم رفض المستخدم",
          description: "تم رفض طلب التسجيل وإرسال إشعار للمستخدم",
        })
      } else {
        throw new Error('Failed to reject user')
      }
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

  const openRejectModal = (user: User) => {
    setSelectedUser(user)
    setShowRejectionModal(true)
    setRejectionReason("")
  }

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = userFilter === "all" || user.userType === userFilter
    return matchesSearch && matchesFilter
  })

  const filteredPackages = packages.filter(pkg => {
    const matchesSearch = pkg.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pkg.clientName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = packageFilter === "all" || pkg.status === packageFilter
    return matchesSearch && matchesFilter
  })

  const statsCards = [
    { title: "إجمالي المستخدمين", value: stats.totalUsers, icon: Users, color: "text-blue-600" },
    { title: "العملاء", value: stats.totalClients, icon: UserCheck, color: "text-green-600" },
    { title: "السائقين", value: stats.totalLivreurs, icon: Truck, color: "text-yellow-600" },
    { title: "طلبات في الانتظار", value: stats.pendingUsers, icon: Users, color: "text-orange-600" },
    { title: "إجمالي الطرود", value: stats.totalPackages, icon: Package, color: "text-purple-600" },
    { title: "طرود في الانتظار", value: stats.pendingPackages, icon: Package, color: "text-orange-600" },
    { title: "طرود مُسلمة", value: stats.deliveredPackages, icon: Package, color: "text-green-600" },
    { title: "الإيرادات الشهرية", value: `${stats.monthlyRevenue} DH`, icon: TrendingUp, color: "text-blue-600" }
  ]

  return (
    <div className="min-h-screen bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Shield className="h-8 w-8 text-red-600" />
              <div>
                <h1 className="text-xl font-semibold text-gray-900">لوحة تحكم الإدارة</h1>
                <p className="text-sm text-gray-500">أهلاً بك، المدير</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                الإعدادات
              </Button>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                تسجيل الخروج
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">مرحباً بك في لوحة تحكم الإدارة</h2>
          <p className="text-gray-600">إدارة المستخدمين والطرود ومراقبة النظام</p>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statsCards.slice(0, 4).map((stat, index) => (
            <Card key={index}>
              <CardContent className="flex items-center p-6">
                <stat.icon className={`h-8 w-8 ${stat.color} mr-4`} />
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {statsCards.slice(4).map((stat, index) => (
            <Card key={index}>
              <CardContent className="flex items-center p-6">
                <stat.icon className={`h-8 w-8 ${stat.color} mr-4`} />
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Management Tabs */}
        <Tabs defaultValue="users" className="space-y-4">
          <TabsList>
            <TabsTrigger value="users">إدارة المستخدمين</TabsTrigger>
            <TabsTrigger value="packages">إدارة الطرود</TabsTrigger>
          </TabsList>

          {/* Users Management */}
          <TabsContent value="users" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>إدارة المستخدمين</CardTitle>
                <CardDescription>
                  عرض وإدارة جميع العملاء والسائقين في النظام
                </CardDescription>
                
                {/* Search and Filter */}
                <div className="flex flex-col sm:flex-row gap-4 mt-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="البحث في المستخدمين..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={userFilter} onValueChange={setUserFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="تصفية حسب النوع" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">جميع المستخدمين</SelectItem>
                      <SelectItem value="client">العملاء فقط</SelectItem>
                      <SelectItem value="livreur">السائقين فقط</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>الاسم الكامل</TableHead>
                      <TableHead>البريد الإلكتروني</TableHead>
                      <TableHead>نوع المستخدم</TableHead>
                      <TableHead>المدينة</TableHead>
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
                                  onClick={() => openRejectModal(user)}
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

          {/* Packages Management */}
          <TabsContent value="packages" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>إدارة الطرود</CardTitle>
                <CardDescription>
                  عرض وإدارة جميع الطرود في النظام
                </CardDescription>
                
                {/* Search and Filter */}
                <div className="flex flex-col sm:flex-row gap-4 mt-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="البحث في الطرود..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={packageFilter} onValueChange={setPackageFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="تصفية حسب الحالة" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">جميع الطرود</SelectItem>
                      <SelectItem value="pending">في الانتظار</SelectItem>
                      <SelectItem value="in_transit">قيد النقل</SelectItem>
                      <SelectItem value="delivered">تم التسليم</SelectItem>
                      <SelectItem value="cancelled">ملغي</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم التتبع</TableHead>
                      <TableHead>العميل</TableHead>
                      <TableHead>السائق</TableHead>
                      <TableHead>من - إلى</TableHead>
                      <TableHead>الوزن</TableHead>
                      <TableHead>القيمة</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>التاريخ</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPackages.map((pkg) => (
                      <TableRow key={pkg.id}>
                        <TableCell className="font-medium">{pkg.trackingNumber}</TableCell>
                        <TableCell>{pkg.clientName}</TableCell>
                        <TableCell>{pkg.livreurName || '-'}</TableCell>
                        <TableCell>{pkg.fromCity} → {pkg.toCity}</TableCell>
                        <TableCell>{pkg.weight} كغ</TableCell>
                        <TableCell>{pkg.value} DH</TableCell>
                        <TableCell>{getStatusBadge(pkg.status)}</TableCell>
                        <TableCell>{pkg.createdAt}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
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
        </Tabs>
      </div>

      {/* Rejection Modal */}
      <Dialog open={showRejectionModal} onOpenChange={setShowRejectionModal}>
        <DialogContent className="sm:max-w-[425px]" dir={isRTL ? 'rtl' : 'ltr'}>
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
      <Toaster />
    </div>
  )
}

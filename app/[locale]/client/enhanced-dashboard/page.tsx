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
import { Checkbox } from "@/components/ui/checkbox"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { 
  Package, 
  Plus,
  Search,
  MapPin,
  Clock,
  CreditCard,
  Truck,
  Warehouse,
  DollarSign,
  Eye,
  Download,
  Settings,
  Bell,
  User,
  LogOut,
  Calendar,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Navigation
} from "lucide-react"

// Types
interface ClientPackage {
  id: string
  trackingNumber: string
  fromAddress: string
  toAddress: string
  fromCity: string
  toCity: string
  status: 'pending' | 'in_storage' | 'assigned' | 'picked_up' | 'in_transit' | 'delivered' | 'cancelled'
  deliveryType: 'immediate' | 'storage' | 'scheduled'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  scheduledDate?: string
  storageStartDate?: string
  storageEndDate?: string
  createdAt: string
  weight: number
  dimensions: { length: number; width: number; height: number }
  value: number
  paymentStatus: 'pending' | 'paid' | 'cash_on_delivery'
  deliveryFee: number
  storageFee?: number
  estimatedDelivery?: string
}

interface ClientProfile {
  id: string
  fullName: string
  email: string
  phone: string
  city: string
  address: string
  storagePreference: boolean
  totalPackages: number
  totalSpent: number
  memberSince: string
}

export default function EnhancedClientDashboard() {
  // State management
  const [packages, setPackages] = useState<ClientPackage[]>([])
  const [profile, setProfile] = useState<ClientProfile | null>(null)
  
  // Modal states
  const [showNewPackageModal, setShowNewPackageModal] = useState(false)
  const [showStorageDetailsModal, setShowStorageDetailsModal] = useState(false)
  const [selectedStoragePackage, setSelectedStoragePackage] = useState<ClientPackage | null>(null)
  
  // Form states
  const [newPackage, setNewPackage] = useState({
    fromAddress: '',
    toAddress: '',
    fromCity: '',
    toCity: '',
    weight: '',
    length: '',
    width: '',
    height: '',
    value: '',
    deliveryType: 'immediate',
    priority: 'medium',
    scheduledDate: '',
    fragile: false,
    requiresSignature: false,
    paymentMethod: 'cash_on_delivery'
  })
  
  const [isLoading, setIsLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  
  const { toast } = useToast()

  useEffect(() => {
    loadClientData()
  }, [])

  const loadClientData = async () => {
    // Mock data - in real app, these would be API calls
    const mockProfile: ClientProfile = {
      id: "1",
      fullName: "أحمد محمد الحسني",
      email: "ahmed.hassan@email.com",
      phone: "+212612345678",
      city: "الدار البيضاء",
      address: "حي المعاريف، شارع محمد الخامس",
      storagePreference: true,
      totalPackages: 15,
      totalSpent: 2340,
      memberSince: "2024-06-15"
    }

    const mockPackages: ClientPackage[] = [
      {
        id: "1",
        trackingNumber: "PKG001",
        fromAddress: "حي المعاريف، شارع محمد الخامس",
        toAddress: "حي أكدال، شارع الأمير مولاي عبد الله",
        fromCity: "الدار البيضاء",
        toCity: "الرباط",
        status: "in_storage",
        deliveryType: "storage",
        priority: "medium",
        storageStartDate: "2025-01-20",
        storageEndDate: "2025-01-25",
        createdAt: "2025-01-20",
        weight: 2.5,
        dimensions: { length: 30, width: 20, height: 15 },
        value: 150,
        paymentStatus: "paid",
        deliveryFee: 45,
        storageFee: 25,
        estimatedDelivery: "2025-01-25"
      },
      {
        id: "2",
        trackingNumber: "PKG002",
        fromAddress: "حي المعاريف، شارع محمد الخامس",
        toAddress: "حي جليز، شارع محمد السادس",
        fromCity: "الدار البيضاء",
        toCity: "مراكش",
        status: "delivered",
        deliveryType: "immediate",
        priority: "high",
        createdAt: "2025-01-18",
        weight: 1.2,
        dimensions: { length: 25, width: 15, height: 10 },
        value: 80,
        paymentStatus: "paid",
        deliveryFee: 65,
        estimatedDelivery: "2025-01-18"
      },
      {
        id: "3",
        trackingNumber: "PKG003",
        fromAddress: "حي المعاريف، شارع محمد الخامس",
        toAddress: "حي السلام، شارع الوحدة",
        fromCity: "الدار البيضاء",
        toCity: "طنجة",
        status: "pending",
        deliveryType: "immediate",
        priority: "urgent",
        createdAt: "2025-01-22",
        weight: 0.8,
        dimensions: { length: 20, width: 10, height: 8 },
        value: 120,
        paymentStatus: "pending",
        deliveryFee: 85,
        estimatedDelivery: "2025-01-23"
      }
    ]

    setProfile(mockProfile)
    setPackages(mockPackages)
  }

  const handleCreatePackage = async () => {
    if (!newPackage.fromAddress || !newPackage.toAddress || !newPackage.weight) {
      toast({
        title: "بيانات ناقصة",
        description: "يرجى ملء جميع الحقول المطلوبة",
        variant: "destructive"
      })
      return
    }

    setIsLoading(true)
    try {
      // Calculate delivery fee based on weight, distance, and priority
      const basePrice = 30
      const weightPrice = parseFloat(newPackage.weight) * 10
      const priorityMultiplier = newPackage.priority === 'urgent' ? 1.5 : 
                               newPackage.priority === 'high' ? 1.3 : 1
      const deliveryFee = Math.round((basePrice + weightPrice) * priorityMultiplier)

      const newPkg: ClientPackage = {
        id: Date.now().toString(),
        trackingNumber: `PKG${Date.now().toString().slice(-6)}`,
        fromAddress: newPackage.fromAddress,
        toAddress: newPackage.toAddress,
        fromCity: newPackage.fromCity,
        toCity: newPackage.toCity,
        status: 'pending',
        deliveryType: newPackage.deliveryType as any,
        priority: newPackage.priority as any,
        scheduledDate: newPackage.scheduledDate || undefined,
        createdAt: new Date().toISOString().split('T')[0],
        weight: parseFloat(newPackage.weight),
        dimensions: {
          length: parseFloat(newPackage.length) || 0,
          width: parseFloat(newPackage.width) || 0,
          height: parseFloat(newPackage.height) || 0
        },
        value: parseFloat(newPackage.value) || 0,
        paymentStatus: newPackage.paymentMethod === 'online' ? 'paid' : 'cash_on_delivery',
        deliveryFee,
        estimatedDelivery: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      }

      setPackages([newPkg, ...packages])
      setShowNewPackageModal(false)
      
      // Reset form
      setNewPackage({
        fromAddress: '',
        toAddress: '',
        fromCity: '',
        toCity: '',
        weight: '',
        length: '',
        width: '',
        height: '',
        value: '',
        deliveryType: 'immediate',
        priority: 'medium',
        scheduledDate: '',
        fragile: false,
        requiresSignature: false,
        paymentMethod: 'cash_on_delivery'
      })

      toast({
        title: "تم إنشاء الطرد بنجاح",
        description: `رقم التتبع: ${newPkg.trackingNumber}`,
      })
    } catch (error) {
      toast({
        title: "خطأ في إنشاء الطرد",
        description: "حدث خطأ أثناء إنشاء طلب التوصيل",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleOptForStorage = async (packageId: string) => {
    setIsLoading(true)
    try {
      setPackages(packages.map(pkg => 
        pkg.id === packageId 
          ? { 
              ...pkg, 
              deliveryType: 'storage',
              status: 'in_storage',
              storageStartDate: new Date().toISOString().split('T')[0],
              storageEndDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
              storageFee: 25
            }
          : pkg
      ))

      toast({
        title: "تم اختيار التخزين",
        description: "سيتم تخزين طردك مجاناً لمدة 3 أيام",
      })
    } catch (error) {
      toast({
        title: "خطأ في التخزين",
        description: "حدث خطأ أثناء طلب التخزين",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    const statusMap = {
      pending: { className: "bg-yellow-100 text-yellow-800", label: "في الانتظار" },
      in_storage: { className: "bg-blue-100 text-blue-800", label: "في التخزين" },
      assigned: { className: "bg-purple-100 text-purple-800", label: "مُعيّن للسائق" },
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

  const filteredPackages = packages.filter(pkg => {
    const matchesSearch = pkg.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pkg.toCity.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || pkg.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const stats = {
    totalPackages: packages.length,
    pendingPackages: packages.filter(p => p.status === 'pending').length,
    inStoragePackages: packages.filter(p => p.status === 'in_storage').length,
    inTransitPackages: packages.filter(p => p.status === 'in_transit').length,
    deliveredPackages: packages.filter(p => p.status === 'delivered').length,
    totalSpent: packages.reduce((acc, pkg) => acc + pkg.deliveryFee + (pkg.storageFee || 0), 0),
    savings: packages.filter(p => p.deliveryType === 'storage').length * 15 // Estimated savings
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Package className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-xl font-semibold text-gray-900">لوحة تحكم العميل المحسنة</h1>
                <p className="text-sm text-gray-500">أهلاً بك، {profile?.fullName}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4 mr-2" />
                الإشعارات
                <Badge className="mr-2 bg-red-500 text-white">2</Badge>
              </Button>
              <Button variant="outline" size="sm">
                <User className="h-4 w-4 mr-2" />
                الملف الشخصي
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
        {/* Smart Storage Banner */}
        {profile?.storagePreference && (
          <Card className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Warehouse className="h-8 w-8 text-blue-600" />
                  <div>
                    <h3 className="font-semibold text-blue-900">نظام التخزين الذكي نشط 🚀</h3>
                    <p className="text-blue-700 text-sm">
                      وفر تكاليف التوصيل باختيار التخزين المؤقت - تخزين مجاني لمدة 3 أيام!
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-900">{stats.inStoragePackages}</div>
                    <div className="text-xs text-blue-600">في التخزين</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{stats.savings} DH</div>
                    <div className="text-xs text-green-600">توفير متوقع</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="flex items-center p-6">
              <Package className="h-8 w-8 text-blue-600 mr-4" />
              <div>
                <p className="text-sm font-medium text-gray-600">إجمالي الطرود</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalPackages}</p>
                <p className="text-xs text-gray-500">{stats.pendingPackages} في الانتظار</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center p-6">
              <Warehouse className="h-8 w-8 text-purple-600 mr-4" />
              <div>
                <p className="text-sm font-medium text-gray-600">في التخزين</p>
                <p className="text-2xl font-bold text-gray-900">{stats.inStoragePackages}</p>
                <p className="text-xs text-gray-500">توفير ذكي</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center p-6">
              <Truck className="h-8 w-8 text-indigo-600 mr-4" />
              <div>
                <p className="text-sm font-medium text-gray-600">قيد النقل</p>
                <p className="text-2xl font-bold text-gray-900">{stats.inTransitPackages}</p>
                <p className="text-xs text-gray-500">في الطريق</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center p-6">
              <DollarSign className="h-8 w-8 text-green-600 mr-4" />
              <div>
                <p className="text-sm font-medium text-gray-600">إجمالي الإنفاق</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalSpent} DH</p>
                <p className="text-xs text-green-600">وفرت {stats.savings} DH</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Tabs */}
        <Tabs defaultValue="packages" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="packages">طرودي</TabsTrigger>
            <TabsTrigger value="storage">التخزين الذكي</TabsTrigger>
            <TabsTrigger value="tracking">التتبع المباشر</TabsTrigger>
            <TabsTrigger value="settings">الإعدادات</TabsTrigger>
          </TabsList>

          {/* Packages Tab */}
          <TabsContent value="packages" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>إدارة الطرود</CardTitle>
                  <CardDescription>
                    تتبع وإدارة جميع طرودك من مكان واحد
                  </CardDescription>
                </div>
                <Button onClick={() => setShowNewPackageModal(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  طرد جديد
                </Button>
              </CardHeader>
              
              <CardContent>
                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="البحث برقم التتبع أو المدينة..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pr-10"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="حالة الطرد" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">جميع الحالات</SelectItem>
                      <SelectItem value="pending">في الانتظار</SelectItem>
                      <SelectItem value="in_storage">في التخزين</SelectItem>
                      <SelectItem value="in_transit">قيد النقل</SelectItem>
                      <SelectItem value="delivered">تم التسليم</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="sm">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    تحديث
                  </Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم التتبع</TableHead>
                      <TableHead>المسار</TableHead>
                      <TableHead>نوع التوصيل</TableHead>
                      <TableHead>الأولوية</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>التكلفة</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPackages.map((pkg) => (
                      <TableRow key={pkg.id}>
                        <TableCell className="font-medium">
                          <div>
                            <span>{pkg.trackingNumber}</span>
                            <p className="text-xs text-gray-500">{pkg.createdAt}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center space-x-1 text-sm">
                              <MapPin className="h-3 w-3 text-gray-400" />
                              <span>{pkg.fromCity}</span>
                              <Navigation className="h-3 w-3 text-blue-500" />
                              <span>{pkg.toCity}</span>
                            </div>
                            {pkg.estimatedDelivery && (
                              <div className="flex items-center space-x-1 text-xs text-gray-500">
                                <Clock className="h-3 w-3" />
                                <span>متوقع: {pkg.estimatedDelivery}</span>
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={pkg.deliveryType === 'immediate' ? 'default' : 'secondary'}
                            className={pkg.deliveryType === 'storage' ? 'bg-blue-100 text-blue-800' : ''}
                          >
                            {pkg.deliveryType === 'immediate' ? 'فوري' : 
                             pkg.deliveryType === 'storage' ? 'تخزين ذكي' : 'مجدول'}
                          </Badge>
                        </TableCell>
                        <TableCell>{getPriorityBadge(pkg.priority)}</TableCell>
                        <TableCell>{getStatusBadge(pkg.status)}</TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <span className="font-medium">{pkg.deliveryFee} DH</span>
                            {pkg.storageFee && (
                              <p className="text-xs text-blue-600">تخزين: +{pkg.storageFee} DH</p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            {pkg.status === 'pending' && pkg.deliveryType === 'immediate' && (
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleOptForStorage(pkg.id)}
                                className="text-blue-600 border-blue-200 hover:bg-blue-50"
                              >
                                <Warehouse className="h-4 w-4 mr-1" />
                                تخزين ذكي
                              </Button>
                            )}
                            {pkg.status === 'in_storage' && (
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => {
                                  setSelectedStoragePackage(pkg)
                                  setShowStorageDetailsModal(true)
                                }}
                              >
                                <Clock className="h-4 w-4 mr-1" />
                                تفاصيل
                              </Button>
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

          {/* Smart Storage Tab */}
          <TabsContent value="storage" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Storage Benefits */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Warehouse className="h-5 w-5 text-blue-600" />
                    <span>مزايا التخزين الذكي</span>
                  </CardTitle>
                  <CardDescription>
                    كيف يمكن للتخزين الذكي توفير المال والوقت
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">3 أيام</div>
                      <div className="text-sm text-gray-600">تخزين مجاني</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">40%</div>
                      <div className="text-sm text-gray-600">توفير متوسط</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">تجميع عدة طرود في رحلة واحدة</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">مرونة في اختيار وقت التوصيل</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">تقليل البصمة الكربونية</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">أولوية في التوصيل الدفعي</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Current Stored Packages */}
              <Card>
                <CardHeader>
                  <CardTitle>طرودك المخزنة</CardTitle>
                  <CardDescription>
                    الطرود المخزنة حالياً ومواعيد انتهائها
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {packages.filter(p => p.status === 'in_storage').length > 0 ? (
                    <div className="space-y-4">
                      {packages.filter(p => p.status === 'in_storage').map((pkg) => (
                        <div key={pkg.id} className="border rounded-lg p-4 bg-blue-50">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <p className="font-medium text-blue-900">{pkg.trackingNumber}</p>
                              <p className="text-sm text-blue-700">{pkg.fromCity} → {pkg.toCity}</p>
                            </div>
                            <Badge className="bg-blue-100 text-blue-800">
                              {Math.ceil((new Date(pkg.storageEndDate!).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} أيام متبقية
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                            <div>
                              <span className="text-gray-500">بداية التخزين:</span>
                              <p className="font-medium">{pkg.storageStartDate}</p>
                            </div>
                            <div>
                              <span className="text-gray-500">انتهاء المجاني:</span>
                              <p className="font-medium">{pkg.storageEndDate}</p>
                            </div>
                          </div>
                          
                          <div className="flex space-x-2">
                            <Button size="sm" className="flex-1">
                              <Truck className="h-4 w-4 mr-2" />
                              طلب التوصيل
                            </Button>
                            <Button variant="outline" size="sm">
                              <Calendar className="h-4 w-4 mr-2" />
                              جدولة
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Warehouse className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 mb-2">لا توجد طرود في التخزين</p>
                      <p className="text-xs text-gray-400">اختر "تخزين ذكي" عند إنشاء طرد جديد لتوفير التكاليف</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Storage Analytics */}
            <Card>
              <CardHeader>
                <CardTitle>إحصائيات التوفير</CardTitle>
                <CardDescription>تحليل توفيرك من استخدام التخزين الذكي</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-6 bg-green-50 rounded-lg">
                    <div className="text-3xl font-bold text-green-600 mb-2">{stats.savings} DH</div>
                    <div className="text-sm text-green-700">إجمالي التوفير</div>
                    <div className="text-xs text-green-600 mt-1">هذا الشهر</div>
                  </div>
                  <div className="text-center p-6 bg-blue-50 rounded-lg">
                    <div className="text-3xl font-bold text-blue-600 mb-2">{packages.filter(p => p.deliveryType === 'storage').length}</div>
                    <div className="text-sm text-blue-700">طرود ذكية</div>
                    <div className="text-xs text-blue-600 mt-1">استخدمت التخزين</div>
                  </div>
                  <div className="text-center p-6 bg-purple-50 rounded-lg">
                    <div className="text-3xl font-bold text-purple-600 mb-2">85%</div>
                    <div className="text-sm text-purple-700">معدل الرضا</div>
                    <div className="text-xs text-purple-600 mt-1">عن الخدمة</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Real-time Tracking Tab */}
          <TabsContent value="tracking" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>التتبع المباشر</CardTitle>
                <CardDescription>تتبع طرودك في الوقت الفعلي</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {packages.filter(p => ['in_transit', 'assigned', 'picked_up'].includes(p.status)).map((pkg) => (
                    <div key={pkg.id} className="border rounded-lg p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-medium text-lg">{pkg.trackingNumber}</h3>
                          <p className="text-gray-600">{pkg.fromCity} → {pkg.toCity}</p>
                        </div>
                        {getStatusBadge(pkg.status)}
                      </div>
                      
                      {/* Progress Timeline */}
                      <div className="relative">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex flex-col items-center">
                            <div className="w-4 h-4 bg-green-500 rounded-full mb-2"></div>
                            <span className="text-xs text-center">تم الاستلام</span>
                          </div>
                          <div className="flex-1 h-0.5 bg-gray-200 mx-4">
                            <div className="h-full bg-green-500 w-1/3"></div>
                          </div>
                          <div className="flex flex-col items-center">
                            <div className="w-4 h-4 bg-blue-500 rounded-full mb-2"></div>
                            <span className="text-xs text-center">قيد النقل</span>
                          </div>
                          <div className="flex-1 h-0.5 bg-gray-200 mx-4"></div>
                          <div className="flex flex-col items-center">
                            <div className="w-4 h-4 bg-gray-300 rounded-full mb-2"></div>
                            <span className="text-xs text-center">تم التسليم</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <Truck className="h-4 w-4 text-blue-600" />
                          <span className="text-sm font-medium">آخر تحديث</span>
                        </div>
                        <p className="text-sm text-gray-700">الطرد في طريقه إلى {pkg.toCity} - وصول متوقع خلال 3 ساعات</p>
                        <p className="text-xs text-gray-500 mt-1">منذ 45 دقيقة</p>
                      </div>
                    </div>
                  ))}
                  
                  {packages.filter(p => ['in_transit', 'assigned', 'picked_up'].includes(p.status)).length === 0 && (
                    <div className="text-center py-12">
                      <Navigation className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">لا توجد طرود قيد النقل حالياً</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>إعدادات الحساب</CardTitle>
                <CardDescription>
                  إدارة معلوماتك الشخصية وتفضيلاتك
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">الاسم الكامل</label>
                      <Input defaultValue={profile?.fullName} />
                    </div>
                    <div>
                      <label className="text-sm font-medium">البريد الإلكتروني</label>
                      <Input defaultValue={profile?.email} />
                    </div>
                    <div>
                      <label className="text-sm font-medium">رقم الهاتف</label>
                      <Input defaultValue={profile?.phone} />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">المدينة</label>
                      <Input defaultValue={profile?.city} />
                    </div>
                    <div>
                      <label className="text-sm font-medium">العنوان</label>
                      <Textarea defaultValue={profile?.address} />
                    </div>
                  </div>
                </div>
                
                <div className="pt-6 border-t">
                  <h3 className="font-medium mb-4">تفضيلات التخزين الذكي</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm font-medium">تفعيل التخزين التلقائي</span>
                        <p className="text-xs text-gray-500">اختيار التخزين تلقائياً للطرود غير العاجلة</p>
                      </div>
                      <Switch checked={profile?.storagePreference} />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">إشعار انتهاء التخزين المجاني</span>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">اقتراحات التوفير الذكية</span>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>

                <Button className="w-full">
                  حفظ التغييرات
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* New Package Modal */}
      <Dialog open={showNewPackageModal} onOpenChange={setShowNewPackageModal}>
        <DialogContent className="sm:max-w-[600px]" dir="rtl">
          <DialogHeader>
            <DialogTitle>إنشاء طرد جديد</DialogTitle>
            <DialogDescription>
              املأ تفاصيل الطرد - اختر "تخزين ذكي" لتوفير التكاليف
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4 max-h-96 overflow-y-auto">
            {/* Form fields remain the same as before */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">من (المدينة) *</label>
                <Select value={newPackage.fromCity} onValueChange={(value) => setNewPackage({...newPackage, fromCity: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر المدينة" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="الدار البيضاء">الدار البيضاء</SelectItem>
                    <SelectItem value="الرباط">الرباط</SelectItem>
                    <SelectItem value="فاس">فاس</SelectItem>
                    <SelectItem value="مراكش">مراكش</SelectItem>
                    <SelectItem value="طنجة">طنجة</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">إلى (المدينة) *</label>
                <Select value={newPackage.toCity} onValueChange={(value) => setNewPackage({...newPackage, toCity: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر المدينة" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="الدار البيضاء">الدار البيضاء</SelectItem>
                    <SelectItem value="الرباط">الرباط</SelectItem>
                    <SelectItem value="فاس">فاس</SelectItem>
                    <SelectItem value="مراكش">مراكش</SelectItem>
                    <SelectItem value="طنجة">طنجة</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">عنوان المرسل *</label>
              <Input
                placeholder="العنوان الكامل للاستلام"
                value={newPackage.fromAddress}
                onChange={(e) => setNewPackage({...newPackage, fromAddress: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">عنوان المستلم *</label>
              <Input
                placeholder="العنوان الكامل للتسليم"
                value={newPackage.toAddress}
                onChange={(e) => setNewPackage({...newPackage, toAddress: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">الوزن (كغ) *</label>
                <Input
                  type="number"
                  placeholder="0.0"
                  value={newPackage.weight}
                  onChange={(e) => setNewPackage({...newPackage, weight: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">القيمة (درهم)</label>
                <Input
                  type="number"
                  placeholder="0"
                  value={newPackage.value}
                  onChange={(e) => setNewPackage({...newPackage, value: e.target.value})}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">نوع التوصيل</label>
                <Select value={newPackage.deliveryType} onValueChange={(value) => setNewPackage({...newPackage, deliveryType: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="immediate">فوري</SelectItem>
                    <SelectItem value="storage">تخزين ذكي (توفير 40%)</SelectItem>
                    <SelectItem value="scheduled">مجدول</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">الأولوية</label>
                <Select value={newPackage.priority} onValueChange={(value) => setNewPackage({...newPackage, priority: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">منخفضة</SelectItem>
                    <SelectItem value="medium">متوسطة</SelectItem>
                    <SelectItem value="high">عالية</SelectItem>
                    <SelectItem value="urgent">عاجلة</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowNewPackageModal(false)}
            >
              إلغاء
            </Button>
            <Button
              onClick={handleCreatePackage}
              disabled={isLoading}
            >
              {isLoading ? "جاري الإنشاء..." : "إنشاء الطرد"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Storage Details Modal */}
      <Dialog open={showStorageDetailsModal} onOpenChange={setShowStorageDetailsModal}>
        <DialogContent className="sm:max-w-[500px]" dir="rtl">
          <DialogHeader>
            <DialogTitle>تفاصيل التخزين الذكي</DialogTitle>
            <DialogDescription>
              معلومات تفصيلية عن طردك المخزن
            </DialogDescription>
          </DialogHeader>
          {selectedStoragePackage && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">رقم التتبع</label>
                  <p className="font-medium">{selectedStoragePackage.trackingNumber}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">تاريخ التخزين</label>
                  <p className="font-medium">{selectedStoragePackage.storageStartDate}</p>
                </div>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">حالة التخزين</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>الأيام المتبقية مجاناً:</span>
                    <span className="font-medium text-blue-600">
                      {Math.ceil((new Date(selectedStoragePackage.storageEndDate!).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} أيام
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>الرسوم المتراكمة:</span>
                    <span className="font-medium">{selectedStoragePackage.storageFee} DH</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <Button className="w-full">
                  <Truck className="h-4 w-4 mr-2" />
                  طلب التوصيل الآن
                </Button>
                <Button variant="outline" className="w-full">
                  <Calendar className="h-4 w-4 mr-2" />
                  جدولة التوصيل
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Toaster />
    </div>
  )
}

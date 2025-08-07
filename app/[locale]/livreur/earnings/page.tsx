'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import Link from 'next/link'
import { 
  DollarSign,
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Calendar,
  Download,
  BarChart3,
  PieChart,
  Target,
  Award,
  Clock,
  Package
} from 'lucide-react'
import { getDictionary } from '../dictionaries'

interface LivreurEarningsPageProps {
  params: {
    locale: string
  }
}

export default function LivreurEarningsPage({ params: { locale } }: LivreurEarningsPageProps) {
  const { toast } = useToast()
  const [dict, setDict] = useState<any>(null)
  const [selectedPeriod, setSelectedPeriod] = useState('month')

  // Earnings data
  const [earningsData] = useState({
    // Current totals
    totalBalance: 28450,
    availableBalance: 2340,
    pendingBalance: 890,
    
    // Today's earnings
    todayEarnings: 540,
    todayDeliveries: 18,
    avgPerDelivery: 30,
    
    // This week
    weekEarnings: 2100,
    weekDeliveries: 67,
    weekGrowth: 12.5,
    
    // This month
    monthEarnings: 3200,
    monthDeliveries: 156,
    monthGrowth: 8.3,
    
    // Yearly stats
    yearEarnings: 32400,
    yearDeliveries: 1890,
    
    // Daily breakdown (last 7 days)
    dailyEarnings: [
      { day: 'الأحد', earnings: 320, deliveries: 12 },
      { day: 'الاثنين', earnings: 450, deliveries: 18 },
      { day: 'الثلاثاء', earnings: 280, deliveries: 10 },
      { day: 'الأربعاء', earnings: 380, deliveries: 15 },
      { day: 'الخميس', earnings: 520, deliveries: 21 },
      { day: 'الجمعة', earnings: 610, deliveries: 24 },
      { day: 'السبت', earnings: 540, deliveries: 18 },
    ],
    
    // Monthly breakdown (last 6 months)
    monthlyEarnings: [
      { month: 'أغسطس', earnings: 3200, deliveries: 156, tips: 320 },
      { month: 'يوليو', earnings: 2950, deliveries: 142, tips: 295 },
      { month: 'يونيو', earnings: 3100, deliveries: 151, tips: 310 },
      { month: 'مايو', earnings: 2800, deliveries: 138, tips: 280 },
      { month: 'أبريل', earnings: 3050, deliveries: 149, tips: 305 },
      { month: 'مارس', earnings: 2700, deliveries: 132, tips: 270 },
    ],
    
    // Categories breakdown
    categoriesEarnings: [
      { category: 'طلبات عادية', earnings: 2400, percentage: 75 },
      { category: 'طلبات عاجلة', earnings: 640, percentage: 20 },
      { category: 'مكافآت', earnings: 160, percentage: 5 },
    ],
    
    // Time slots performance
    timeSlots: [
      { time: '08:00 - 12:00', earnings: 890, deliveries: 28 },
      { time: '12:00 - 16:00', earnings: 1240, deliveries: 38 },
      { time: '16:00 - 20:00', earnings: 1070, deliveries: 32 },
    ],
    
    // Recent transactions
    recentTransactions: [
      { id: 'TXN001', date: '2024-08-06', amount: 45, type: 'delivery', description: 'تسليمة - الدار البيضاء إلى الرباط' },
      { id: 'TXN002', date: '2024-08-06', amount: 35, type: 'delivery', description: 'تسليمة - سلا إلى تمارة' },
      { id: 'TXN003', date: '2024-08-06', amount: 25, type: 'delivery', description: 'تسليمة - المحيط إلى أكدال' },
      { id: 'TXN004', date: '2024-08-06', amount: 50, type: 'bonus', description: 'مكافأة تحقيق الهدف اليومي' },
      { id: 'TXN005', date: '2024-08-05', amount: 200, type: 'payout', description: 'سحب أرباح' },
    ],
    
    // Goals and achievements
    monthlyGoal: 4000,
    currentProgress: 3200,
    bonusEarned: 160,
    streakDays: 15
  })

  const isRTL = locale === 'ar'

  useEffect(() => {
    const selectedDict = dictionaries[locale as keyof typeof dictionaries] || dictionaries.en
    setDict(selectedDict)
  }, [locale])

  const handleDownloadReport = () => {
    toast({
      title: "تم تحميل التقرير",
      description: "تم تحميل تقرير الأرباح بنجاح",
    })
  }

  const progressPercentage = (earningsData.currentProgress / earningsData.monthlyGoal) * 100

  if (!dict) {
    return <div className="flex items-center justify-center min-h-screen">جاري التحميل...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href={`/${locale}/livreur/dashboard`}>
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  العودة للوحة التحكم
                </Button>
              </Link>
              <Separator orientation="vertical" className="h-6" />
              <DollarSign className="h-6 w-6 text-green-600" />
              <h1 className="text-xl font-semibold text-gray-900">الأرباح والإحصائيات</h1>
            </div>
            
            <Button onClick={handleDownloadReport} variant="outline">
              <Download className="h-4 w-4 mr-2" />
              تحميل التقرير
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Balance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100">الرصيد الإجمالي</p>
                  <p className="text-3xl font-bold">{earningsData.totalBalance.toLocaleString()} درهم</p>
                </div>
                <DollarSign className="h-12 w-12 text-green-200" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500">الرصيد المتاح</p>
                  <p className="text-2xl font-bold text-blue-600">{earningsData.availableBalance.toLocaleString()} درهم</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500">قيد المعالجة</p>
                  <p className="text-2xl font-bold text-orange-600">{earningsData.pendingBalance.toLocaleString()} درهم</p>
                </div>
                <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">أرباح اليوم</p>
                  <p className="text-xl font-bold text-green-600">{earningsData.todayEarnings} درهم</p>
                  <p className="text-xs text-gray-400">{earningsData.todayDeliveries} تسليمة</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">أرباح الأسبوع</p>
                  <p className="text-xl font-bold text-blue-600">{earningsData.weekEarnings} درهم</p>
                  <div className="flex items-center">
                    <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                    <p className="text-xs text-green-500">+{earningsData.weekGrowth}%</p>
                  </div>
                </div>
                <BarChart3 className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">أرباح الشهر</p>
                  <p className="text-xl font-bold text-purple-600">{earningsData.monthEarnings} درهم</p>
                  <div className="flex items-center">
                    <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                    <p className="text-xs text-green-500">+{earningsData.monthGrowth}%</p>
                  </div>
                </div>
                <Calendar className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">متوسط التسليمة</p>
                  <p className="text-xl font-bold text-orange-600">{earningsData.avgPerDelivery} درهم</p>
                  <p className="text-xs text-gray-400">لهذا الشهر</p>
                </div>
                <Package className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Monthly Goal Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    هدف الشهر
                  </div>
                  <Badge variant="secondary">
                    {Math.round(progressPercentage)}% مكتمل
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold">{earningsData.currentProgress} درهم</span>
                    <span className="text-gray-500">من {earningsData.monthlyGoal} درهم</span>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-green-600 h-3 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>باقي {earningsData.monthlyGoal - earningsData.currentProgress} درهم</span>
                    <span>من المتوقع تحقيقه في {Math.ceil((earningsData.monthlyGoal - earningsData.currentProgress) / earningsData.avgPerDelivery)} تسليمة</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Daily Performance Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  الأداء اليومي (آخر 7 أيام)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {earningsData.dailyEarnings.map((day, index) => {
                    const maxEarnings = Math.max(...earningsData.dailyEarnings.map(d => d.earnings))
                    const widthPercentage = (day.earnings / maxEarnings) * 100
                    
                    return (
                      <div key={index} className="flex items-center space-x-4">
                        <div className="w-16 text-sm text-gray-600">{day.day}</div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium">{day.earnings} درهم</span>
                            <span className="text-xs text-gray-500">{day.deliveries} تسليمة</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${widthPercentage}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Monthly Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  الأرباح الشهرية (آخر 6 أشهر)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {earningsData.monthlyEarnings.map((month, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <h4 className="font-medium">{month.month}</h4>
                        <p className="text-sm text-gray-500">{month.deliveries} تسليمة</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-600">{month.earnings.toLocaleString()} درهم</p>
                        <p className="text-xs text-gray-500">إكراميات: {month.tips} درهم</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Transactions */}
            <Card>
              <CardHeader>
                <CardTitle>آخر المعاملات</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {earningsData.recentTransactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
                          transaction.type === 'delivery' ? 'bg-blue-100' :
                          transaction.type === 'bonus' ? 'bg-green-100' : 'bg-orange-100'
                        }`}>
                          {transaction.type === 'delivery' && <Package className="h-4 w-4 text-blue-600" />}
                          {transaction.type === 'bonus' && <Award className="h-4 w-4 text-green-600" />}
                          {transaction.type === 'payout' && <DollarSign className="h-4 w-4 text-orange-600" />}
                        </div>
                        <div>
                          <p className="font-medium">{transaction.description}</p>
                          <p className="text-sm text-gray-500">{transaction.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${
                          transaction.type === 'payout' ? 'text-red-600' : 'text-green-600'
                        }`}>
                          {transaction.type === 'payout' ? '-' : '+'}{transaction.amount} درهم
                        </p>
                        <p className="text-xs text-gray-500">#{transaction.id}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Categories Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <PieChart className="h-5 w-5 mr-2" />
                  تفصيل الأرباح
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {earningsData.categoriesEarnings.map((category, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{category.category}</span>
                        <span className="text-sm text-gray-500">{category.percentage}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${category.percentage}%` }}
                        ></div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">{category.earnings} درهم</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Time Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  الأداء حسب الوقت
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {earningsData.timeSlots.map((slot, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{slot.time}</span>
                        <span className="text-green-600 font-bold">{slot.earnings} درهم</span>
                      </div>
                      <p className="text-sm text-gray-500">{slot.deliveries} تسليمة</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="h-5 w-5 mr-2" />
                  الإنجازات
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">🔥</div>
                      <div>
                        <h4 className="font-medium text-yellow-800">سلسلة العمل</h4>
                        <p className="text-sm text-yellow-600">{earningsData.streakDays} يوم متتالي</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">💰</div>
                      <div>
                        <h4 className="font-medium text-green-800">مكافآت الشهر</h4>
                        <p className="text-sm text-green-600">{earningsData.bonusEarned} درهم إضافي</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>إجراءات سريعة</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  تحميل كشف حساب
                </Button>
                
                <Button className="w-full justify-start" variant="outline">
                  <DollarSign className="h-4 w-4 mr-2" />
                  طلب سحب أرباح
                </Button>
                
                <Button className="w-full justify-start" variant="outline">
                  <Target className="h-4 w-4 mr-2" />
                  تحديد هدف جديد
                </Button>
              </CardContent>
            </Card>

          </div>
        </div>
      </main>

      <Toaster />
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  TrendingUp, 
  TrendingDown, 
  Package, 
  DollarSign, 
  MapPin,
  Calendar,
  BarChart3
} from "lucide-react"

interface DashboardAnalyticsProps {
  locale: string
}

export default function DashboardAnalytics({ locale }: DashboardAnalyticsProps) {
  // Sample data for analytics
  const monthlyData = [
    { month: 'يناير', shipments: 12, revenue: 1800, percentage: 40 },
    { month: 'فبراير', shipments: 19, revenue: 2850, percentage: 63 },
    { month: 'مارس', shipments: 15, revenue: 2250, percentage: 50 },
    { month: 'أبريل', shipments: 25, revenue: 3750, percentage: 83 },
    { month: 'مايو', shipments: 32, revenue: 4800, percentage: 100 },
    { month: 'يونيو', shipments: 28, revenue: 4200, percentage: 88 },
  ]

  const statusData = [
    { name: 'تم التسليم', value: 232, percentage: 94.3, color: 'bg-green-500' },
    { name: 'قيد التوصيل', value: 8, percentage: 3.3, color: 'bg-yellow-500' },
    { name: 'في الانتظار', value: 5, percentage: 2.4, color: 'bg-red-500' },
  ]

  const destinationData = [
    { city: 'الدار البيضاء', count: 45, percentage: 28 },
    { city: 'الرباط', count: 38, percentage: 24 },
    { city: 'فاس', count: 32, percentage: 20 },
    { city: 'مراكش', count: 28, percentage: 17 },
    { city: 'أغادير', count: 22, percentage: 11 },
  ]

  const weeklyTrend = [
    { day: 'الأحد', packages: 8, percentage: 44 },
    { day: 'الاثنين', packages: 12, percentage: 67 },
    { day: 'الثلاثاء', packages: 15, percentage: 83 },
    { day: 'الأربعاء', packages: 9, percentage: 50 },
    { day: 'الخميس', packages: 18, percentage: 100 },
    { day: 'الجمعة', packages: 14, percentage: 78 },
    { day: 'السبت', packages: 11, percentage: 61 },
  ]

  return (
    <div className="space-y-6">
      {/* KPI Cards with Trends */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">هذا الشهر</p>
                <p className="text-2xl font-bold text-gray-900">32</p>
                <div className="flex items-center text-green-600 text-sm mt-1">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  +28% من الشهر الماضي
                </div>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">الإيرادات</p>
                <p className="text-2xl font-bold text-gray-900">4,800 درهم</p>
                <div className="flex items-center text-green-600 text-sm mt-1">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  +14% من الشهر الماضي
                </div>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">متوسط الوقت</p>
                <p className="text-2xl font-bold text-gray-900">2.1 يوم</p>
                <div className="flex items-center text-red-600 text-sm mt-1">
                  <TrendingDown className="h-4 w-4 mr-1" />
                  -0.3 يوم تحسن
                </div>
              </div>
              <Calendar className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">الوجهة الأكثر</p>
                <p className="text-2xl font-bold text-gray-900">الدار البيضاء</p>
                <div className="flex items-center text-blue-600 text-sm mt-1">
                  <MapPin className="h-4 w-4 mr-1" />
                  45 شحنة
                </div>
              </div>
              <MapPin className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trend */}
        <Card>
          <CardHeader>
            <CardTitle>اتجاه الشحنات الشهرية</CardTitle>
            <CardDescription>عدد الشحنات والإيرادات خلال آخر 6 أشهر</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {monthlyData.map((month, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="w-16 text-sm font-medium text-gray-600">
                      {month.month}
                    </div>
                    <div className="flex-1">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-red-600 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${month.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">{month.shipments} شحنة</p>
                      <p className="text-xs text-gray-500">{month.revenue.toLocaleString()} درهم</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>توزيع حالة الشحنات</CardTitle>
            <CardDescription>نظرة على حالة جميع شحناتك</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {statusData.map((status, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-lg border">
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full ${status.color}`}></div>
                    <div>
                      <p className="font-medium text-gray-900">{status.name}</p>
                      <p className="text-sm text-gray-500">{status.value} طرد</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">{status.percentage}%</p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Circular Progress */}
            <div className="mt-6 text-center">
              <div className="relative inline-flex items-center justify-center w-32 h-32">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    className="text-gray-200"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={351.86}
                    strokeDashoffset={35.18}
                    className="text-green-500"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">94%</p>
                    <p className="text-xs text-gray-500">نسبة النجاح</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Destinations */}
        <Card>
          <CardHeader>
            <CardTitle>أكثر الوجهات شيوعاً</CardTitle>
            <CardDescription>المدن التي ترسل إليها أكثر</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {destinationData.map((destination, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-red-100 text-red-600 text-sm font-medium">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{destination.city}</p>
                      <p className="text-sm text-gray-500">{destination.count} شحنة</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-red-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${destination.percentage * 3}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-600 w-8">
                      {destination.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Weekly Activity */}
        <Card>
          <CardHeader>
            <CardTitle>النشاط الأسبوعي</CardTitle>
            <CardDescription>عدد الطرود المرسلة كل يوم</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2 mb-4">
              {weeklyTrend.map((day, index) => (
                <div key={index} className="text-center">
                  <div className="h-20 flex items-end justify-center mb-2">
                    <div 
                      className="w-8 bg-gradient-to-t from-red-600 to-red-400 rounded-t-lg transition-all duration-500"
                      style={{ height: `${day.percentage}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-600 font-medium">{day.packages}</p>
                  <p className="text-xs text-gray-500">{day.day}</p>
                </div>
              ))}
            </div>
            
            <div className="border-t pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">أعلى نشاط:</span>
                <span className="font-medium text-gray-900">الخميس (18 طرد)</span>
              </div>
              <div className="flex justify-between text-sm mt-1">
                <span className="text-gray-500">المتوسط اليومي:</span>
                <span className="font-medium text-gray-900">12.4 طرد</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
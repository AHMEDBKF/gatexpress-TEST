"use client"

import React from 'react'
import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Package, Plus, Truck, MapPin, Clock, Eye, User, Settings, Bell } from "lucide-react"
import Link from "next/link"

interface ClientDashboardProps {
  params: Promise<{
    locale: string
  }>
}

export default function ClientDashboard({ params }: ClientDashboardProps) {
  const [locale, setLocale] = useState('en')
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    async function init() {
      try {
        const p = await params
        setLocale(p.locale)
        
        // Get user from localStorage or session
        const userData = localStorage.getItem('user')
        if (userData) {
          setUser(JSON.parse(userData))
        }
      } catch (error) {
        console.error('Error loading dashboard:', error)
      }
    }
    init()
  }, [params])

  const packages = [
    {
      id: 'PKG-001',
      description: 'Electronics Package',
      destination: 'Casablanca',
      status: 'in_transit',
      date: '2024-08-10',
      price: '150 MAD'
    },
    {
      id: 'PKG-002',
      description: 'Documents',
      destination: 'Rabat',
      status: 'delivered',
      date: '2024-08-08',
      price: '80 MAD'
    },
    {
      id: 'PKG-003',
      description: 'Clothing Items',
      destination: 'Marrakech',
      status: 'pending',
      date: '2024-08-11',
      price: '200 MAD'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-800'
      case 'in_transit': return 'bg-blue-100 text-blue-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'delivered': return locale === 'ar' ? 'تم التسليم' : 'Delivered'
      case 'in_transit': return locale === 'ar' ? 'في الطريق' : 'In Transit'
      case 'pending': return locale === 'ar' ? 'في الانتظار' : 'Pending'
      default: return status
    }
  }

  return (
    <div className="min-h-screen bg-gray-50" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="bg-red-600 p-2 rounded-lg">
                <Truck className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {locale === 'ar' ? 'لوحة تحكم العميل' : 'Client Dashboard'}
                </h1>
                <p className="text-gray-600">
                  {locale === 'ar' ? 'مرحباً' : 'Welcome'} {user?.fullName || user?.full_name || 'Client'}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4 mr-2" />
                {locale === 'ar' ? 'الإشعارات' : 'Notifications'}
              </Button>
              <Button variant="outline" size="sm">
                <User className="h-4 w-4 mr-2" />
                {locale === 'ar' ? 'الملف الشخصي' : 'Profile'}
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                {locale === 'ar' ? 'الإعدادات' : 'Settings'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link href={`/${locale}/create-package`}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-red-100 p-3 rounded-full">
                    <Plus className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">
                      {locale === 'ar' ? 'إرسال طرد جديد' : 'Send New Package'}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {locale === 'ar' ? 'إنشاء طلب شحن جديد' : 'Create new shipping request'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href={`/${locale}/my-packages`}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Package className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">
                      {locale === 'ar' ? 'طرودي' : 'My Packages'}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {locale === 'ar' ? 'عرض جميع الطرود' : 'View all packages'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href={`/${locale}/tracking`}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 p-3 rounded-full">
                    <MapPin className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">
                      {locale === 'ar' ? 'تتبع الطرود' : 'Track Packages'}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {locale === 'ar' ? 'تتبع موقع طرودك' : 'Track your packages'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Recent Packages */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Package className="h-5 w-5" />
              <span>{locale === 'ar' ? 'الطرود الأخيرة' : 'Recent Packages'}</span>
            </CardTitle>
            <CardDescription>
              {locale === 'ar' ? 'آخر الطرود التي أرسلتها' : 'Your latest shipping requests'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {packages.map((pkg) => (
                <div key={pkg.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center space-x-4">
                    <div className="bg-gray-100 p-2 rounded">
                      <Package className="h-4 w-4 text-gray-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">{pkg.description}</h4>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <MapPin className="h-3 w-3" />
                        <span>{pkg.destination}</span>
                        <Clock className="h-3 w-3 ml-2" />
                        <span>{pkg.date}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Badge className={getStatusColor(pkg.status)}>
                      {getStatusText(pkg.status)}
                    </Badge>
                    <span className="font-medium text-gray-900">{pkg.price}</span>
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-1" />
                      {locale === 'ar' ? 'عرض' : 'View'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 text-center">
              <Link href={`/${locale}/my-packages`}>
                <Button variant="outline">
                  {locale === 'ar' ? 'عرض جميع الطرود' : 'View All Packages'}
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

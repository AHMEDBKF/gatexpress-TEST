"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Plus, 
  Search, 
  Calculator, 
  FileText, 
  Download,
  Zap,
  X,
  ChevronRight
} from "lucide-react"
import Link from "next/link"

interface QuickActionsProps {
  locale: string
}

export default function QuickActions({ locale }: QuickActionsProps) {
  const [isOpen, setIsOpen] = useState(false)

  const quickActions = [
    {
      icon: Plus,
      title: "شحنة سريعة",
      description: "إنشاء طلب في دقيقتين",
      href: `/${locale}/client/new-order`,
      color: "bg-red-500 hover:bg-red-600",
      badge: "سريع"
    },
    {
      icon: Search,
      title: "تتبع فوري",
      description: "تتبع أي طرد برقم التتبع",
      href: `/${locale}/client/tracking`,
      color: "bg-blue-500 hover:bg-blue-600",
      badge: "مباشر"
    },
    {
      icon: Calculator,
      title: "حاسبة التكلفة",
      description: "احسب تكلفة الشحن",
      href: "#",
      color: "bg-green-500 hover:bg-green-600",
      badge: "مجاني"
    },
    {
      icon: FileText,
      title: "طباعة الملصقات",
      description: "طباعة ملصقات الشحن",
      href: "#",
      color: "bg-purple-500 hover:bg-purple-600",
      badge: "جديد"
    },
    {
      icon: Download,
      title: "تحميل التقارير",
      description: "تقارير مفصلة عن شحناتك",
      href: "#",
      color: "bg-orange-500 hover:bg-orange-600",
      badge: "PDF"
    }
  ]

  return (
    <>
      {/* Quick Actions Trigger */}
      <div className="fixed left-6 top-1/2 transform -translate-y-1/2 z-40">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-full h-12 w-12 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800"
        >
          <Zap className="h-5 w-5" />
        </Button>
      </div>

      {/* Quick Actions Panel */}
      {isOpen && (
        <div className="fixed left-20 top-1/2 transform -translate-y-1/2 z-50 w-80">
          <Card className="shadow-2xl border-0 bg-white/95 backdrop-blur-lg">
            <div className="p-4 border-b bg-gradient-to-r from-red-600 to-red-700 text-white rounded-t-lg">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">الإجراءات السريعة</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-red-800"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-red-100 text-sm mt-1">وصول سريع للمهام الأساسية</p>
            </div>
            
            <CardContent className="p-0">
              <div className="space-y-1">
                {quickActions.map((action, index) => (
                  <Link key={index} href={action.href}>
                    <div className="flex items-center p-4 hover:bg-gray-50 transition-colors group cursor-pointer">
                      <div className={`p-2 rounded-lg ${action.color} text-white group-hover:scale-110 transition-transform`}>
                        <action.icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 mr-3">
                        <div className="flex items-center">
                          <h4 className="font-medium text-gray-900">{action.title}</h4>
                          <Badge variant="secondary" className="mr-2 text-xs">
                            {action.badge}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600">{action.description}</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all" />
                    </div>
                  </Link>
                ))}
              </div>
              
              {/* Quick Stats */}
              <div className="p-4 bg-gray-50 border-t">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-lg font-bold text-red-600">8</p>
                    <p className="text-xs text-gray-600">قيد التوصيل</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-green-600">232</p>
                    <p className="text-xs text-gray-600">تم التسليم</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-blue-600">95%</p>
                    <p className="text-xs text-gray-600">نسبة النجاح</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
      
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}

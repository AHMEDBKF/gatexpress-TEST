"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, CheckCircle, AlertCircle, Calendar, Clock } from "lucide-react"

interface TrackingSectionProps {
  dict: any
  isRTL: boolean
}

export function TrackingSection({ dict, isRTL }: TrackingSectionProps) {
  const [trackingCode, setTrackingCode] = useState("")
  const [trackingResult, setTrackingResult] = useState<any>(null)

  const handleTracking = (e: React.FormEvent) => {
    e.preventDefault()
    if (trackingCode === "123456") {
      setTrackingResult({
        status: "delivered",
        message: dict.delivered,
        location: isRTL ? "الدار البيضاء" : "Casablanca",
        date: "2025-01-06",
        time: "14:30",
      })
    } else if (trackingCode.length > 0) {
      setTrackingResult({
        status: "invalid",
        message: dict.invalid,
        location: "",
        date: "",
        time: "",
      })
    }
  }

  return (
    <section id="tracking" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {dict?.title || "تتبع طردك"}
            </h2>
            <p className="text-xl text-gray-600">
              {dict?.subtitle || dict?.description || "أدخل رقم التتبع للحصول على تحديثات فورية"}
            </p>
          </div>

          <Card className="shadow-2xl border-0">
            <CardHeader className="bg-gradient-to-r from-red-600 to-yellow-500 text-white rounded-t-lg">
              <CardTitle className="text-2xl flex items-center">
                <Search className="h-6 w-6 mr-3" />
                {dict?.cardTitle || "تتبع الشحنة"}
              </CardTitle>
              <CardDescription className="text-white/90">
                {dict?.cardDescription || "أدخل رقم التتبع للحصول على حالة الشحنة"}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={handleTracking} className="space-y-6">
                <div className={`flex gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                  <Input
                    type="text"
                    placeholder={dict?.placeholder || "رقم التتبع"}
                    value={trackingCode}
                    onChange={(e) => setTrackingCode(e.target.value)}
                    className={`text-lg py-3 ${isRTL ? "text-right" : "text-left"}`}
                  />
                  <Button type="submit" size="lg" className="bg-red-600 hover:bg-red-700 px-8">
                    <Search className="h-5 w-5 mr-2" />
                    {dict?.search || "بحث"}
                  </Button>
                </div>
              </form>

              {trackingResult && (
                <div className="mt-8 p-6 rounded-lg border-2 border-dashed">
                  {trackingResult.status === "delivered" ? (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                      <div className={`flex items-center mb-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                        <CheckCircle className="h-8 w-8 text-green-600 mr-3" />
                        <div>
                          <h3 className="text-xl font-bold text-green-800">{trackingResult.message || dict?.delivered || "تم التسليم"}</h3>
                          <p className="text-green-600">
                            {(dict?.location || "الموقع")}: {trackingResult.location}
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className={`flex items-center ${isRTL ? "flex-row-reverse" : ""}`}>
                          <Calendar className="h-4 w-4 mr-2 text-green-600" />
                          <span>
                            {(dict?.date || "التاريخ")}: {trackingResult.date}
                          </span>
                        </div>
                        <div className={`flex items-center ${isRTL ? "flex-row-reverse" : ""}`}>
                          <Clock className="h-4 w-4 mr-2 text-green-600" />
                          <span>
                            {(dict?.time || "الوقت")}: {trackingResult.time}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                      <div className={`flex items-center ${isRTL ? "flex-row-reverse" : ""}`}>
                        <AlertCircle className="h-8 w-8 text-red-600 mr-3" />
                        <h3 className="text-xl font-bold text-red-800">{trackingResult.message || dict?.invalid || "رقم تتبع غير صحيح"}</h3>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

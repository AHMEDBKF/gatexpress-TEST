'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { 
  MapPin, 
  Navigation, 
  Router,
  Clock,
  Fuel,
  AlertTriangle,
  CheckCircle,
  Zap,
  Compass
} from 'lucide-react'

interface GPSTrackingProps {
  locale: string
}

export function GPSTracking({ locale }: GPSTrackingProps) {
  const [isTracking, setIsTracking] = useState(true)
  const [currentLocation, setCurrentLocation] = useState({ lat: 33.5731, lng: -7.5898 })
  const [speed, setSpeed] = useState(0)
  const [eta, setETA] = useState('25 دقيقة')
  const [distance, setDistance] = useState('8.5 كم')
  const [fuel, setFuel] = useState(75)

  useEffect(() => {
    if (isTracking) {
      const interval = setInterval(() => {
        // Simulate GPS updates
        setSpeed(Math.floor(Math.random() * 60) + 20)
        setCurrentLocation(prev => ({
          lat: prev.lat + (Math.random() - 0.5) * 0.001,
          lng: prev.lng + (Math.random() - 0.5) * 0.001
        }))
      }, 3000)

      return () => clearInterval(interval)
    }
  }, [isTracking])

  return (
    <div className="space-y-4">
      {/* GPS Status Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <MapPin className="h-5 w-5 mr-2" />
              تتبع GPS
            </div>
            <Switch
              checked={isTracking}
              onCheckedChange={setIsTracking}
            />
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isTracking ? (
            <div className="space-y-4">
              <Alert className="border-green-200 bg-green-50">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertTitle className="text-green-800">متصل</AlertTitle>
                <AlertDescription className="text-green-700">
                  GPS نشط ويتم تتبع موقعك في الوقت الفعلي
                </AlertDescription>
              </Alert>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{speed}</div>
                  <p className="text-sm text-gray-500">كم/ساعة</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{eta}</div>
                  <p className="text-sm text-gray-500">الوقت المتبقي</p>
                </div>
              </div>
            </div>
          ) : (
            <Alert className="border-red-200 bg-red-50">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <AlertTitle className="text-red-800">غير متصل</AlertTitle>
              <AlertDescription className="text-red-700">
                قم بتفعيل GPS للحصول على التوجيه والتتبع
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Navigation Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Navigation className="h-5 w-5 mr-2" />
            التوجيه السريع
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm">المسافة المتبقية</span>
              <span className="font-medium">{distance}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm">مستوى الوقود</span>
              <div className="flex items-center space-x-2">
                <Progress value={fuel} className="w-20 h-2" />
                <span className="text-sm font-medium">{fuel}%</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mt-4">
              <Button variant="outline" size="sm" className="w-full">
                <Compass className="h-4 w-4 mr-2" />
                البوصلة
              </Button>
              <Button variant="outline" size="sm" className="w-full">
                <Fuel className="h-4 w-4 mr-2" />
                محطة وقود
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

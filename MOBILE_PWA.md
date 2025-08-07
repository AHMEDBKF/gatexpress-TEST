# Mobile App & PWA Implementation - GateExpress Logistics

## 1. Progressive Web App (PWA) Setup

### Service Worker Configuration
```javascript
// public/sw.js
const CACHE_NAME = 'gatexpress-v1'
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/manifest.json',
  '/icon-192x192.png',
  '/icon-512x512.png'
]

// تثبيت Service Worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(urlsToCache)
      })
  )
})

// استخدام الكاش
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // إرجاع من الكاش إذا وُجد
        if (response) {
          return response
        }
        return fetch(event.request)
      })
  )
})

// مزامنة البيانات في الخلفية
self.addEventListener('sync', (event) => {
  if (event.tag === 'background-sync') {
    event.waitUntil(doBackgroundSync())
  }
})

async function doBackgroundSync() {
  // مزامنة البيانات المعلقة
  const pendingData = await getOfflineData()
  for (const data of pendingData) {
    try {
      await syncToServer(data)
      await removeOfflineData(data.id)
    } catch (error) {
      console.log('Sync failed, will retry:', error)
    }
  }
}

// Push Notifications
self.addEventListener('push', (event) => {
  if (event.data) {
    const data = event.data.json()
    const options = {
      body: data.body,
      icon: '/icon-192x192.png',
      badge: '/icon-72x72.png',
      vibrate: [200, 100, 200],
      data: data.data,
      actions: [
        {
          action: 'view',
          title: 'عرض التفاصيل'
        },
        {
          action: 'dismiss',
          title: 'إغلاق'
        }
      ]
    }
    
    event.waitUntil(
      self.registration.showNotification(data.title, options)
    )
  }
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  
  if (event.action === 'view') {
    event.waitUntil(
      clients.openWindow(event.notification.data.url || '/')
    )
  }
})
```

### PWA Manifest
```json
// public/manifest.json
{
  "name": "GateExpress Logistics",
  "short_name": "GateExpress",
  "description": "نظام إدارة اللوجستيات والشحن",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#e53935",
  "orientation": "portrait-primary",
  "icons": [
    {
      "src": "/icon-72x72.png",
      "sizes": "72x72",
      "type": "image/png",
      "purpose": "maskable any"
    },
    {
      "src": "/icon-96x96.png",
      "sizes": "96x96",
      "type": "image/png",
      "purpose": "maskable any"
    },
    {
      "src": "/icon-128x128.png",
      "sizes": "128x128",
      "type": "image/png",
      "purpose": "maskable any"
    },
    {
      "src": "/icon-144x144.png",
      "sizes": "144x144",
      "type": "image/png",
      "purpose": "maskable any"
    },
    {
      "src": "/icon-152x152.png",
      "sizes": "152x152",
      "type": "image/png",
      "purpose": "maskable any"
    },
    {
      "src": "/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "maskable any"
    },
    {
      "src": "/icon-384x384.png",
      "sizes": "384x384",
      "type": "image/png",
      "purpose": "maskable any"
    },
    {
      "src": "/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "maskable any"
    }
  ],
  "shortcuts": [
    {
      "name": "تتبع الطرود",
      "short_name": "التتبع",
      "description": "تتبع الطرود والشحنات",
      "url": "/tracking",
      "icons": [{ "src": "/icon-96x96.png", "sizes": "96x96" }]
    },
    {
      "name": "إرسال طرد",
      "short_name": "إرسال",
      "description": "إرسال طرد جديد",
      "url": "/client/new-package",
      "icons": [{ "src": "/icon-96x96.png", "sizes": "96x96" }]
    },
    {
      "name": "مهام التسليم",
      "short_name": "المهام",
      "description": "عرض مهام التسليم للسائقين",
      "url": "/driver/tasks",
      "icons": [{ "src": "/icon-96x96.png", "sizes": "96x96" }]
    }
  ],
  "categories": ["logistics", "shipping", "business"],
  "lang": "ar",
  "dir": "rtl"
}
```

### PWA Installation Hook
```typescript
// hooks/usePWAInstall.ts
'use client'
import { useState, useEffect } from 'react'

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[]
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed'
    platform: string
  }>
  prompt(): Promise<void>
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [isInstallable, setIsInstallable] = useState(false)
  const [isInstalled, setIsInstalled] = useState(false)

  useEffect(() => {
    const handler = (e: BeforeInstallPromptEvent) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setIsInstallable(true)
    }

    const installedHandler = () => {
      setIsInstalled(true)
      setIsInstallable(false)
      setDeferredPrompt(null)
    }

    window.addEventListener('beforeinstallprompt', handler as any)
    window.addEventListener('appinstalled', installedHandler)

    // التحقق من التثبيت المسبق
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true)
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handler as any)
      window.removeEventListener('appinstalled', installedHandler)
    }
  }, [])

  const installPWA = async () => {
    if (!deferredPrompt) return false

    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice

    if (outcome === 'accepted') {
      setIsInstallable(false)
      setDeferredPrompt(null)
      return true
    }
    return false
  }

  return {
    isInstallable,
    isInstalled,
    installPWA
  }
}
```

### PWA Install Component
```typescript
// components/pwa/PWAInstallPrompt.tsx
'use client'
import { useState } from 'react'
import { usePWAInstall } from '@/hooks/usePWAInstall'
import { Button } from '@/components/ui/button'
import { X, Download, Smartphone } from 'lucide-react'

export function PWAInstallPrompt() {
  const { isInstallable, installPWA } = usePWAInstall()
  const [isVisible, setIsVisible] = useState(true)

  if (!isInstallable || !isVisible) return null

  const handleInstall = async () => {
    const success = await installPWA()
    if (success) {
      setIsVisible(false)
    }
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-50 max-w-sm mx-auto">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0">
          <Smartphone className="h-6 w-6 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-1">
            تثبيت التطبيق
          </h3>
          <p className="text-sm text-gray-600 mb-3">
            ثبت تطبيق GateExpress للوصول السريع والإشعارات
          </p>
          <div className="flex gap-2">
            <Button 
              onClick={handleInstall}
              size="sm"
              className="flex-1"
            >
              <Download className="h-4 w-4 mr-2" />
              تثبيت
            </Button>
            <Button 
              onClick={() => setIsVisible(false)}
              variant="outline"
              size="sm"
            >
              لاحقاً
            </Button>
          </div>
        </div>
        <button 
          onClick={() => setIsVisible(false)}
          className="flex-shrink-0 text-gray-400 hover:text-gray-600"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
```

## 2. Offline Functionality

### Offline Storage Hook
```typescript
// hooks/useOfflineStorage.ts
'use client'
import { useState, useEffect } from 'react'

interface OfflineData {
  id: string
  type: 'package' | 'delivery' | 'status_update'
  data: any
  timestamp: number
  synced: boolean
}

export function useOfflineStorage() {
  const [isOnline, setIsOnline] = useState(true)
  const [pendingSync, setPendingSync] = useState<OfflineData[]>([])

  useEffect(() => {
    const updateOnlineStatus = () => {
      setIsOnline(navigator.onLine)
    }

    window.addEventListener('online', updateOnlineStatus)
    window.addEventListener('offline', updateOnlineStatus)

    // تحميل البيانات المعلقة
    loadPendingData()

    return () => {
      window.removeEventListener('online', updateOnlineStatus)
      window.removeEventListener('offline', updateOnlineStatus)
    }
  }, [])

  const loadPendingData = async () => {
    try {
      const stored = localStorage.getItem('pending_sync')
      if (stored) {
        setPendingSync(JSON.parse(stored))
      }
    } catch (error) {
      console.error('Failed to load pending data:', error)
    }
  }

  const saveOfflineData = async (data: Omit<OfflineData, 'id' | 'timestamp' | 'synced'>) => {
    const offlineData: OfflineData = {
      id: `offline_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
      synced: false,
      ...data
    }

    const updated = [...pendingSync, offlineData]
    setPendingSync(updated)
    localStorage.setItem('pending_sync', JSON.stringify(updated))

    return offlineData.id
  }

  const syncPendingData = async () => {
    if (!isOnline || pendingSync.length === 0) return

    for (const item of pendingSync) {
      if (item.synced) continue

      try {
        const endpoint = getEndpointForType(item.type)
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(item.data)
        })

        if (response.ok) {
          item.synced = true
        }
      } catch (error) {
        console.error('Sync failed for item:', item.id, error)
      }
    }

    const stillPending = pendingSync.filter(item => !item.synced)
    setPendingSync(stillPending)
    localStorage.setItem('pending_sync', JSON.stringify(stillPending))
  }

  const getEndpointForType = (type: string) => {
    switch (type) {
      case 'package': return '/api/packages'
      case 'delivery': return '/api/deliveries'
      case 'status_update': return '/api/status-updates'
      default: return '/api/sync'
    }
  }

  return {
    isOnline,
    pendingSync: pendingSync.length,
    saveOfflineData,
    syncPendingData
  }
}
```

### Offline Status Component
```typescript
// components/offline/OfflineStatus.tsx
'use client'
import { useOfflineStorage } from '@/hooks/useOfflineStorage'
import { Wifi, WifiOff, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function OfflineStatus() {
  const { isOnline, pendingSync, syncPendingData } = useOfflineStorage()

  if (isOnline && pendingSync === 0) return null

  return (
    <div className={`fixed top-4 right-4 z-50 p-3 rounded-lg shadow-lg ${
      isOnline ? 'bg-yellow-100 border-yellow-300' : 'bg-red-100 border-red-300'
    }`}>
      <div className="flex items-center gap-2">
        {isOnline ? (
          <Wifi className="h-5 w-5 text-yellow-600" />
        ) : (
          <WifiOff className="h-5 w-5 text-red-600" />
        )}
        <div>
          <p className={`font-medium ${isOnline ? 'text-yellow-800' : 'text-red-800'}`}>
            {isOnline ? 'متصل' : 'غير متصل'}
          </p>
          {pendingSync > 0 && (
            <p className="text-sm text-gray-600">
              {pendingSync} عملية في انتظار المزامنة
            </p>
          )}
        </div>
        {isOnline && pendingSync > 0 && (
          <Button size="sm" onClick={syncPendingData}>
            <RefreshCw className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  )
}
```

## 3. React Native Mobile App (Optional)

### Project Structure
```
gatexpress-mobile/
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── auth/
│   │   ├── tracking/
│   │   └── delivery/
│   ├── screens/
│   │   ├── auth/
│   │   ├── client/
│   │   ├── driver/
│   │   └── shared/
│   ├── services/
│   │   ├── api.ts
│   │   ├── storage.ts
│   │   ├── location.ts
│   │   └── notifications.ts
│   ├── store/
│   │   ├── auth/
│   │   ├── packages/
│   │   └── deliveries/
│   └── utils/
├── android/
├── ios/
└── package.json
```

### Main Navigation
```typescript
// src/navigation/AppNavigator.tsx
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { useAuth } from '../contexts/AuthContext'

import LoginScreen from '../screens/auth/LoginScreen'
import ClientDashboard from '../screens/client/Dashboard'
import DriverDashboard from '../screens/driver/Dashboard'
import TrackingScreen from '../screens/shared/TrackingScreen'

const Stack = createStackNavigator()
const Tab = createBottomTabNavigator()

function ClientTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#e53935' },
        headerTintColor: '#fff',
        tabBarActiveTintColor: '#e53935'
      }}
    >
      <Tab.Screen 
        name="Dashboard" 
        component={ClientDashboard}
        options={{
          title: 'الرئيسية',
          tabBarIcon: ({ color }) => <HomeIcon color={color} />
        }}
      />
      <Tab.Screen 
        name="Tracking" 
        component={TrackingScreen}
        options={{
          title: 'التتبع',
          tabBarIcon: ({ color }) => <TrackIcon color={color} />
        }}
      />
      <Tab.Screen 
        name="NewPackage" 
        component={NewPackageScreen}
        options={{
          title: 'طرد جديد',
          tabBarIcon: ({ color }) => <PlusIcon color={color} />
        }}
      />
    </Tab.Navigator>
  )
}

function DriverTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen 
        name="Tasks" 
        component={DriverDashboard}
        options={{
          title: 'المهام',
          tabBarIcon: ({ color }) => <TaskIcon color={color} />
        }}
      />
      <Tab.Screen 
        name="Map" 
        component={DeliveryMapScreen}
        options={{
          title: 'الخريطة',
          tabBarIcon: ({ color }) => <MapIcon color={color} />
        }}
      />
      <Tab.Screen 
        name="Earnings" 
        component={EarningsScreen}
        options={{
          title: 'الأرباح',
          tabBarIcon: ({ color }) => <MoneyIcon color={color} />
        }}
      />
    </Tab.Navigator>
  )
}

export default function AppNavigator() {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          <Stack.Screen name="Auth" component={LoginScreen} />
        ) : user.role === 'client' ? (
          <Stack.Screen name="ClientApp" component={ClientTabs} />
        ) : (
          <Stack.Screen name="DriverApp" component={DriverTabs} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  )
}
```

### Location Service
```typescript
// src/services/location.ts
import Geolocation from '@react-native-community/geolocation'
import { PermissionsAndroid, Platform } from 'react-native'

export class LocationService {
  static async requestLocationPermission(): Promise<boolean> {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'إذن الموقع',
            message: 'يحتاج التطبيق للوصول لموقعك لتتبع التسليمات',
            buttonNeutral: 'اسأل لاحقاً',
            buttonNegative: 'إلغاء',
            buttonPositive: 'موافق',
          }
        )
        return granted === PermissionsAndroid.RESULTS.GRANTED
      } catch (err) {
        console.warn(err)
        return false
      }
    }
    return true
  }

  static getCurrentLocation(): Promise<{ latitude: number; longitude: number }> {
    return new Promise((resolve, reject) => {
      Geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          })
        },
        (error) => reject(error),
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
      )
    })
  }

  static watchLocation(callback: (location: { latitude: number; longitude: number }) => void) {
    return Geolocation.watchPosition(
      (position) => {
        callback({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        })
      },
      (error) => console.error('Location watch error:', error),
      { enableHighAccuracy: true, distanceFilter: 10 }
    )
  }
}
```

## 4. Mobile Features Implementation

### Camera Integration
```typescript
// src/services/camera.ts
import { launchCamera, launchImageLibrary, ImagePickerResponse } from 'react-native-image-picker'

export class CameraService {
  static capturePhoto(): Promise<string | null> {
    return new Promise((resolve) => {
      launchCamera(
        {
          mediaType: 'photo',
          quality: 0.7,
          maxWidth: 1024,
          maxHeight: 1024
        },
        (response: ImagePickerResponse) => {
          if (response.assets && response.assets.length > 0) {
            resolve(response.assets[0].uri || null)
          } else {
            resolve(null)
          }
        }
      )
    })
  }

  static async uploadSignature(imageUri: string, deliveryId: string) {
    const formData = new FormData()
    formData.append('signature', {
      uri: imageUri,
      type: 'image/jpeg',
      name: `signature_${deliveryId}.jpg`
    } as any)

    const response = await fetch('/api/deliveries/signature', {
      method: 'POST',
      body: formData,
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })

    return response.json()
  }
}
```

### Push Notifications (React Native)
```typescript
// src/services/pushNotifications.ts
import messaging from '@react-native-firebase/messaging'
import { Platform } from 'react-native'

export class PushNotificationService {
  static async initialize() {
    const authStatus = await messaging().requestPermission()
    const enabled = 
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL

    if (enabled) {
      const token = await messaging().getToken()
      await this.registerToken(token)
    }

    // استقبال الإشعارات في المقدمة
    messaging().onMessage(async remoteMessage => {
      console.log('Foreground notification:', remoteMessage)
      // عرض إشعار محلي
    })

    // التعامل مع الإشعارات عند فتح التطبيق
    messaging().onNotificationOpenedApp(remoteMessage => {
      console.log('Notification opened app:', remoteMessage)
      // توجيه المستخدم للصفحة المناسبة
    })

    // التحقق من الإشعارات عند إغلاق التطبيق
    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          console.log('App opened from notification:', remoteMessage)
        }
      })
  }

  static async registerToken(token: string) {
    try {
      await fetch('/api/notifications/register-device', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          token, 
          platform: Platform.OS 
        })
      })
    } catch (error) {
      console.error('Failed to register push token:', error)
    }
  }
}
```

## 5. Build and Deploy

### PWA Build Configuration
```typescript
// next.config.mjs
const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development'
})

module.exports = withPWA({
  // Next.js config
})
```

### Mobile Build Scripts
```json
// package.json (React Native)
{
  "scripts": {
    "android": "react-native run-android",
    "ios": "react-native run-ios",
    "build:android": "cd android && ./gradlew assembleRelease",
    "build:ios": "xcodebuild -workspace ios/GateExpress.xcworkspace -scheme GateExpress -configuration Release",
    "bundle:android": "react-native bundle --platform android --dev false --entry-file index.js --bundle-output android/app/src/main/assets/index.android.bundle",
    "upload:play": "npx react-native-version && cd android && ./gradlew bundleRelease",
    "upload:appstore": "cd ios && xcodebuild -workspace GateExpress.xcworkspace -scheme GateExpress archive"
  }
}
```

هذا التطبيق المحمول سيوفر تجربة أصلية ممتازة للمستخدمين مع إمكانيات العمل دون اتصال والتحديثات الفورية.

# WebSocket و Real-Time Features - GateExpress Logistics

## 1. Socket.IO Implementation

### تثبيت Socket.IO
```bash
npm install socket.io socket.io-client
npm install -D @types/socket.io
```

### Server Setup
```typescript
// server/socket-server.ts
import { Server } from 'socket.io'
import { createServer } from 'http'
import { NextApiRequest, NextApiResponse } from 'next'

interface SocketUser {
  userId: string
  userType: 'admin' | 'client' | 'driver'
  socketId: string
}

class SocketManager {
  private io: Server
  private connectedUsers: Map<string, SocketUser> = new Map()

  constructor(server: any) {
    this.io = new Server(server, {
      cors: {
        origin: process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3001",
        methods: ["GET", "POST"]
      }
    })

    this.setupEventHandlers()
  }

  private setupEventHandlers() {
    this.io.on('connection', (socket) => {
      console.log('Client connected:', socket.id)

      // المصادقة والتسجيل
      socket.on('authenticate', (userData: { userId: string, userType: string, token: string }) => {
        // التحقق من صحة التوكن
        if (this.verifyToken(userData.token)) {
          this.connectedUsers.set(socket.id, {
            userId: userData.userId,
            userType: userData.userType as any,
            socketId: socket.id
          })
          
          // انضمام إلى rooms حسب نوع المستخدم
          socket.join(`user_${userData.userId}`)
          socket.join(`type_${userData.userType}`)
          
          socket.emit('authenticated', { success: true })
          console.log(`${userData.userType} ${userData.userId} authenticated`)
        } else {
          socket.emit('authentication_failed')
          socket.disconnect()
        }
      })

      // تحديثات الطرود
      socket.on('package_update', (data) => {
        this.handlePackageUpdate(socket, data)
      })

      // تحديثات التسليم
      socket.on('delivery_update', (data) => {
        this.handleDeliveryUpdate(socket, data)
      })

      // تحديثات المستخدمين (للأدمن فقط)
      socket.on('user_update', (data) => {
        this.handleUserUpdate(socket, data)
      })

      // الإشعارات
      socket.on('notification', (data) => {
        this.handleNotification(socket, data)
      })

      // قطع الاتصال
      socket.on('disconnect', () => {
        this.connectedUsers.delete(socket.id)
        console.log('Client disconnected:', socket.id)
      })
    })
  }

  private verifyToken(token: string): boolean {
    // التحقق من صحة التوكن
    return true // يجب استبدالها بالتحقق الحقيقي
  }

  private handlePackageUpdate(socket: any, data: any) {
    const user = this.connectedUsers.get(socket.id)
    if (!user) return

    // إرسال التحديث للعميل وللأدمن
    this.io.to(`user_${data.clientId}`).emit('package_status_changed', {
      packageId: data.packageId,
      status: data.status,
      location: data.location,
      timestamp: new Date()
    })

    // إرسال للأدمن
    this.io.to('type_admin').emit('package_updated', data)

    // إرسال للسائق المكلف
    if (data.driverId) {
      this.io.to(`user_${data.driverId}`).emit('package_assigned', data)
    }
  }

  private handleDeliveryUpdate(socket: any, data: any) {
    const user = this.connectedUsers.get(socket.id)
    if (!user || user.userType !== 'driver') return

    // إرسال التحديث للعميل
    this.io.to(`user_${data.clientId}`).emit('delivery_progress', {
      packageId: data.packageId,
      location: data.currentLocation,
      estimatedArrival: data.estimatedArrival,
      status: data.status
    })

    // إرسال للأدمن
    this.io.to('type_admin').emit('delivery_updated', data)
  }

  private handleUserUpdate(socket: any, data: any) {
    const user = this.connectedUsers.get(socket.id)
    if (!user || user.userType !== 'admin') return

    // إرسال للمستخدم المعني
    this.io.to(`user_${data.userId}`).emit('profile_updated', {
      status: data.status,
      rejectionReason: data.rejectionReason
    })
  }

  private handleNotification(socket: any, data: any) {
    const user = this.connectedUsers.get(socket.id)
    if (!user) return

    if (data.targetUserId) {
      // إشعار لمستخدم محدد
      this.io.to(`user_${data.targetUserId}`).emit('notification', data)
    } else if (data.targetUserType) {
      // إشعار لنوع مستخدم
      this.io.to(`type_${data.targetUserType}`).emit('notification', data)
    } else {
      // إشعار عام
      this.io.emit('notification', data)
    }
  }

  // إرسال إشعار مباشر
  public sendNotification(targetUserId: string, notification: any) {
    this.io.to(`user_${targetUserId}`).emit('notification', notification)
  }

  // إرسال تحديث الطرد
  public sendPackageUpdate(packageUpdate: any) {
    this.io.to(`user_${packageUpdate.clientId}`).emit('package_status_changed', packageUpdate)
    this.io.to('type_admin').emit('package_updated', packageUpdate)
  }
}

let socketManager: SocketManager

export function initializeSocket(server: any) {
  if (!socketManager) {
    socketManager = new SocketManager(server)
  }
  return socketManager
}

export { socketManager }
```

### Client-side Socket Hook
```typescript
// hooks/useSocket.ts
'use client'
import { useEffect, useRef, useState } from 'react'
import { io, Socket } from 'socket.io-client'
import { useAuth } from '@/contexts/AuthContext'

interface UseSocketReturn {
  socket: Socket | null
  isConnected: boolean
  sendMessage: (event: string, data: any) => void
}

export function useSocket(): UseSocketReturn {
  const [socket, setSocket] = useState<Socket | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const { user } = useAuth()
  const reconnectAttempts = useRef(0)
  const maxReconnectAttempts = 5

  useEffect(() => {
    if (!user) return

    const newSocket = io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001', {
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: maxReconnectAttempts,
      reconnectionDelay: 1000,
    })

    // الاتصال
    newSocket.on('connect', () => {
      console.log('Socket connected')
      setIsConnected(true)
      reconnectAttempts.current = 0
      
      // المصادقة
      newSocket.emit('authenticate', {
        userId: user.userId,
        userType: user.role,
        token: localStorage.getItem('auth_token')
      })
    })

    // المصادقة الناجحة
    newSocket.on('authenticated', () => {
      console.log('Socket authenticated')
    })

    // فشل المصادقة
    newSocket.on('authentication_failed', () => {
      console.error('Socket authentication failed')
      newSocket.disconnect()
    })

    // قطع الاتصال
    newSocket.on('disconnect', () => {
      console.log('Socket disconnected')
      setIsConnected(false)
    })

    // إعادة الاتصال
    newSocket.on('reconnect', (attemptNumber) => {
      console.log('Socket reconnected after', attemptNumber, 'attempts')
      setIsConnected(true)
    })

    // فشل إعادة الاتصال
    newSocket.on('reconnect_failed', () => {
      console.error('Socket reconnection failed')
      setIsConnected(false)
    })

    setSocket(newSocket)

    return () => {
      newSocket.close()
    }
  }, [user])

  const sendMessage = (event: string, data: any) => {
    if (socket && isConnected) {
      socket.emit(event, data)
    }
  }

  return { socket, isConnected, sendMessage }
}
```

### Real-time Components
```typescript
// components/real-time/PackageTracker.tsx
'use client'
import { useEffect, useState } from 'react'
import { useSocket } from '@/hooks/useSocket'

interface PackageStatus {
  packageId: string
  status: string
  location?: string
  timestamp: string
}

export function PackageTracker({ packageId }: { packageId: string }) {
  const [status, setStatus] = useState<PackageStatus | null>(null)
  const { socket } = useSocket()

  useEffect(() => {
    if (!socket) return

    // الاستماع لتحديثات الطرد
    socket.on('package_status_changed', (data: PackageStatus) => {
      if (data.packageId === packageId) {
        setStatus(data)
        
        // إشعار المستخدم
        if (Notification.permission === 'granted') {
          new Notification('تحديث الطرد', {
            body: `تم تحديث حالة الطرد إلى: ${data.status}`,
            icon: '/icon-192x192.png'
          })
        }
      }
    })

    return () => {
      socket.off('package_status_changed')
    }
  }, [socket, packageId])

  if (!status) return <div>لا توجد تحديثات...</div>

  return (
    <div className="border rounded-lg p-4 bg-green-50">
      <h3 className="font-semibold text-green-800">آخر تحديث</h3>
      <p><strong>الحالة:</strong> {status.status}</p>
      {status.location && <p><strong>الموقع:</strong> {status.location}</p>}
      <p><strong>الوقت:</strong> {new Date(status.timestamp).toLocaleString('ar')}</p>
    </div>
  )
}
```

## 2. Push Notifications

### Service Worker Setup
```javascript
// public/sw.js
self.addEventListener('push', function(event) {
  if (event.data) {
    const data = event.data.json()
    const options = {
      body: data.body,
      icon: '/icon-192x192.png',
      badge: '/icon-192x192.png',
      vibrate: [200, 100, 200],
      data: data.data,
      actions: data.actions || []
    }
    
    event.waitUntil(
      self.registration.showNotification(data.title, options)
    )
  }
})

self.addEventListener('notificationclick', function(event) {
  event.notification.close()
  
  if (event.action === 'view_package') {
    event.waitUntil(
      clients.openWindow('/tracking/' + event.notification.data.packageId)
    )
  } else {
    event.waitUntil(
      clients.openWindow('/')
    )
  }
})
```

### Push Notification Hook
```typescript
// hooks/usePushNotifications.ts
'use client'
import { useEffect, useState } from 'react'

export function usePushNotifications() {
  const [subscription, setSubscription] = useState<PushSubscription | null>(null)
  const [permission, setPermission] = useState<NotificationPermission>('default')

  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission)
    }
  }, [])

  const requestPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission()
      setPermission(permission)
      return permission === 'granted'
    }
    return false
  }

  const subscribeToNotifications = async () => {
    if ('serviceWorker' in navigator && 'PushManager' in window) {
      try {
        const registration = await navigator.serviceWorker.register('/sw.js')
        const sub = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY
        })
        
        setSubscription(sub)
        
        // إرسال الاشتراك للخادم
        await fetch('/api/notifications/subscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(sub)
        })
        
        return true
      } catch (error) {
        console.error('Push notification subscription failed:', error)
        return false
      }
    }
    return false
  }

  return {
    permission,
    subscription,
    requestPermission,
    subscribeToNotifications
  }
}
```

## 3. Real-time Dashboard Updates

### Live Dashboard Hook
```typescript
// hooks/useLiveDashboard.ts
import { useEffect, useState } from 'react'
import { useSocket } from './useSocket'

export function useLiveDashboard() {
  const [metrics, setMetrics] = useState<any>({})
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date())
  const { socket } = useSocket()

  useEffect(() => {
    if (!socket) return

    // الاستماع للتحديثات المباشرة
    socket.on('metrics_update', (data) => {
      setMetrics(prev => ({ ...prev, ...data }))
      setLastUpdate(new Date())
    })

    socket.on('package_updated', (data) => {
      // تحديث إحصائيات الطرود
      setMetrics(prev => ({
        ...prev,
        totalPackages: prev.totalPackages + (data.isNew ? 1 : 0),
        packagesByStatus: {
          ...prev.packagesByStatus,
          [data.status]: (prev.packagesByStatus[data.status] || 0) + 1
        }
      }))
      setLastUpdate(new Date())
    })

    socket.on('user_updated', (data) => {
      // تحديث إحصائيات المستخدمين
      setMetrics(prev => ({
        ...prev,
        totalUsers: prev.totalUsers + (data.isNew ? 1 : 0),
        pendingUsers: data.status === 'pending' ? 
          prev.pendingUsers + 1 : 
          prev.pendingUsers - 1
      }))
      setLastUpdate(new Date())
    })

    return () => {
      socket.off('metrics_update')
      socket.off('package_updated')
      socket.off('user_updated')
    }
  }, [socket])

  return { metrics, lastUpdate }
}
```

## 4. Environment Variables
```env
# WebSocket Configuration
NEXT_PUBLIC_SOCKET_URL="http://localhost:3001"
SOCKET_CORS_ORIGIN="http://localhost:3001"

# Push Notifications
NEXT_PUBLIC_VAPID_PUBLIC_KEY="your-vapid-public-key"
VAPID_PRIVATE_KEY="your-vapid-private-key"
VAPID_SUBJECT="mailto:admin@gatexpress.ma"

# Real-time Features
ENABLE_REALTIME=true
SOCKET_PING_TIMEOUT=60000
SOCKET_PING_INTERVAL=25000
```

## 5. Testing Real-time Features
```typescript
// __tests__/socket.test.ts
import { io, Socket } from 'socket.io-client'

describe('Socket.IO Real-time Features', () => {
  let clientSocket: Socket

  beforeAll((done) => {
    clientSocket = io('http://localhost:3001')
    clientSocket.on('connect', done)
  })

  afterAll(() => {
    clientSocket.close()
  })

  test('should authenticate successfully', (done) => {
    clientSocket.emit('authenticate', {
      userId: 'test-user',
      userType: 'client',
      token: 'valid-token'
    })

    clientSocket.on('authenticated', (data) => {
      expect(data.success).toBe(true)
      done()
    })
  })

  test('should receive package updates', (done) => {
    clientSocket.on('package_status_changed', (data) => {
      expect(data.packageId).toBeDefined()
      expect(data.status).toBeDefined()
      done()
    })

    // محاكاة تحديث الطرد
    clientSocket.emit('package_update', {
      packageId: 'test-package',
      status: 'in_transit',
      clientId: 'test-user'
    })
  })
})
```

هذا النظام سيوفر تحديثات فورية لجميع المستخدمين وتجربة تفاعلية متقدمة.

// Real-time WebSocket service for dashboard synchronization
// This would typically be implemented using Socket.io or WebSocket API

export interface WebSocketMessage {
  type: 'package_update' | 'delivery_update' | 'user_update' | 'notification' | 'storage_update'
  data: any
  timestamp: string
  userId?: string
  userType?: 'admin' | 'client' | 'driver'
}

export class DashboardSyncService {
  private static instance: DashboardSyncService
  private connections: Map<string, WebSocket> = new Map()
  private subscribers: Map<string, Set<string>> = new Map()

  static getInstance(): DashboardSyncService {
    if (!DashboardSyncService.instance) {
      DashboardSyncService.instance = new DashboardSyncService()
    }
    return DashboardSyncService.instance
  }

  // Subscribe to updates for specific types
  subscribe(userId: string, eventTypes: string[], ws: WebSocket) {
    this.connections.set(userId, ws)
    
    eventTypes.forEach(eventType => {
      if (!this.subscribers.has(eventType)) {
        this.subscribers.set(eventType, new Set())
      }
      this.subscribers.get(eventType)?.add(userId)
    })

    ws.onclose = () => {
      this.unsubscribe(userId)
    }
  }

  // Unsubscribe from all updates
  unsubscribe(userId: string) {
    this.connections.delete(userId)
    this.subscribers.forEach(users => users.delete(userId))
  }

  // Broadcast message to all subscribers of an event type
  broadcast(message: WebSocketMessage) {
    const eventType = message.type
    const subscribers = this.subscribers.get(eventType)
    
    if (!subscribers) return

    subscribers.forEach(userId => {
      const ws = this.connections.get(userId)
      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify(message))
      }
    })
  }

  // Send message to specific user
  sendToUser(userId: string, message: WebSocketMessage) {
    const ws = this.connections.get(userId)
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(message))
    }
  }

  // Package status update - sync between admin and client
  notifyPackageUpdate(packageData: any) {
    const message: WebSocketMessage = {
      type: 'package_update',
      data: packageData,
      timestamp: new Date().toISOString(),
      userId: packageData.clientId
    }

    // Notify admin dashboard
    this.broadcast({
      ...message,
      userType: 'admin'
    })

    // Notify specific client
    this.sendToUser(packageData.clientId, {
      ...message,
      userType: 'client'
    })

    // Notify assigned driver if any
    if (packageData.livreurId) {
      this.sendToUser(packageData.livreurId, {
        ...message,
        userType: 'driver'
      })
    }
  }

  // Delivery assignment - sync between admin and driver
  notifyDeliveryUpdate(deliveryData: any) {
    const message: WebSocketMessage = {
      type: 'delivery_update',
      data: deliveryData,
      timestamp: new Date().toISOString()
    }

    // Notify admin dashboard
    this.broadcast({
      ...message,
      userType: 'admin'
    })

    // Notify assigned driver
    this.sendToUser(deliveryData.driverId, {
      ...message,
      userType: 'driver'
    })
  }

  // User approval/rejection - notify user and admin
  notifyUserUpdate(userData: any) {
    const message: WebSocketMessage = {
      type: 'user_update',
      data: userData,
      timestamp: new Date().toISOString()
    }

    // Notify admin dashboard
    this.broadcast({
      ...message,
      userType: 'admin'
    })

    // Notify specific user
    this.sendToUser(userData.id, message)
  }

  // Storage updates - notify relevant parties
  notifyStorageUpdate(storageData: any) {
    const message: WebSocketMessage = {
      type: 'storage_update',
      data: storageData,
      timestamp: new Date().toISOString()
    }

    // Notify admin dashboard
    this.broadcast({
      ...message,
      userType: 'admin'
    })

    // Notify clients with packages in affected storage zone
    if (storageData.affectedPackages) {
      storageData.affectedPackages.forEach((pkg: any) => {
        this.sendToUser(pkg.clientId, {
          ...message,
          userType: 'client',
          data: { ...storageData, relevantPackage: pkg }
        })
      })
    }
  }

  // Send notification to user
  sendNotification(notification: any) {
    const message: WebSocketMessage = {
      type: 'notification',
      data: notification,
      timestamp: new Date().toISOString(),
      userId: notification.userId,
      userType: notification.userType
    }

    // Send to specific user
    this.sendToUser(notification.userId, message)

    // Also notify admin if it's important
    if (notification.priority === 'urgent') {
      this.broadcast({
        ...message,
        userType: 'admin'
      })
    }
  }
}

// Integration helpers for API routes
export const syncService = DashboardSyncService.getInstance()

// Helper functions to integrate with existing API routes
export const integrationHelpers = {
  
  // Call this when a package is created/updated
  onPackageChange: (packageData: any, action: 'created' | 'updated' | 'deleted') => {
    syncService.notifyPackageUpdate({
      ...packageData,
      action
    })

    // Create notification for client
    if (action === 'updated' && packageData.status === 'in_transit') {
      syncService.sendNotification({
        userId: packageData.clientId,
        userType: 'client',
        type: 'delivery_update',
        title: 'حالة الطرد محدثة',
        message: `طردك #${packageData.trackingNumber} الآن في الطريق للتسليم`,
        priority: 'medium',
        actionRequired: false
      })
    }
  },

  // Call this when a delivery is assigned/updated
  onDeliveryChange: (deliveryData: any, action: 'assigned' | 'started' | 'completed') => {
    syncService.notifyDeliveryUpdate({
      ...deliveryData,
      action
    })

    // Create notification for driver
    if (action === 'assigned') {
      syncService.sendNotification({
        userId: deliveryData.driverId,
        userType: 'driver',
        type: 'delivery_update',
        title: 'مهمة تسليم جديدة',
        message: `تم تعيين مهمة تسليم جديدة لك`,
        priority: 'high',
        actionRequired: true
      })
    }
  },

  // Call this when a user is approved/rejected
  onUserStatusChange: (userData: any, action: 'approved' | 'rejected') => {
    syncService.notifyUserUpdate({
      ...userData,
      action
    })

    // Create notification for user
    const message = action === 'approved' 
      ? 'تم قبول طلب التسجيل الخاص بك. يمكنك الآن استخدام الخدمة'
      : `تم رفض طلب التسجيل الخاص بك. السبب: ${userData.rejectionReason}`

    syncService.sendNotification({
      userId: userData.id,
      userType: userData.userType,
      type: 'user_update',
      title: action === 'approved' ? 'تم قبول طلبك' : 'تم رفض طلبك',
      message,
      priority: action === 'approved' ? 'medium' : 'high',
      actionRequired: action === 'rejected'
    })
  },

  // Call this when storage is updated
  onStorageChange: (storageData: any, action: 'capacity_warning' | 'package_moved' | 'settings_updated') => {
    syncService.notifyStorageUpdate({
      ...storageData,
      action
    })

    // Create admin notification for capacity warnings
    if (action === 'capacity_warning') {
      syncService.sendNotification({
        userId: 'admin',
        userType: 'admin',
        type: 'system_alert',
        title: 'تحذير سعة التخزين',
        message: `منطقة التخزين ${storageData.name} وصلت إلى ${storageData.utilizationRate}% من سعتها`,
        priority: 'urgent',
        actionRequired: true
      })
    }
  }
}

// Example WebSocket endpoint implementation (for Next.js API routes)
export default function websocketHandler(req: any, res: any) {
  if (req.method === 'GET') {
    // This would set up WebSocket connection in a real implementation
    // For Next.js, you might use a separate WebSocket server or Socket.io
    
    return res.status(200).json({
      message: 'WebSocket service available',
      endpoints: {
        connect: '/ws/connect',
        subscribe: '/ws/subscribe',
        unsubscribe: '/ws/unsubscribe'
      }
    })
  }

  return res.status(405).json({ error: 'Method not allowed' })
}

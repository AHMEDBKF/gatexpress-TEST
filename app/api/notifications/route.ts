import { NextRequest, NextResponse } from 'next/server'

// Mock database for notifications
let notifications = [
  {
    id: "NOT001",
    userId: "1",
    userType: "client", // client, driver, admin
    type: "storage_reminder", // storage_reminder, delivery_update, payment_due, system_alert
    title: "تذكير انتهاء فترة التخزين",
    message: "سينتهي تخزين طردك #GEX2025012201 خلال يومين. يرجى ترتيب التسليم أو تمديد فترة التخزين.",
    status: "unread", // unread, read, archived
    priority: "medium", // low, medium, high, urgent
    createdAt: "2025-01-22T10:00:00",
    readAt: null,
    actionRequired: true,
    actionType: "extend_storage", // extend_storage, schedule_delivery, make_payment
    relatedId: "PKG001", // Related package/delivery/user ID
    data: {
      packageId: "PKG001",
      trackingNumber: "GEX2025012201",
      expiryDate: "2025-01-24",
      storageFee: 25
    }
  },
  {
    id: "NOT002",
    userId: "3",
    userType: "driver",
    type: "delivery_update",
    title: "مهمة تسليم جديدة",
    message: "تم تعيين مهمة تسليم جديدة لك. الوجهة: فاس. موعد التسليم: اليوم 2:00 مساءً",
    status: "unread",
    priority: "high",
    createdAt: "2025-01-22T09:30:00",
    readAt: null,
    actionRequired: true,
    actionType: "accept_delivery",
    relatedId: "DEL002",
    data: {
      deliveryId: "DEL002",
      packages: ["PKG006"],
      destination: "فاس",
      estimatedTime: "2 ساعة"
    }
  },
  {
    id: "NOT003",
    userId: "admin",
    userType: "admin",
    type: "system_alert",
    title: "منطقة التخزين ممتلئة تقريباً",
    message: "منطقة التخزين الرئيسية وصلت إلى 85% من طاقتها الاستيعابية. يرجى التحقق من الطرود المعلقة.",
    status: "unread",
    priority: "urgent",
    createdAt: "2025-01-22T11:15:00",
    readAt: null,
    actionRequired: true,
    actionType: "manage_storage",
    relatedId: "ZONE001",
    data: {
      zoneId: "ZONE001",
      currentOccupancy: 85,
      capacity: 100,
      threshold: 80
    }
  }
]

// GET: Fetch notifications for a user or all notifications for admin
import { NextRequest, NextResponse } from 'next/server'
import { SupabaseService } from '@/lib/supabase-service'
import jwt from 'jsonwebtoken'

// Helper function to verify JWT token
function verifyToken(request: NextRequest) {
  const token = request.headers.get('Authorization')?.replace('Bearer ', '') ||
                request.cookies.get('auth-token')?.value

  if (!token) {
    throw new Error('Token not provided')
  }

  try {
    return jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret') as any
  } catch (error) {
    throw new Error('Invalid token')
  }
}

// GET - Get user notifications
export async function GET(request: NextRequest) {
  try {
    const decoded = verifyToken(request)
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '20')

    const result = await SupabaseService.getUserNotifications(decoded.userId, limit)

    if (!result.success) {
      return NextResponse.json({
        success: false,
        error: result.error
      }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      notifications: result.notifications
    })

  } catch (error: any) {
    console.error('Get notifications error:', error)
    return NextResponse.json({
      success: false,
      error: 'غير مصرح لك بالوصول'
    }, { status: 401 })
  }
}

// PUT - Mark notification as read
export async function PUT(request: NextRequest) {
  try {
    const decoded = verifyToken(request)
    const body = await request.json()
    const { notificationId } = body

    if (!notificationId) {
      return NextResponse.json({
        success: false,
        error: 'معرف الإشعار مطلوب'
      }, { status: 400 })
    }

    const result = await SupabaseService.markNotificationAsRead(notificationId)

    if (!result.success) {
      return NextResponse.json({
        success: false,
        error: result.error
      }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      message: 'تم تحديث الإشعار بنجاح',
      notification: result.notification
    })

  } catch (error: any) {
    console.error('Update notification error:', error)
    return NextResponse.json({
      success: false,
      error: error.message === 'Invalid token' ? 'غير مصرح لك بالوصول' : 'حدث خطأ أثناء تحديث الإشعار'
    }, { status: error.message === 'Invalid token' ? 401 : 500 })
  }
}

// POST - Create notification (admin only)
export async function POST(request: NextRequest) {
  try {
    const decoded = verifyToken(request)
    
    // Only admins can create notifications
    if (decoded.userType !== 'ADMIN') {
      return NextResponse.json({
        success: false,
        error: 'غير مصرح لك بإنشاء إشعارات'
      }, { status: 403 })
    }

    const body = await request.json()
    const { 
      userId, 
      title, 
      message, 
      type, 
      priority, 
      actionUrl, 
      expiresAt, 
      sentVia 
    } = body

    // Validation
    if (!userId || !title || !message) {
      return NextResponse.json({
        success: false,
        error: 'معرف المستخدم والعنوان والرسالة مطلوبة'
      }, { status: 400 })
    }

    const result = await SupabaseService.createNotification({
      userId,
      title,
      message,
      type,
      priority,
      actionUrl,
      expiresAt,
      sentVia
    })

    if (!result.success) {
      return NextResponse.json({
        success: false,
        error: result.error
      }, { status: 400 })
    }

    // Create audit log
    await SupabaseService.createAuditLog({
      userId: decoded.userId,
      action: 'NOTIFICATION_CREATED',
      entityType: 'NOTIFICATION',
      entityId: result.notification.id,
      newValues: { userId, title, type, priority },
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip'),
      userAgent: request.headers.get('user-agent')
    })

    return NextResponse.json({
      success: true,
      message: 'تم إنشاء الإشعار بنجاح',
      notification: result.notification
    })

  } catch (error: any) {
    console.error('Create notification error:', error)
    return NextResponse.json({
      success: false,
      error: error.message === 'Invalid token' ? 'غير مصرح لك بالوصول' : 'حدث خطأ أثناء إنشاء الإشعار'
    }, { status: error.message === 'Invalid token' ? 401 : 500 })
  }
}

// POST: Create new notification
export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    const newNotification = {
      id: `NOT${Date.now()}`,
      ...data,
      status: 'unread',
      createdAt: new Date().toISOString(),
      readAt: null
    }

    notifications.push(newNotification)

    // In a real app, you would trigger push notifications, emails, etc. here
    await sendNotification(newNotification)

    return NextResponse.json({
      success: true,
      message: 'Notification created successfully',
      notification: newNotification
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create notification' },
      { status: 500 }
    )
  }
}

// PUT: Update notification status (mark as read, archive, etc.)
export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { id, ids, action, ...updates } = data

    if (action === 'mark_all_read' && ids) {
      // Mark multiple notifications as read
      ids.forEach((notifId: string) => {
        const notificationIndex = notifications.findIndex(notif => notif.id === notifId)
        if (notificationIndex !== -1) {
          notifications[notificationIndex].status = 'read'
          notifications[notificationIndex].readAt = new Date().toISOString()
        }
      })

      return NextResponse.json({
        success: true,
        message: 'Notifications marked as read'
      })
    } else if (id) {
      // Update single notification
      const notificationIndex = notifications.findIndex(notif => notif.id === id)
      
      if (notificationIndex === -1) {
        return NextResponse.json(
          { success: false, error: 'Notification not found' },
          { status: 404 }
        )
      }

      const oldNotification = notifications[notificationIndex]
      notifications[notificationIndex] = { ...oldNotification, ...updates }

      // Set readAt timestamp when marking as read
      if (updates.status === 'read' && !oldNotification.readAt) {
        notifications[notificationIndex].readAt = new Date().toISOString()
      }

      return NextResponse.json({
        success: true,
        message: 'Notification updated successfully',
        notification: notifications[notificationIndex]
      })
    }

    return NextResponse.json(
      { success: false, error: 'Invalid request parameters' },
      { status: 400 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update notification' },
      { status: 500 }
    )
  }
}

// DELETE: Delete notification
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Notification ID is required' },
        { status: 400 }
      )
    }

    const notificationIndex = notifications.findIndex(notif => notif.id === id)
    if (notificationIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Notification not found' },
        { status: 404 }
      )
    }

    notifications.splice(notificationIndex, 1)

    return NextResponse.json({
      success: true,
      message: 'Notification deleted successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to delete notification' },
      { status: 500 }
    )
  }
}

// Helper function to send notifications (mock implementation)
async function sendNotification(notification: any) {
  // In a real implementation, this would:
  // 1. Send push notifications to mobile apps
  // 2. Send emails for important notifications
  // 3. Send SMS for urgent notifications
  // 4. Update real-time WebSocket connections
  
  console.log('Sending notification:', notification.title)
  
  // Mock email sending
  if (notification.priority === 'urgent') {
    console.log('Sending urgent email notification')
  }
  
  // Mock WebSocket update
  console.log('Broadcasting to WebSocket clients')
}

// Helper function to create storage reminder notifications
export async function createStorageReminder(packageData: any) {
  const notification = {
    userId: packageData.clientId,
    userType: "client",
    type: "storage_reminder",
    title: "تذكير انتهاء فترة التخزين",
    message: `سينتهي تخزين طردك #${packageData.trackingNumber} خلال يومين. يرجى ترتيب التسليم أو تمديد فترة التخزين.`,
    priority: "medium",
    actionRequired: true,
    actionType: "extend_storage",
    relatedId: packageData.id,
    data: {
      packageId: packageData.id,
      trackingNumber: packageData.trackingNumber,
      expiryDate: packageData.storageEndDate,
      storageFee: packageData.storageFee
    }
  }

  // This would be called from a cron job or background process
  // to send automatic reminders
  await fetch('/api/notifications', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(notification)
  })
}

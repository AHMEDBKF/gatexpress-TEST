import { NextRequest, NextResponse } from 'next/server'
import { SupabaseService } from '@/lib/supabase-service'
import jwt from 'jsonwebtoken'

// Mock database for notifications
let notifications = [
  {
    id: "NOT001",
    userId: "1",
    userType: "client",
    type: "storage_reminder",
    title: "تذكير انتهاء فترة التخزين",
    message: "سينتهي تخزين طردك #GEX2025012201 خلال يومين. يرجى ترتيب التسليم أو تمديد فترة التخزين.",
    status: "unread",
    priority: "medium",
    createdAt: "2025-01-22T10:00:00",
    readAt: null as string | null,
    actionRequired: true,
    actionType: "extend_storage",
    relatedId: "PKG001",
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
    readAt: null as string | null,
    actionRequired: true,
    actionType: "accept_delivery",
    relatedId: "DEL002",
    data: {
      deliveryId: "DEL002",
      packages: ["PKG006"],
      destination: "فاس",
      estimatedTime: "2 ساعة"
    }
  }
]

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
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const userType = searchParams.get('userType')
    const limit = parseInt(searchParams.get('limit') || '20')

    let userNotifications = notifications

    if (userId) {
      userNotifications = notifications.filter(notif => 
        notif.userId === userId || notif.userId === 'all'
      )
    }

    if (userType) {
      userNotifications = userNotifications.filter(notif => 
        notif.userType === userType || notif.userType === 'all'
      )
    }

    return NextResponse.json({
      success: true,
      notifications: userNotifications.slice(0, limit)
    })

  } catch (error: any) {
    console.error('Get notifications error:', error)
    return NextResponse.json({
      success: false,
      error: 'فشل في جلب الإشعارات'
    }, { status: 500 })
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
      readAt: null as string | null
    }

    notifications.push(newNotification)

    return NextResponse.json({
      success: true,
      message: 'تم إنشاء الإشعار بنجاح',
      notification: newNotification
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'فشل في إنشاء الإشعار' },
      { status: 500 }
    )
  }
}

// PUT: Update notification status
export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { id, ids, action, ...updates } = data

    if (action === 'mark_all_read' && ids) {
      ids.forEach((notifId: string) => {
        const notificationIndex = notifications.findIndex(notif => notif.id === notifId)
        if (notificationIndex !== -1) {
          notifications[notificationIndex].status = 'read'
          notifications[notificationIndex].readAt = new Date().toISOString()
        }
      })

      return NextResponse.json({
        success: true,
        message: 'تم تحديث الإشعارات'
      })
    } else if (id) {
      const notificationIndex = notifications.findIndex(notif => notif.id === id)
      
      if (notificationIndex === -1) {
        return NextResponse.json(
          { success: false, error: 'الإشعار غير موجود' },
          { status: 404 }
        )
      }

      const oldNotification = notifications[notificationIndex]
      notifications[notificationIndex] = { ...oldNotification, ...updates }

      if (updates.status === 'read' && !oldNotification.readAt) {
        notifications[notificationIndex].readAt = new Date().toISOString()
      }

      return NextResponse.json({
        success: true,
        message: 'تم تحديث الإشعار بنجاح',
        notification: notifications[notificationIndex]
      })
    }

    return NextResponse.json(
      { success: false, error: 'معاملات الطلب غير صحيحة' },
      { status: 400 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'فشل في تحديث الإشعار' },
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
        { success: false, error: 'معرف الإشعار مطلوب' },
        { status: 400 }
      )
    }

    const notificationIndex = notifications.findIndex(notif => notif.id === id)
    if (notificationIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'الإشعار غير موجود' },
        { status: 404 }
      )
    }

    notifications.splice(notificationIndex, 1)

    return NextResponse.json({
      success: true,
      message: 'تم حذف الإشعار بنجاح'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'فشل في حذف الإشعار' },
      { status: 500 }
    )
  }
}

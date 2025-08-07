import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/database'
import { adminOnly, AuthenticatedRequest } from '@/lib/auth-middleware'
import { hashPassword, validatePasswordStrength } from '@/lib/password'
import { integrationHelpers } from '@/lib/websocket-service'
import { UserType, UserStatus } from '@prisma/client'

// Get users with filtering, pagination, and analytics
async function getUsers(request: AuthenticatedRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status') as UserStatus | null
    const userType = searchParams.get('userType') as UserType | null
    const analytics = searchParams.get('analytics')
    const search = searchParams.get('search')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')

    // Return analytics if requested
    if (analytics === 'true') {
      const analyticsData = await getUserAnalytics()
      return NextResponse.json({
        success: true,
        analytics: analyticsData
      })
    }

    // Build where clause for filtering
    const where: any = {}
    
    // Search filter
    if (search) {
      where.OR = [
        { fullName: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
        { phone: { contains: search } },
        { city: { contains: search, mode: 'insensitive' } }
      ]
    }

    // Status filter
    if (status && status !== 'ALL') {
      where.status = status
    }

    // User type filter
    if (userType && userType !== 'ALL') {
      where.userType = userType
    }

    // Get total count for pagination
    const totalCount = await prisma.user.count({ where })

    // Get users with pagination
    const users = await prisma.user.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        fullName: true,
        email: true,
        phone: true,
        userType: true,
        status: true,
        createdAt: true,
        updatedAt: true,
        city: true,
        address: true,
        rejectionReason: true,
        licenseNumber: true,
        vehicleType: true,
        vehiclePlate: true,
        lastLogin: true
      }
    })

    // Get stats for dashboard
    const [totalUsers, pendingCount, activeCount, rejectedCount, suspendedCount, clientCount, driverCount] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { status: 'PENDING' } }),
      prisma.user.count({ where: { status: 'ACTIVE' } }),
      prisma.user.count({ where: { status: 'REJECTED' } }),
      prisma.user.count({ where: { status: 'SUSPENDED' } }),
      prisma.user.count({ where: { userType: 'CLIENT' } }),
      prisma.user.count({ where: { userType: 'DRIVER' } })
    ])

    const stats = {
      total: totalUsers,
      filtered: totalCount,
      pending: pendingCount,
      active: activeCount,
      rejected: rejectedCount,
      suspended: suspendedCount,
      clients: clientCount,
      drivers: driverCount,
      currentPage: page,
      totalPages: Math.ceil(totalCount / limit),
      hasNextPage: page * limit < totalCount,
      hasPrevPage: page > 1
    }

    return NextResponse.json({
      success: true,
      data: users,
      stats
    })
  } catch (error) {
    console.error('Error fetching users:', error)
    return NextResponse.json(
      { success: false, message: 'فشل في جلب البيانات' },
      { status: 500 }
    )
  }
}

// Update user (approve, reject, suspend, activate, update profile)
async function updateUser(request: AuthenticatedRequest) {
  try {
    const body = await request.json()
    const { userId, action, rejectionReason, userData } = body

    // Validate required fields
    if (!userId) {
      return NextResponse.json(
        { success: false, message: 'معرف المستخدم مطلوب' },
        { status: 400 }
      )
    }

    // Find user
    const user = await prisma.user.findUnique({
      where: { id: userId }
    })

    if (!user) {
      return NextResponse.json(
        { success: false, message: 'المستخدم غير موجود' },
        { status: 404 }
      )
    }

    // Handle status change actions
    if (action) {
      const validActions = ['approve', 'reject', 'suspend', 'activate']
      if (!validActions.includes(action)) {
        return NextResponse.json(
          { success: false, message: 'إجراء غير صحيح' },
          { status: 400 }
        )
      }

      // Determine new status
      let newStatus: UserStatus
      let newRejectionReason: string | null = null

      switch (action) {
        case 'approve':
        case 'activate':
          newStatus = 'ACTIVE'
          break
        case 'reject':
          newStatus = 'REJECTED'
          newRejectionReason = rejectionReason || 'لم يتم تحديد السبب'
          break
        case 'suspend':
          newStatus = 'SUSPENDED'
          newRejectionReason = rejectionReason || 'تم إيقاف الحساب'
          break
        default:
          throw new Error('Invalid action')
      }

      // Update user status
      const updatedUser = await prisma.user.update({
        where: { id: userId },
        data: {
          status: newStatus,
          rejectionReason: newRejectionReason,
          updatedAt: new Date()
        }
      })

      // Real-time synchronization
      if (action === 'approve' || action === 'activate') {
        integrationHelpers.onUserStatusChange(updatedUser, 'approved')
      } else if (action === 'reject' || action === 'suspend') {
        integrationHelpers.onUserStatusChange(updatedUser, 'rejected')
      }

      // Send status email notification
      await sendUserStatusEmail(updatedUser, action)

      console.log(`User ${updatedUser.fullName} has been ${action}d`)

      return NextResponse.json({
        success: true,
        message: getSuccessMessage(action),
        data: updatedUser
      })
    }

    // Handle profile update
    if (userData) {
      const validationErrors = validateUserData(userData, true)
      if (validationErrors.length > 0) {
        return NextResponse.json(
          { success: false, message: 'بيانات غير صحيحة', errors: validationErrors },
          { status: 400 }
        )
      }

      // Update user data
      const updatedUser = await prisma.user.update({
        where: { id: userId },
        data: {
          ...userData,
          updatedAt: new Date()
        }
      })

      return NextResponse.json({
        success: true,
        message: 'تم تحديث بيانات المستخدم بنجاح',
        data: updatedUser
      })
    }

    return NextResponse.json(
      { success: false, message: 'لم يتم تحديد إجراء صحيح' },
      { status: 400 }
    )
  } catch (error) {
    console.error('Error updating user:', error)
    return NextResponse.json(
      { success: false, message: 'فشل في تحديث المستخدم' },
      { status: 500 }
    )
  }
}

// Create new user (manual registration by admin)
async function createUser(request: AuthenticatedRequest) {
  try {
    const userData = await request.json()

    // Validate user data
    const validationErrors = validateUserData(userData)
    if (validationErrors.length > 0) {
      return NextResponse.json(
        { success: false, message: 'بيانات غير صحيحة', errors: validationErrors },
        { status: 400 }
      )
    }

    // Check for duplicate email
    const existingUser = await prisma.user.findUnique({
      where: { email: userData.email }
    })

    if (existingUser) {
      return NextResponse.json(
        { success: false, message: 'البريد الإلكتروني مستخدم بالفعل' },
        { status: 409 }
      )
    }

    // Validate password if provided
    if (userData.password) {
      const passwordValidation = validatePasswordStrength(userData.password)
      if (!passwordValidation.isValid) {
        return NextResponse.json(
          { success: false, message: 'كلمة المرور غير قوية بما فيه الكفاية', errors: passwordValidation.errors },
          { status: 400 }
        )
      }
      userData.password = await hashPassword(userData.password)
    }

    // Create new user
    const newUser = await prisma.user.create({
      data: {
        ...userData,
        status: userData.status || 'PENDING',
        userType: userData.userType || 'CLIENT'
      }
    })

    // Send welcome notification if approved
    if (newUser.status === 'ACTIVE') {
      integrationHelpers.onUserStatusChange(newUser, 'approved')
    }

    // Remove password from response
    const { password, ...userResponse } = newUser

    return NextResponse.json({
      success: true,
      message: 'تم إنشاء المستخدم بنجاح',
      data: userResponse
    })
  } catch (error) {
    console.error('Error creating user:', error)
    return NextResponse.json(
      { success: false, message: 'فشل في إنشاء المستخدم' },
      { status: 500 }
    )
  }
}

// Helper functions
async function getUserAnalytics() {
  try {
    const [
      totalUsers,
      newUsersThisMonth,
      activeUsers,
      pendingApprovals,
      userGrowth,
      userTypeDistribution,
      statusDistribution
    ] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({
        where: {
          createdAt: {
            gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
          }
        }
      }),
      prisma.user.count({ where: { status: 'ACTIVE' } }),
      prisma.user.count({ where: { status: 'PENDING' } }),
      getUserGrowthData(),
      getUserTypeDistribution(),
      getUserStatusDistribution()
    ])

    return {
      totalUsers,
      newUsersThisMonth,
      activeUsers,
      pendingApprovals,
      userGrowth,
      userTypeDistribution,
      statusDistribution
    }
  } catch (error) {
    console.error('Error fetching user analytics:', error)
    throw error
  }
}

async function getUserGrowthData() {
  const sixMonthsAgo = new Date()
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)

  const users = await prisma.user.findMany({
    where: {
      createdAt: { gte: sixMonthsAgo }
    },
    select: { createdAt: true }
  })

  // Group by month
  const monthlyData = users.reduce((acc, user) => {
    const month = user.createdAt.toISOString().slice(0, 7) // YYYY-MM
    acc[month] = (acc[month] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  return Object.entries(monthlyData).map(([month, count]) => ({
    month,
    count
  }))
}

async function getUserTypeDistribution() {
  const distribution = await prisma.user.groupBy({
    by: ['userType'],
    _count: true
  })

  return distribution.map(item => ({
    type: item.userType,
    count: item._count
  }))
}

async function getUserStatusDistribution() {
  const distribution = await prisma.user.groupBy({
    by: ['status'],
    _count: true
  })

  return distribution.map(item => ({
    status: item.status,
    count: item._count
  }))
}

function validateUserData(userData: any, isUpdate = false) {
  const errors: string[] = []

  if (!isUpdate) {
    if (!userData.fullName || userData.fullName.trim().length < 2) {
      errors.push('الاسم الكامل مطلوب ويجب أن يكون أكثر من حرفين')
    }

    if (!userData.email || !/\S+@\S+\.\S+/.test(userData.email)) {
      errors.push('البريد الإلكتروني غير صحيح')
    }

    if (!userData.phone || !/^\+?[1-9]\d{1,14}$/.test(userData.phone)) {
      errors.push('رقم الهاتف غير صحيح')
    }
  }

  if (userData.userType && !['CLIENT', 'DRIVER', 'ADMIN'].includes(userData.userType)) {
    errors.push('نوع المستخدم غير صحيح')
  }

  if (userData.status && !['PENDING', 'ACTIVE', 'REJECTED', 'SUSPENDED'].includes(userData.status)) {
    errors.push('حالة المستخدم غير صحيحة')
  }

  if (userData.userType === 'DRIVER') {
    if (!userData.licenseNumber) {
      errors.push('رقم الرخصة مطلوب للسائقين')
    }
    if (!userData.vehicleType) {
      errors.push('نوع المركبة مطلوب للسائقين')
    }
    if (!userData.vehiclePlate) {
      errors.push('رقم لوحة المركبة مطلوب للسائقين')
    }
  }

  return errors
}

async function sendUserStatusEmail(user: any, action: string) {
  // TODO: Implement email sending logic
  console.log(`Sending ${action} email to ${user.email}`)
  // This would integrate with an email service like SendGrid, AWS SES, etc.
}

function getSuccessMessage(action: string): string {
  const messages = {
    approve: 'تم قبول المستخدم بنجاح',
    reject: 'تم رفض المستخدم',
    suspend: 'تم إيقاف المستخدم',
    activate: 'تم تفعيل المستخدم'
  }
  return messages[action as keyof typeof messages] || 'تم تحديث المستخدم'
}

// Export with authentication middleware
export const GET = adminOnly(getUsers)
export const PUT = adminOnly(updateUser)
export const POST = adminOnly(createUser)

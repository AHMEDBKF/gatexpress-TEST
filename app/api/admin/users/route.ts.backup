import { NextRequest, NextResponse } from 'next/server'
import { integrationHelpers } from '@/lib/websocket-service'
import { handleDatabaseError, createErrorResponse } from '@/lib/error-handler'

// Mock database - في التطبيق الحقيقي، هذا سيكون قاعدة بيانات حقيقية
let users = [
  {
    id: "1",
    fullName: "أحمد محمد الحسني",
    email: "ahmed.hassan@email.com",
    phone: "+212612345678",
    userType: "client",
    status: "pending", // pending, active, rejected
    createdAt: "2025-01-22",
    city: "الدار البيضاء",
    address: "حي المعاريف، شارع محمد الخامس",
    rejectionReason: null
  },
  {
    id: "2",
    fullName: "فاطمة الزهراء العلوي",
    email: "fatima.alaoui@email.com",
    phone: "+212623456789",
    userType: "client",
    status: "pending",
    createdAt: "2025-01-22",
    city: "الرباط",
    address: "حي أكدال، شارع الأمير مولاي عبد الله",
    rejectionReason: null
  },
  {
    id: "3",
    fullName: "يوسف بن علي السائق",
    email: "youssef.driver@email.com",
    phone: "+212634567890",
    userType: "livreur",
    status: "pending",
    createdAt: "2025-01-21",
    city: "فاس",
    address: "حي النرجس، زنقة الياسمين",
    licenseNumber: "ABC123456",
    vehicleType: "van",
    vehiclePlate: "123456 ب",
    rejectionReason: null
  },
  {
    id: "4",
    fullName: "مريم الإدريسي",
    email: "maryam.idrisi@email.com",
    phone: "+212645678901",
    userType: "client",
    status: "active",
    createdAt: "2025-01-15",
    city: "مراكش",
    address: "حي جليز، شارع محمد السادس",
    rejectionReason: null
  },
  {
    id: "5",
    fullName: "حسن بن محمد",
    email: "hassan.driver@email.com",
    phone: "+212656789012",
    userType: "livreur",
    status: "rejected",
    createdAt: "2025-01-20",
    city: "طنجة",
    address: "حي السلام، شارع الوحدة",
    licenseNumber: "DEF789012",
    vehicleType: "motorcycle",
    vehiclePlate: "789012 ط",
    rejectionReason: "أوراق الترخيص غير مكتملة"
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const userType = searchParams.get('userType')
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

    let filteredUsers = users

    // تصفية حسب البحث
    if (search) {
      const searchLower = search.toLowerCase()
      filteredUsers = filteredUsers.filter(user => 
        user.fullName.toLowerCase().includes(searchLower) ||
        user.email.toLowerCase().includes(searchLower) ||
        user.phone.includes(search) ||
        user.city?.toLowerCase().includes(searchLower)
      )
    }

    // تصفية حسب الحالة
    if (status && status !== 'all') {
      filteredUsers = filteredUsers.filter(user => user.status === status)
    }

    // تصفية حسب نوع المستخدم
    if (userType && userType !== 'all') {
      filteredUsers = filteredUsers.filter(user => user.userType === userType)
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedUsers = filteredUsers.slice(startIndex, endIndex)

    const stats = {
      total: users.length,
      filtered: filteredUsers.length,
      pending: users.filter(u => u.status === 'pending').length,
      active: users.filter(u => u.status === 'active').length,
      rejected: users.filter(u => u.status === 'rejected').length,
      suspended: users.filter(u => u.status === 'suspended').length,
      clients: users.filter(u => u.userType === 'client').length,
      drivers: users.filter(u => u.userType === 'livreur').length,
      currentPage: page,
      totalPages: Math.ceil(filteredUsers.length / limit),
      hasNextPage: endIndex < filteredUsers.length,
      hasPrevPage: page > 1
    }

    return NextResponse.json({
      success: true,
      data: paginatedUsers,
      stats
    })
  } catch (error) {
    const apiError = handleDatabaseError(error)
    return createErrorResponse(apiError)
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, action, rejectionReason, userData } = body

    // التحقق من صحة البيانات
    if (!userId) {
      return NextResponse.json(
        { success: false, message: 'معرف المستخدم مطلوب' },
        { status: 400 }
      )
    }

    // البحث عن المستخدم
    const userIndex = users.findIndex(user => user.id === userId)
    if (userIndex === -1) {
      return NextResponse.json(
        { success: false, message: 'المستخدم غير موجود' },
        { status: 404 }
      )
    }

    // Handle different actions
    if (action) {
      // Status change actions
      if (!['approve', 'reject', 'suspend', 'activate'].includes(action)) {
        return NextResponse.json(
          { success: false, message: 'إجراء غير صحيح' },
          { status: 400 }
        )
      }

      // تحديث حالة المستخدم
      if (action === 'approve') {
        users[userIndex].status = 'active'
        users[userIndex].rejectionReason = null
      } else if (action === 'reject') {
        users[userIndex].status = 'rejected'
        users[userIndex].rejectionReason = rejectionReason || 'لم يتم تحديد السبب'
      } else if (action === 'suspend') {
        users[userIndex].status = 'suspended'
        users[userIndex].rejectionReason = rejectionReason || 'تم إيقاف الحساب'
      } else if (action === 'activate') {
        users[userIndex].status = 'active'
        users[userIndex].rejectionReason = null
      }

      // إرسال إشعار فوري للمستخدم ومزامنة البيانات
      const updatedUser = users[userIndex]
      
      // Real-time synchronization across dashboards
      if (action === 'approve' || action === 'activate') {
        integrationHelpers.onUserStatusChange(updatedUser, 'approved')
      } else if (action === 'reject' || action === 'suspend') {
        integrationHelpers.onUserStatusChange(updatedUser, 'rejected')
      }
      
      // في التطبيق الحقيقي، ستقوم بإرسال إيميل للمستخدم هنا
      await sendUserStatusEmail(updatedUser, action)
      
      console.log(`User ${updatedUser.fullName} has been ${action}d`)

      return NextResponse.json({
        success: true,
        message: getSuccessMessage(action),
        data: updatedUser
      })
    } else if (userData) {
      // Profile update
      const validationErrors = validateUserData(userData, true)
      if (validationErrors.length > 0) {
        return NextResponse.json(
          { success: false, message: 'بيانات غير صحيحة', errors: validationErrors },
          { status: 400 }
        )
      }

      // Update user data
      users[userIndex] = { ...users[userIndex], ...userData, updatedAt: new Date().toISOString() }

      return NextResponse.json({
        success: true,
        message: 'تم تحديث بيانات المستخدم بنجاح',
        data: users[userIndex]
      })
    }

    return NextResponse.json(
      { success: false, message: 'لم يتم تحديد إجراء صحيح' },
      { status: 400 }
    )
  } catch (error) {
    const apiError = handleDatabaseError(error)
    return createErrorResponse(apiError)
  }
}

// POST: Create new user (manual registration by admin)
export async function POST(request: NextRequest) {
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
    const existingUser = users.find(user => user.email === userData.email)
    if (existingUser) {
      return NextResponse.json(
        { success: false, message: 'البريد الإلكتروني مستخدم بالفعل' },
        { status: 409 }
      )
    }

    // Create new user
    const newUser = {
      id: `${Date.now()}`,
      ...userData,
      status: userData.status || 'pending',
      createdAt: new Date().toISOString().split('T')[0],
      rejectionReason: null
    }

    users.push(newUser)

    // Send welcome notification (treat as pending approval)
    if (newUser.status === 'active') {
      integrationHelpers.onUserStatusChange(newUser, 'approved')
    }

    return NextResponse.json({
      success: true,
      message: 'تم إنشاء المستخدم بنجاح',
      data: newUser
    })
  } catch (error) {
    const apiError = handleDatabaseError(error)
    return createErrorResponse(apiError)
  }
}

// DELETE: Soft delete user (deactivate)
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        { success: false, message: 'معرف المستخدم مطلوب' },
        { status: 400 }
      )
    }

    const userIndex = users.findIndex(user => user.id === userId)
    if (userIndex === -1) {
      return NextResponse.json(
        { success: false, message: 'المستخدم غير موجود' },
        { status: 404 }
      )
    }

    // Soft delete - change status instead of removing
    users[userIndex].status = 'suspended'
    users[userIndex].rejectionReason = 'تم حذف الحساب بواسطة الإدارة'
    // Add deletedAt field dynamically
    ;(users[userIndex] as any).deletedAt = new Date().toISOString()

    // Notify about account deactivation
    integrationHelpers.onUserStatusChange(users[userIndex], 'rejected')

    return NextResponse.json({
      success: true,
      message: 'تم إلغاء تفعيل المستخدم بنجاح'
    })
  } catch (error) {
    console.error('Error deleting user:', error)
    return NextResponse.json(
      { success: false, message: 'فشل في حذف المستخدم' },
      { status: 500 }
    )
  }
}

// Helper function to send email notifications
async function sendUserStatusEmail(user: any, action: string) {
  // في التطبيق الحقيقي، هذا سيتم تنفيذه باستخدام خدمة إيميل حقيقية
  const emailData = {
    to: user.email,
    subject: action === 'approve' ? 'تم قبول طلب التسجيل' : 'تم رفض طلب التسجيل',
    template: action === 'approve' ? 'user-approved' : 'user-rejected',
    data: {
      fullName: user.fullName,
      userType: user.userType === 'client' ? 'عميل' : 'سائق',
      rejectionReason: user.rejectionReason,
      loginUrl: `${process.env.NEXT_PUBLIC_APP_URL}/login`,
      supportEmail: 'support@gatexpress.ma'
    }
  }

  // Mock email service call
  console.log('Sending email notification:', emailData)
  
  // في التطبيق الحقيقي:
  // await emailService.send(emailData)
  
  return true
}

// Helper function to get user analytics
export async function getUserAnalytics() {
  const analytics = {
    totalUsers: users.length,
    usersByStatus: {
      pending: users.filter(u => u.status === 'pending').length,
      active: users.filter(u => u.status === 'active').length,
      rejected: users.filter(u => u.status === 'rejected').length,
      suspended: users.filter(u => u.status === 'suspended').length
    },
    usersByType: {
      clients: users.filter(u => u.userType === 'client').length,
      drivers: users.filter(u => u.userType === 'livreur').length
    },
    recentRegistrations: users.filter(u => {
      const createdDate = new Date(u.createdAt)
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      return createdDate >= weekAgo
    }).length,
    pendingApprovals: users.filter(u => u.status === 'pending').length,
    approvalRate: users.length > 0 ? 
      Math.round((users.filter(u => u.status === 'active').length / users.length) * 100) : 0
  }

  return analytics
}

// Helper function to validate user data
function validateUserData(userData: any, isUpdate = false) {
  const errors = []

  if (!isUpdate) {
    if (!userData.fullName || userData.fullName.trim().length < 2) {
      errors.push('الاسم الكامل مطلوب ويجب أن يكون أكثر من حرفين')
    }

    if (!userData.email || !isValidEmail(userData.email)) {
      errors.push('البريد الإلكتروني غير صحيح')
    }

    if (!userData.phone || !isValidPhoneNumber(userData.phone)) {
      errors.push('رقم الهاتف غير صحيح')
    }

    if (!userData.userType || !['client', 'livreur'].includes(userData.userType)) {
      errors.push('نوع المستخدم غير صحيح')
    }
  }

  // Driver-specific validation
  if (userData.userType === 'livreur') {
    if (!userData.licenseNumber) {
      errors.push('رقم رخصة القيادة مطلوب للسائقين')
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

function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

function isValidPhoneNumber(phone: string): boolean {
  // Moroccan phone number validation
  const phoneRegex = /^(\+212|0)[5-7][0-9]{8}$/
  return phoneRegex.test(phone.replace(/\s/g, ''))
}

function getSuccessMessage(action: string): string {
  switch (action) {
    case 'approve':
      return 'تم قبول المستخدم بنجاح'
    case 'reject':
      return 'تم رفض المستخدم'
    case 'suspend':
      return 'تم إيقاف المستخدم مؤقتاً'
    case 'activate':
      return 'تم تفعيل المستخدم بنجاح'
    default:
      return 'تم تحديث حالة المستخدم'
  }
}

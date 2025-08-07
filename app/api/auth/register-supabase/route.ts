import { NextRequest, NextResponse } from 'next/server'
import { SupabaseService } from '@/lib/supabase-service'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    console.log('Registration attempt:', { 
      email: body.email, 
      userType: body.userType, 
      fullName: body.fullName 
    })

    // Validation
    if (!body.email || !body.password || !body.fullName || !body.userType) {
      return NextResponse.json({
        success: false,
        message: 'جميع الحقول مطلوبة'
      }, { status: 400 })
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      return NextResponse.json({
        success: false,
        message: 'صيغة البريد الإلكتروني غير صحيحة'
      }, { status: 400 })
    }

    // Password validation
    if (body.password.length < 6) {
      return NextResponse.json({
        success: false,
        message: 'كلمة المرور يجب أن تكون على الأقل 6 أحرف'
      }, { status: 400 })
    }

    // User type validation
    if (!['CLIENT', 'DRIVER', 'ADMIN'].includes(body.userType)) {
      return NextResponse.json({
        success: false,
        message: 'نوع المستخدم غير صحيح'
      }, { status: 400 })
    }

    console.log('User registration data validated:', {
      fullName: body.fullName,
      email: body.email,
      password: body.password,
      phone: body.phone,
      userType: body.userType,
      city: body.city,
      address: body.address
    })

    // Prepare user data
    const userData = {
      email: body.email.toLowerCase(),
      password: body.password,
      fullName: body.fullName,
      phone: body.phone || '',
      address: body.address || '',
      city: body.city || '',
      userType: body.userType
    }

    // Add driver-specific fields if userType is DRIVER
    if (body.userType === 'DRIVER') {
      Object.assign(userData, {
        licenseNumber: body.licenseNumber,
        licenseExpiry: body.licenseExpiry,
        vehicleType: body.vehicleType,
        vehiclePlate: body.vehiclePlate,
        vehicleModel: body.vehicleModel,
        vehicleYear: body.vehicleYear ? parseInt(body.vehicleYear) : undefined,
        bankAccount: body.bankAccount,
        emergencyContact: body.emergencyContact,
        emergencyPhone: body.emergencyPhone
      })
    }

    // Create user using Supabase
    const result = await SupabaseService.createUser(userData)

    if (!result.success) {
      return NextResponse.json({
        success: false,
        message: result.message
      }, { status: 400 })
    }

    // Create welcome notification
    if (result.user) {
      await SupabaseService.createNotification(
        result.user.id,
        'مرحباً بك في GateExpress! 🎉',
        `تم إنشاء حسابك بنجاح. ${body.userType === 'DRIVER' ? 'سيتم مراجعة طلبك قريباً.' : 'يمكنك الآن البدء في استخدام خدماتنا.'}`,
        'SUCCESS'
      )

      // Create audit log
      await SupabaseService.createAuditLog(
        result.user.id,
        'USER_REGISTERED',
        'users',
        result.user.id,
        null,
        { userType: body.userType, email: body.email },
        request.ip,
        request.headers.get('user-agent')
      )
    }

    return NextResponse.json({
      success: true,
      message: 'تم إنشاء الحساب بنجاح',
      user: {
        id: result.user?.id,
        email: result.user?.email,
        fullName: result.user?.full_name,
        userType: result.user?.user_type
      }
    })

  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json({
      success: false,
      message: 'حدث خطأ في الخادم. حاول مرة أخرى.'
    }, { status: 500 })
  }
}

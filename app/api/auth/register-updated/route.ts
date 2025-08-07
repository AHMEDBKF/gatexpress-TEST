import { NextRequest, NextResponse } from 'next/server'
import { SupabaseService } from '@/lib/supabase-service'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      email, 
      password, 
      fullName, 
      phone, 
      address, 
      city, 
      userType,
      postalCode,
      nationalId,
      dateOfBirth,
      gender,
      // Driver specific fields
      licenseNumber,
      licenseExpiry,
      licenseCategory,
      vehicleType,
      vehiclePlate,
      vehicleModel,
      vehicleYear,
      vehicleColor,
      bankAccount,
      rib,
      emergencyContact,
      emergencyPhone
    } = body

    // Validation
    if (!email || !password || !fullName || !phone || !address || !city || !userType) {
      return NextResponse.json({
        success: false,
        error: 'جميع الحقول المطلوبة يجب ملؤها'
      }, { status: 400 })
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({
        success: false,
        error: 'صيغة البريد الإلكتروني غير صحيحة'
      }, { status: 400 })
    }

    // Password strength validation
    if (password.length < 6) {
      return NextResponse.json({
        success: false,
        error: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'
      }, { status: 400 })
    }

    // Phone validation (Moroccan format)
    const phoneRegex = /^(\+212|0)[5-7]\d{8}$/
    if (!phoneRegex.test(phone)) {
      return NextResponse.json({
        success: false,
        error: 'صيغة رقم الهاتف غير صحيحة'
      }, { status: 400 })
    }

    // Driver-specific validation
    if (userType === 'DRIVER') {
      if (!licenseNumber || !licenseExpiry || !vehicleType || !vehiclePlate) {
        return NextResponse.json({
          success: false,
          error: 'جميع المعلومات المطلوبة للسائق يجب ملؤها'
        }, { status: 400 })
      }

      // Check license expiry
      const expiryDate = new Date(licenseExpiry)
      const today = new Date()
      if (expiryDate <= today) {
        return NextResponse.json({
          success: false,
          error: 'رخصة القيادة منتهية الصلاحية'
        }, { status: 400 })
      }
    }

    // Create user using SupabaseService
    const result = await SupabaseService.createUser({
      email,
      password,
      fullName,
      phone,
      address,
      city,
      userType,
      postalCode,
      nationalId,
      dateOfBirth,
      gender,
      // Driver specific fields
      licenseNumber,
      licenseExpiry,
      licenseCategory,
      vehicleType,
      vehiclePlate,
      vehicleModel,
      vehicleYear: vehicleYear ? parseInt(vehicleYear) : undefined,
      vehicleColor,
      bankAccount,
      rib,
      emergencyContact,
      emergencyPhone
    })

    if (!result.success) {
      return NextResponse.json({
        success: false,
        error: result.error
      }, { status: 400 })
    }

    // Create notification for new user
    await SupabaseService.createNotification({
      userId: result.user.id,
      title: 'مرحباً بك في GateExpress',
      message: userType === 'DRIVER' 
        ? 'تم إنشاء حسابك بنجاح. سيتم مراجعة طلبك والموافقة عليه قريباً.'
        : 'تم إنشاء حسابك بنجاح. يمكنك الآن البدء في استخدام خدماتنا.',
      type: 'SUCCESS',
      priority: 'HIGH'
    })

    // Create audit log
    await SupabaseService.createAuditLog({
      userId: result.user.id,
      action: 'USER_REGISTERED',
      entityType: 'USER',
      entityId: result.user.id,
      newValues: {
        email: result.user.email,
        userType: result.user.user_type,
        status: result.user.status
      },
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip'),
      userAgent: request.headers.get('user-agent')
    })

    return NextResponse.json({
      success: true,
      message: userType === 'DRIVER' 
        ? 'تم إنشاء حسابك بنجاح! سيتم مراجعة طلبك خلال 24 ساعة.'
        : 'تم إنشاء حسابك بنجاح! يمكنك الآن تسجيل الدخول.',
      user: {
        id: result.user.id,
        email: result.user.email,
        fullName: result.user.full_name,
        userType: result.user.user_type,
        status: result.user.status
      }
    })

  } catch (error: any) {
    console.error('Registration error:', error)
    return NextResponse.json({
      success: false,
      error: 'حدث خطأ أثناء إنشاء الحساب. يرجى المحاولة مرة أخرى.'
    }, { status: 500 })
  }
}

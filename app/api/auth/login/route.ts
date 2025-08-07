import { NextRequest, NextResponse } from 'next/server'
import { SupabaseService } from '@/lib/supabase-service'
import jwt from 'jsonwebtoken'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    // Validation
    if (!email || !password) {
      return NextResponse.json({
        success: false,
        error: 'البريد الإلكتروني وكلمة المرور مطلوبان'
      }, { status: 400 })
    }

    // Login user using SupabaseService
    const result = await SupabaseService.loginUser(email, password)

    if (!result.success) {
      return NextResponse.json({
        success: false,
        error: result.error
      }, { status: 401 })
    }

    const user = result.user

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: user.id, 
        email: user.email, 
        userType: user.user_type,
        status: user.status
      },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: '24h' }
    )

    // Create audit log for login
    await SupabaseService.createAuditLog({
      userId: user.id,
      action: 'USER_LOGIN',
      entityType: 'USER',
      entityId: user.id,
      newValues: { loginTime: new Date().toISOString() },
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip'),
      userAgent: request.headers.get('user-agent')
    })

    // Create welcome notification for returning users
    if (user.user_type === 'CLIENT') {
      await SupabaseService.createNotification({
        userId: user.id,
        title: 'مرحباً بعودتك',
        message: 'تم تسجيل دخولك بنجاح. نتمنى لك تجربة ممتعة.',
        type: 'INFO',
        priority: 'LOW'
      })
    }

    // Create response
    const response = NextResponse.json({
      success: true,
      message: 'تم تسجيل الدخول بنجاح',
      user: {
        id: user.id,
        email: user.email,
        fullName: user.full_name,
        phone: user.phone,
        address: user.address,
        city: user.city,
        userType: user.user_type,
        status: user.status,
        profileImageUrl: user.profile_image_url,
        emailVerified: user.email_verified,
        phoneVerified: user.phone_verified,
        rating: user.rating,
        totalDeliveries: user.total_deliveries,
        isAvailable: user.is_available,
        createdAt: user.created_at,
        lastLogin: user.last_login
      },
      token
    })

    // Set HTTP-only cookie
    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    })

    return response

  } catch (error: any) {
    console.error('Login error:', error)
    return NextResponse.json({
      success: false,
      error: 'حدث خطأ أثناء تسجيل الدخول. يرجى المحاولة مرة أخرى.'
    }, { status: 500 })
  }
}

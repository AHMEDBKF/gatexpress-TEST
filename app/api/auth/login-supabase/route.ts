import { NextRequest, NextResponse } from 'next/server'
import { SupabaseService } from '@/lib/supabase-service'
import jwt from 'jsonwebtoken'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Validation
    if (!email || !password) {
      return NextResponse.json({
        success: false,
        message: 'البريد الإلكتروني وكلمة المرور مطلوبان'
      }, { status: 400 })
    }

    // Authenticate user
    const result = await SupabaseService.authenticateUser(email, password)

    if (!result.success) {
      return NextResponse.json({
        success: false,
        message: result.message
      }, { status: 401 })
    }

    // Check if user is active
    if (result.user?.status !== 'ACTIVE') {
      return NextResponse.json({
        success: false,
        message: 'حسابك غير مفعل. يرجى الاتصال بالدعم.'
      }, { status: 403 })
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: result.user.id, 
        email: result.user.email, 
        userType: result.user.user_type 
      },
      process.env.JWT_SECRET!,
      { expiresIn: process.env.JWT_EXPIRE_TIME || '7d' }
    )

    // Create audit log
    await SupabaseService.createAuditLog(
      result.user.id,
      'USER_LOGIN',
      'users',
      result.user.id,
      null,
      { email },
      request.ip,
      request.headers.get('user-agent')
    )

    // Create response with cookie
    const response = NextResponse.json({
      success: true,
      message: 'تم تسجيل الدخول بنجاح',
      user: {
        id: result.user.id,
        email: result.user.email,
        fullName: result.user.full_name,
        userType: result.user.user_type,
        phone: result.user.phone,
        city: result.user.city
      }
    })

    // Set cookie
    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      path: '/'
    })

    return response

  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json({
      success: false,
      message: 'حدث خطأ في الخادم. حاول مرة أخرى.'
    }, { status: 500 })
  }
}

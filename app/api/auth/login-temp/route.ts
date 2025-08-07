import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'

// Simple in-memory users for testing
const testUsers = [
  {
    id: '1',
    email: 'admin@gatexpress.ma',
    password_hash: bcrypt.hashSync('admin123', 10),
    full_name: 'مدير النظام الرئيسي',
    phone: '+212600000001',
    address: 'مقر الشركة الرئيسي، شارع الحسن الثاني',
    city: 'Casablanca',
    user_type: 'ADMIN',
    status: 'ACTIVE',
    email_verified: true,
    phone_verified: false,
    rating: 5,
    total_deliveries: 0,
    is_available: true,
    profile_image_url: null,
    created_at: new Date().toISOString(),
    last_login: null
  },
  {
    id: '2',
    email: 'client@gatexpress.ma',
    password_hash: bcrypt.hashSync('client123', 10),
    full_name: 'أحمد العميل التجريبي',
    phone: '+212600000002',
    address: 'حي المحمدية، شارع الرباط 123',
    city: 'Casablanca',
    user_type: 'CLIENT',
    status: 'ACTIVE',
    email_verified: true,
    phone_verified: false,
    rating: 5,
    total_deliveries: 0,
    is_available: true,
    profile_image_url: null,
    created_at: new Date().toISOString(),
    last_login: null
  },
  {
    id: '3',
    email: 'driver@gatexpress.ma',
    password_hash: bcrypt.hashSync('driver123', 10),
    full_name: 'عبد الرحمان السائق',
    phone: '+212600000003',
    address: 'حي الفداء، شارع الأطلس 456',
    city: 'Rabat',
    user_type: 'DRIVER',
    status: 'ACTIVE',
    email_verified: true,
    phone_verified: false,
    rating: 5,
    total_deliveries: 0,
    is_available: true,
    profile_image_url: null,
    created_at: new Date().toISOString(),
    last_login: null
  }
]

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Validation
    if (!email || !password) {
      return NextResponse.json({
        success: false,
        error: 'البريد الإلكتروني وكلمة المرور مطلوبان'
      }, { status: 400 })
    }

    // Find user
    const user = testUsers.find(u => u.email === email)
    
    if (!user) {
      return NextResponse.json({
        success: false,
        error: 'بيانات المستخدم غير صحيحة'
      }, { status: 401 })
    }

    // Check if user is active
    if (user.status !== 'ACTIVE') {
      return NextResponse.json({
        success: false,
        error: 'الحساب غير مفعل'
      }, { status: 401 })
    }

    // Verify password
    const passwordMatch = bcrypt.compareSync(password, user.password_hash)
    if (!passwordMatch) {
      return NextResponse.json({
        success: false,
        error: 'كلمة المرور غير صحيحة'
      }, { status: 401 })
    }

    // Update last login (in memory for testing)
    user.last_login = new Date().toISOString()

    // Generate simple token (for testing)
    const token = Buffer.from(JSON.stringify({
      userId: user.id,
      email: user.email,
      userType: user.user_type,
      status: user.status,
      exp: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
    })).toString('base64')

    // Remove password from response
    const { password_hash, ...userWithoutPassword } = user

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

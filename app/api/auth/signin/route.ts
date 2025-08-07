import { NextRequest, NextResponse } from 'next/server'

// Mock users for demonstration
const mockUsers = [
  {
    id: '1',
    email: 'admin@gatexpress.ma',
    password: 'admin123',
    role: 'admin',
    name: 'Admin GatExpress'
  },
  {
    id: '2',
    email: 'client@example.com',
    password: 'client123',
    role: 'client',
    name: 'Ahmed Mohamed'
  },
  {
    id: '3',
    email: 'livreur@example.com',
    password: 'livreur123',
    role: 'livreur',
    name: 'Said Elkhadimi'
  }
]

export async function POST(request: NextRequest) {
  try {
    const { email, password, userType } = await request.json()

    // Find user
    const user = mockUsers.find(u => 
      u.email === email && 
      u.password === password && 
      u.role === userType
    )

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Create response with user data
    const response = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      },
      redirectUrl: `/${user.role}/dashboard`
    })

    // Set cookies for authentication
    response.cookies.set('auth_token', `mock_token_${user.id}`, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7 // 7 days
    })

    response.cookies.set('user_role', user.role, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7 // 7 days
    })

    return response

  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
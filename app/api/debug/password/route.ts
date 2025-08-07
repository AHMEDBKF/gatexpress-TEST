import { NextRequest, NextResponse } from 'next/server'
import { SupabaseService } from '@/lib/supabase-service'
import bcrypt from 'bcryptjs'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    // Get user with password hash
    const user = await SupabaseService.getUserWithPassword(email)
    
    if (!user) {
      return NextResponse.json({
        success: false,
        message: 'User not found'
      })
    }

    // Test password comparison
    const isMatch = bcrypt.compareSync(password, user.password_hash)
    
    // Generate new hash for comparison
    const newHash = bcrypt.hashSync(password, 10)
    
    return NextResponse.json({
      success: true,
      email: user.email,
      storedHash: user.password_hash,
      newHash: newHash,
      passwordMatch: isMatch,
      testPassword: password
    })
  } catch (error: any) {
    console.error('Debug error:', error)
    return NextResponse.json({
      success: false,
      error: error.message
    }, { status: 500 })
  }
}

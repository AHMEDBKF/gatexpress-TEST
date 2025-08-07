import { NextRequest, NextResponse } from 'next/server'
import { SupabaseService } from '@/lib/supabase-service'

export async function GET() {
  try {
    const users = await SupabaseService.getAllUsers()
    
    return NextResponse.json({
      success: true,
      users: users
    })
  } catch (error: any) {
    console.error('Debug error:', error)
    return NextResponse.json({
      success: false,
      error: error.message
    }, { status: 500 })
  }
}

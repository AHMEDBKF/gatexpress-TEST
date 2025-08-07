import { NextRequest, NextResponse } from 'next/server'
import { SupabaseService } from '@/lib/supabase-service'

// GET - Get all storage zones
export async function GET(request: NextRequest) {
  try {
    const result = await SupabaseService.getStorageZones()

    if (!result.success) {
      return NextResponse.json({
        success: false,
        error: result.error
      }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      zones: result.zones
    })

  } catch (error: any) {
    console.error('Get storage zones error:', error)
    return NextResponse.json({
      success: false,
      error: 'حدث خطأ أثناء جلب المستودعات'
    }, { status: 500 })
  }
}

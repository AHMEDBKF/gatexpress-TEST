import { NextRequest, NextResponse } from 'next/server'
import { SupabaseService } from '@/lib/supabase-service'

// GET - Get all package categories
export async function GET(request: NextRequest) {
  try {
    const result = await SupabaseService.getPackageCategories()

    if (!result.success) {
      return NextResponse.json({
        success: false,
        error: result.error
      }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      categories: result.categories
    })

  } catch (error: any) {
    console.error('Get package categories error:', error)
    return NextResponse.json({
      success: false,
      error: 'حدث خطأ أثناء جلب فئات الطرود'
    }, { status: 500 })
  }
}

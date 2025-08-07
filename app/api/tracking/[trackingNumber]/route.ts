import { NextRequest, NextResponse } from 'next/server'
import { SupabaseService } from '@/lib/supabase-service'

export async function GET(
  request: NextRequest,
  { params }: { params: { trackingNumber: string } }
) {
  try {
    const trackingNumber = params.trackingNumber

    if (!trackingNumber) {
      return NextResponse.json({
        success: false,
        error: 'رقم التتبع مطلوب'
      }, { status: 400 })
    }

    const result = await SupabaseService.getPackageByTrackingNumber(trackingNumber)

    if (!result.success) {
      return NextResponse.json({
        success: false,
        error: 'لم يتم العثور على الطرد'
      }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      package: result.package
    })

  } catch (error: any) {
    console.error('Tracking error:', error)
    return NextResponse.json({
      success: false,
      error: 'حدث خطأ أثناء البحث عن الطرد'
    }, { status: 500 })
  }
}

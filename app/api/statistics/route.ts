import { NextRequest, NextResponse } from 'next/server'
import { SupabaseService } from '@/lib/supabase-service'
import jwt from 'jsonwebtoken'

// Helper function to verify JWT token
function verifyToken(request: NextRequest) {
  const token = request.headers.get('Authorization')?.replace('Bearer ', '') ||
                request.cookies.get('auth-token')?.value

  if (!token) {
    throw new Error('Token not provided')
  }

  try {
    return jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret') as any
  } catch (error) {
    throw new Error('Invalid token')
  }
}

// GET - Get system statistics
export async function GET(request: NextRequest) {
  try {
    const decoded = verifyToken(request)
    
    // Only admins can access full statistics
    if (decoded.userType !== 'ADMIN') {
      return NextResponse.json({
        success: false,
        error: 'غير مصرح لك بالوصول للإحصائيات'
      }, { status: 403 })
    }

    const result = await SupabaseService.getStatistics()

    if (!result.success) {
      return NextResponse.json({
        success: false,
        error: result.error
      }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      statistics: result.statistics
    })

  } catch (error: any) {
    console.error('Get statistics error:', error)
    return NextResponse.json({
      success: false,
      error: error.message === 'Invalid token' ? 'غير مصرح لك بالوصول' : 'حدث خطأ أثناء جلب الإحصائيات'
    }, { status: error.message === 'Invalid token' ? 401 : 500 })
  }
}

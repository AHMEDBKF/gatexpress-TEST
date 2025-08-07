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

// GET - Get user packages
export async function GET(request: NextRequest) {
  try {
    const decoded = verifyToken(request)
    const { searchParams } = new URL(request.url)
    const trackingNumber = searchParams.get('tracking')

    // If tracking number provided, get specific package
    if (trackingNumber) {
      const result = await SupabaseService.getPackageByTrackingNumber(trackingNumber)
      
      if (!result.success) {
        return NextResponse.json({
          success: false,
          error: result.error
        }, { status: 404 })
      }

      return NextResponse.json({
        success: true,
        package: result.package
      })
    }

    // Get user packages
    const result = await SupabaseService.getUserPackages(decoded.userId, decoded.userType)

    if (!result.success) {
      return NextResponse.json({
        success: false,
        error: result.error
      }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      packages: result.packages
    })

  } catch (error: any) {
    console.error('Get packages error:', error)
    return NextResponse.json({
      success: false,
      error: 'غير مصرح لك بالوصول'
    }, { status: 401 })
  }
}

// POST - Create new package
export async function POST(request: NextRequest) {
  try {
    const decoded = verifyToken(request)
    
    // Only clients can create packages
    if (decoded.userType !== 'CLIENT') {
      return NextResponse.json({
        success: false,
        error: 'غير مصرح لك بإنشاء طرود'
      }, { status: 403 })
    }

    const body = await request.json()
    const {
      receiverName,
      receiverPhone,
      receiverEmail,
      receiverAddress,
      receiverCity,
      receiverPostalCode,
      packageCategoryId,
      packageType,
      contentDescription,
      weight,
      length,
      width,
      height,
      declaredValue,
      insuranceValue,
      pickupAddress,
      pickupCity,
      pickupPostalCode,
      pickupDate,
      pickupTimeSlot,
      deliveryTimeSlot,
      specialInstructions,
      fragile,
      signatureRequired,
      idVerificationRequired,
      photoProofRequired,
      codAmount,
      priority,
      serviceType
    } = body

    // Validation
    if (!receiverName || !receiverPhone || !receiverAddress || !receiverCity || 
        !packageType || !contentDescription || !weight || 
        !pickupAddress || !pickupCity || !pickupDate) {
      return NextResponse.json({
        success: false,
        error: 'جميع الحقول المطلوبة يجب ملؤها'
      }, { status: 400 })
    }

    // Weight validation
    if (weight <= 0 || weight > 50) {
      return NextResponse.json({
        success: false,
        error: 'الوزن يجب أن يكون بين 0.1 و 50 كيلو'
      }, { status: 400 })
    }

    // Calculate pricing (simplified)
    let basePrice = 25 // Default base price
    let weightPrice = Math.max(0, (weight - 1) * 5) // 5 MAD per additional kg
    let distancePrice = 0 // Would calculate based on cities
    let specialHandlingPrice = fragile ? 10 : 0
    let insurancePrice = insuranceValue ? (insuranceValue * 0.01) : 0

    // Service type surcharges
    if (serviceType === 'EXPRESS') {
      basePrice += 15
    } else if (serviceType === 'SAME_DAY') {
      basePrice += 30
    } else if (serviceType === 'NEXT_DAY') {
      basePrice += 10
    }

    const totalPrice = basePrice + weightPrice + distancePrice + specialHandlingPrice + insurancePrice

    // Create package
    const result = await SupabaseService.createPackage({
      senderId: decoded.userId,
      receiverName,
      receiverPhone,
      receiverEmail,
      receiverAddress,
      receiverCity,
      receiverPostalCode,
      packageCategoryId,
      packageType,
      contentDescription,
      weight: parseFloat(weight),
      length: length ? parseFloat(length) : undefined,
      width: width ? parseFloat(width) : undefined,
      height: height ? parseFloat(height) : undefined,
      declaredValue: declaredValue ? parseFloat(declaredValue) : undefined,
      insuranceValue: insuranceValue ? parseFloat(insuranceValue) : undefined,
      pickupAddress,
      pickupCity,
      pickupPostalCode,
      pickupDate,
      pickupTimeSlot,
      deliveryTimeSlot,
      specialInstructions,
      fragile: !!fragile,
      signatureRequired: !!signatureRequired,
      idVerificationRequired: !!idVerificationRequired,
      photoProofRequired: photoProofRequired !== false,
      basePrice,
      weightPrice,
      distancePrice,
      specialHandlingPrice,
      insurancePrice,
      totalPrice,
      codAmount: codAmount ? parseFloat(codAmount) : 0,
      priority: priority || 'NORMAL',
      serviceType: serviceType || 'STANDARD'
    })

    if (!result.success) {
      return NextResponse.json({
        success: false,
        error: result.error
      }, { status: 400 })
    }

    // Create notification for package creation
    await SupabaseService.createNotification({
      userId: decoded.userId,
      title: 'تم إنشاء طرد جديد',
      message: `تم إنشاء طردك برقم التتبع ${result.package.tracking_number} بنجاح`,
      type: 'SUCCESS',
      priority: 'HIGH',
      actionUrl: `/tracking/${result.package.tracking_number}`
    })

    // Create audit log
    await SupabaseService.createAuditLog({
      userId: decoded.userId,
      action: 'PACKAGE_CREATED',
      entityType: 'PACKAGE',
      entityId: result.package.id,
      newValues: {
        trackingNumber: result.package.tracking_number,
        receiverCity,
        weight,
        totalPrice
      },
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip'),
      userAgent: request.headers.get('user-agent')
    })

    return NextResponse.json({
      success: true,
      message: 'تم إنشاء الطرد بنجاح',
      package: result.package
    })

  } catch (error: any) {
    console.error('Create package error:', error)
    return NextResponse.json({
      success: false,
      error: error.message === 'Invalid token' ? 'غير مصرح لك بالوصول' : 'حدث خطأ أثناء إنشاء الطرد'
    }, { status: error.message === 'Invalid token' ? 401 : 500 })
  }
}

// PUT - Update package status (for drivers/admin)
export async function PUT(request: NextRequest) {
  try {
    const decoded = verifyToken(request)
    const body = await request.json()
    const { packageId, status, notes, location } = body

    // Only drivers and admins can update package status
    if (!['DRIVER', 'ADMIN'].includes(decoded.userType)) {
      return NextResponse.json({
        success: false,
        error: 'غير مصرح لك بتحديث حالة الطرود'
      }, { status: 403 })
    }

    // Validation
    if (!packageId || !status) {
      return NextResponse.json({
        success: false,
        error: 'معرف الطرد والحالة الجديدة مطلوبان'
      }, { status: 400 })
    }

    // Valid status values
    const validStatuses = [
      'PENDING', 'CONFIRMED', 'PICKED_UP', 'IN_WAREHOUSE', 
      'IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED', 
      'CANCELLED', 'RETURNED', 'LOST', 'DAMAGED'
    ]

    if (!validStatuses.includes(status)) {
      return NextResponse.json({
        success: false,
        error: 'حالة الطرد غير صحيحة'
      }, { status: 400 })
    }

    // Update package status
    const result = await SupabaseService.updatePackageStatus(
      packageId, 
      status, 
      decoded.userId, 
      notes, 
      location
    )

    if (!result.success) {
      return NextResponse.json({
        success: false,
        error: result.error
      }, { status: 400 })
    }

    // Get package details for notification
    const packageResult = await SupabaseService.getPackageByTrackingNumber(result.package.tracking_number)
    
    if (packageResult.success) {
      // Create notification for package owner
      const statusMessages: { [key: string]: string } = {
        'CONFIRMED': 'تم تأكيد طردك',
        'PICKED_UP': 'تم استلام طردك',
        'IN_WAREHOUSE': 'طردك في المستودع',
        'IN_TRANSIT': 'طردك في الطريق',
        'OUT_FOR_DELIVERY': 'طردك خارج للتوصيل',
        'DELIVERED': 'تم توصيل طردك بنجاح',
        'CANCELLED': 'تم إلغاء طردك',
        'RETURNED': 'تم إرجاع طردك',
        'LOST': 'طردك مفقود',
        'DAMAGED': 'طردك تالف'
      }

      await SupabaseService.createNotification({
        userId: packageResult.package.sender_id,
        title: 'تحديث حالة الطرد',
        message: `${statusMessages[status]} - رقم التتبع: ${result.package.tracking_number}`,
        type: status === 'DELIVERED' ? 'SUCCESS' : 'DELIVERY_UPDATE',
        priority: ['DELIVERED', 'CANCELLED', 'LOST', 'DAMAGED'].includes(status) ? 'HIGH' : 'MEDIUM',
        actionUrl: `/tracking/${result.package.tracking_number}`
      })
    }

    // Create audit log
    await SupabaseService.createAuditLog({
      userId: decoded.userId,
      action: 'PACKAGE_STATUS_UPDATED',
      entityType: 'PACKAGE',
      entityId: packageId,
      newValues: { status, notes, location },
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip'),
      userAgent: request.headers.get('user-agent')
    })

    return NextResponse.json({
      success: true,
      message: 'تم تحديث حالة الطرد بنجاح',
      package: result.package
    })

  } catch (error: any) {
    console.error('Update package error:', error)
    return NextResponse.json({
      success: false,
      error: error.message === 'Invalid token' ? 'غير مصرح لك بالوصول' : 'حدث خطأ أثناء تحديث الطرد'
    }, { status: error.message === 'Invalid token' ? 401 : 500 })
  }
}

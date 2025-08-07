import { NextRequest, NextResponse } from 'next/server'

// Mock database for deliveries and schedules
let deliveries = [
  {
    id: "DEL001",
    driverId: "3",
    driverName: "يوسف بن علي السائق",
    packages: ["PKG002", "PKG004"],
    route: ["الرباط", "سلا", "فاس"],
    estimatedTime: "3 ساعات",
    status: "in_progress", // planned, in_progress, completed, delayed
    startTime: "2025-01-22T08:00:00",
    endTime: null,
    actualStartTime: "2025-01-22T08:15:00",
    distance: "280 كم",
    vehicleType: "شاحنة صغيرة",
    notes: ""
  },
  {
    id: "DEL002",
    driverId: "5",
    driverName: "محمد الكريمي",
    packages: ["PKG006"],
    route: ["الدار البيضاء", "الجديدة"],
    estimatedTime: "2 ساعة",
    status: "planned",
    startTime: "2025-01-22T14:00:00",
    endTime: null,
    actualStartTime: null,
    distance: "120 كم",
    vehicleType: "سيارة",
    notes: "عنوان صعب الوصول"
  }
]

// Mock drivers
let drivers = [
  {
    id: "3",
    fullName: "يوسف بن علي السائق",
    email: "youssef.driver@email.com",
    phone: "+212634567890",
    licenseNumber: "ABC123456",
    vehicleType: "شاحنة صغيرة",
    vehiclePlate: "123456 ب",
    city: "فاس",
    status: "active", // active, offline, busy
    rating: 4.8,
    totalDeliveries: 156,
    onTimeRate: 92
  },
  {
    id: "5",
    fullName: "محمد الكريمي",
    email: "mohamed.karimi@email.com",
    phone: "+212656789012",
    licenseNumber: "DEF789012",
    vehicleType: "سيارة",
    vehiclePlate: "789012 ج",
    city: "الدار البيضاء",
    status: "active",
    rating: 4.6,
    totalDeliveries: 89,
    onTimeRate: 88
  }
]

// Mock schedule settings
let scheduleSettings = {
  workingHours: {
    start: "08:00",
    end: "18:00"
  },
  maxDeliveriesPerDriver: 8,
  maxDistancePerRoute: 500, // km
  deliveryTimeSlots: [
    "08:00-10:00",
    "10:00-12:00", 
    "14:00-16:00",
    "16:00-18:00"
  ],
  autoAssignment: true,
  prioritizeNearbyDeliveries: true
}

// GET: Fetch deliveries and schedule data
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const date = searchParams.get('date')
    const driverId = searchParams.get('driverId')
    const status = searchParams.get('status')

    let filteredDeliveries = deliveries

    // Apply filters
    if (date) {
      filteredDeliveries = filteredDeliveries.filter(delivery => 
        delivery.startTime.startsWith(date)
      )
    }
    if (driverId) {
      filteredDeliveries = filteredDeliveries.filter(delivery => 
        delivery.driverId === driverId
      )
    }
    if (status && status !== 'all') {
      filteredDeliveries = filteredDeliveries.filter(delivery => 
        delivery.status === status
      )
    }

    // Calculate daily stats
    const today = new Date().toISOString().split('T')[0]
    const todayDeliveries = deliveries.filter(delivery => 
      delivery.startTime.startsWith(today)
    )
    
    const stats = {
      totalDeliveries: filteredDeliveries.length,
      plannedDeliveries: filteredDeliveries.filter(d => d.status === 'planned').length,
      inProgressDeliveries: filteredDeliveries.filter(d => d.status === 'in_progress').length,
      completedDeliveries: filteredDeliveries.filter(d => d.status === 'completed').length,
      delayedDeliveries: filteredDeliveries.filter(d => d.status === 'delayed').length,
      activeDrivers: drivers.filter(d => d.status === 'active').length,
      totalDrivers: drivers.length
    }

    return NextResponse.json({
      success: true,
      deliveries: filteredDeliveries,
      drivers,
      scheduleSettings,
      stats
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch delivery schedule' },
      { status: 500 }
    )
  }
}

// POST: Create new delivery/schedule
export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    const newDelivery = {
      id: `DEL${Date.now()}`,
      ...data,
      status: 'planned',
      actualStartTime: null,
      endTime: null
    }

    deliveries.push(newDelivery)

    // Update driver status if auto-assignment is enabled
    if (scheduleSettings.autoAssignment && data.driverId) {
      const driver = drivers.find(d => d.id === data.driverId)
      if (driver && driver.status === 'active') {
        driver.status = 'busy'
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Delivery scheduled successfully',
      delivery: newDelivery
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create delivery schedule' },
      { status: 500 }
    )
  }
}

// PUT: Update delivery status or schedule
export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { type, ...updates } = data

    if (type === 'settings') {
      // Update schedule settings
      scheduleSettings = { ...scheduleSettings, ...updates }
      
      return NextResponse.json({
        success: true,
        message: 'Schedule settings updated successfully',
        settings: scheduleSettings
      })
    } else if (type === 'delivery') {
      // Update delivery
      const { id, ...deliveryUpdates } = updates
      const deliveryIndex = deliveries.findIndex(delivery => delivery.id === id)
      
      if (deliveryIndex === -1) {
        return NextResponse.json(
          { success: false, error: 'Delivery not found' },
          { status: 404 }
        )
      }

      const oldDelivery = deliveries[deliveryIndex]
      deliveries[deliveryIndex] = { ...oldDelivery, ...deliveryUpdates }

      // Update timestamps based on status changes
      if (deliveryUpdates.status === 'in_progress' && !oldDelivery.actualStartTime) {
        deliveries[deliveryIndex].actualStartTime = new Date().toISOString()
      } else if (deliveryUpdates.status === 'completed' && !oldDelivery.endTime) {
        deliveries[deliveryIndex].endTime = new Date().toISOString()
        
        // Update driver status back to active
        const driver = drivers.find(d => d.id === oldDelivery.driverId)
        if (driver) {
          driver.status = 'active'
          driver.totalDeliveries += 1
        }
      }

      return NextResponse.json({
        success: true,
        message: 'Delivery updated successfully',
        delivery: deliveries[deliveryIndex]
      })
    } else if (type === 'driver') {
      // Update driver status
      const { id, ...driverUpdates } = updates
      const driverIndex = drivers.findIndex(driver => driver.id === id)
      
      if (driverIndex === -1) {
        return NextResponse.json(
          { success: false, error: 'Driver not found' },
          { status: 404 }
        )
      }

      drivers[driverIndex] = { ...drivers[driverIndex], ...driverUpdates }

      return NextResponse.json({
        success: true,
        message: 'Driver updated successfully',
        driver: drivers[driverIndex]
      })
    }

    return NextResponse.json(
      { success: false, error: 'Invalid update type' },
      { status: 400 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update delivery data' },
      { status: 500 }
    )
  }
}

// DELETE: Cancel delivery
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Delivery ID is required' },
        { status: 400 }
      )
    }

    const deliveryIndex = deliveries.findIndex(delivery => delivery.id === id)
    if (deliveryIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Delivery not found' },
        { status: 404 }
      )
    }

    const delivery = deliveries[deliveryIndex]
    
    // Can only cancel planned deliveries
    if (delivery.status !== 'planned') {
      return NextResponse.json(
        { success: false, error: 'Can only cancel planned deliveries' },
        { status: 400 }
      )
    }

    // Update driver status back to active
    const driver = drivers.find(d => d.id === delivery.driverId)
    if (driver && driver.status === 'busy') {
      driver.status = 'active'
    }

    deliveries.splice(deliveryIndex, 1)

    return NextResponse.json({
      success: true,
      message: 'Delivery cancelled successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to cancel delivery' },
      { status: 500 }
    )
  }
}

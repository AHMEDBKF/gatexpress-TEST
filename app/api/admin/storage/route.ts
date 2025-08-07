import { NextRequest, NextResponse } from 'next/server'

// Mock database for storage zones
let storageZones = [
  {
    id: "ZONE001",
    name: "منطقة التخزين الرئيسية",
    capacity: 100,
    currentOccupancy: 25,
    location: "الدار البيضاء - المستودع المركزي",
    temperature: "ambient", // ambient, refrigerated, frozen
    packages: ["PKG001", "PKG003"],
    costPerDay: 5,
    description: "مستودع عام للطرود العادية",
    isActive: true
  },
  {
    id: "ZONE002",
    name: "منطقة التبريد",
    capacity: 50,
    currentOccupancy: 8,
    location: "الدار البيضاء - المستودع المبرد",
    temperature: "refrigerated",
    packages: ["PKG005"],
    costPerDay: 15,
    description: "مستودع مبرد للمنتجات الحساسة",
    isActive: true
  },
  {
    id: "ZONE003",
    name: "منطقة التجميد",
    capacity: 30,
    currentOccupancy: 2,
    location: "الدار البيضاء - المستودع المجمد",
    temperature: "frozen",
    packages: [],
    costPerDay: 25,
    description: "مستودع مجمد للمنتجات المجمدة",
    isActive: true
  }
]

// Mock storage settings
let storageSettings = {
  defaultStorageDays: 7,
  maxStorageDays: 30,
  freeStorageDays: 3,
  penaltyPerDay: 10,
  autoReleaseAfterDays: 60,
  notificationDays: [3, 1], // Days before expiry to send notifications
  allowClientExtension: true,
  maxExtensionDays: 14
}

// GET: Fetch storage zones and settings
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const zoneId = searchParams.get('zoneId')
    
    if (zoneId) {
      const zone = storageZones.find(z => z.id === zoneId)
      if (!zone) {
        return NextResponse.json(
          { success: false, error: 'Storage zone not found' },
          { status: 404 }
        )
      }
      return NextResponse.json({
        success: true,
        zone
      })
    }

    // Calculate analytics
    const analytics = {
      totalCapacity: storageZones.reduce((acc, zone) => acc + zone.capacity, 0),
      totalOccupancy: storageZones.reduce((acc, zone) => acc + zone.currentOccupancy, 0),
      utilizationRate: Math.round(
        (storageZones.reduce((acc, zone) => acc + zone.currentOccupancy, 0) /
         storageZones.reduce((acc, zone) => acc + zone.capacity, 0)) * 100
      ),
      averageCostPerDay: Math.round(
        storageZones.reduce((acc, zone) => acc + zone.costPerDay, 0) / storageZones.length
      ),
      activeZones: storageZones.filter(zone => zone.isActive).length,
      packagesInStorage: storageZones.reduce((acc, zone) => acc + zone.packages.length, 0)
    }

    return NextResponse.json({
      success: true,
      storageZones,
      storageSettings,
      analytics
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch storage data' },
      { status: 500 }
    )
  }
}

// POST: Create new storage zone
export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    const newZone = {
      id: `ZONE${Date.now()}`,
      ...data,
      currentOccupancy: 0,
      packages: [],
      isActive: true
    }

    storageZones.push(newZone)

    return NextResponse.json({
      success: true,
      message: 'Storage zone created successfully',
      zone: newZone
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create storage zone' },
      { status: 500 }
    )
  }
}

// PUT: Update storage zone or settings
export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { type, ...updates } = data

    if (type === 'settings') {
      // Update storage settings
      storageSettings = { ...storageSettings, ...updates }
      
      return NextResponse.json({
        success: true,
        message: 'Storage settings updated successfully',
        settings: storageSettings
      })
    } else if (type === 'zone') {
      // Update storage zone
      const { id, ...zoneUpdates } = updates
      const zoneIndex = storageZones.findIndex(zone => zone.id === id)
      
      if (zoneIndex === -1) {
        return NextResponse.json(
          { success: false, error: 'Storage zone not found' },
          { status: 404 }
        )
      }

      storageZones[zoneIndex] = { ...storageZones[zoneIndex], ...zoneUpdates }

      return NextResponse.json({
        success: true,
        message: 'Storage zone updated successfully',
        zone: storageZones[zoneIndex]
      })
    }

    return NextResponse.json(
      { success: false, error: 'Invalid update type' },
      { status: 400 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update storage data' },
      { status: 500 }
    )
  }
}

// DELETE: Deactivate storage zone
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Zone ID is required' },
        { status: 400 }
      )
    }

    const zoneIndex = storageZones.findIndex(zone => zone.id === id)
    if (zoneIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Storage zone not found' },
        { status: 404 }
      )
    }

    // Check if zone has packages
    if (storageZones[zoneIndex].packages.length > 0) {
      return NextResponse.json(
        { success: false, error: 'Cannot delete zone with packages. Please move packages first.' },
        { status: 400 }
      )
    }

    // Deactivate instead of delete to maintain data integrity
    storageZones[zoneIndex].isActive = false

    return NextResponse.json({
      success: true,
      message: 'Storage zone deactivated successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to deactivate storage zone' },
      { status: 500 }
    )
  }
}

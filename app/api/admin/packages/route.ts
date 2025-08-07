import { NextRequest, NextResponse } from 'next/server'

// Mock database for packages
let packages = [
  {
    id: "PKG001",
    trackingNumber: "GEX2025012201",
    clientId: "1",
    clientName: "أحمد محمد الحسني",
    livreurId: null,
    livreurName: null,
    fromCity: "الدار البيضاء",
    toCity: "الرباط",
    fromAddress: "حي المعاريف، شارع محمد الخامس",
    toAddress: "حي أكدال، شارع الأمير مولاي عبد الله",
    status: "pending", // pending, in_storage, assigned, picked_up, in_transit, delivered, cancelled
    priority: "medium", // low, medium, high, urgent
    deliveryType: "storage", // immediate, storage, scheduled
    scheduledDate: null,
    storageStartDate: "2025-01-22",
    storageEndDate: "2025-01-29",
    createdAt: "2025-01-22",
    weight: 2.5,
    dimensions: { length: 30, width: 20, height: 15 },
    value: 500,
    fragile: false,
    requiresSignature: true,
    paymentStatus: "pending", // pending, paid, cash_on_delivery
    storageFee: 25,
    deliveryFee: 45,
    storageZoneId: "ZONE001"
  },
  {
    id: "PKG002",
    trackingNumber: "GEX2025012202",
    clientId: "2",
    clientName: "فاطمة الزهراء العلوي",
    livreurId: "3",
    livreurName: "يوسف بن علي السائق",
    fromCity: "الرباط",
    toCity: "فاس",
    fromAddress: "حي أكدال، شارع الأمير مولاي عبد الله",
    toAddress: "حي النرجس، زنقة الياسمين",
    status: "in_transit",
    priority: "high",
    deliveryType: "immediate",
    scheduledDate: null,
    storageStartDate: null,
    storageEndDate: null,
    createdAt: "2025-01-21",
    weight: 1.2,
    dimensions: { length: 25, width: 15, height: 10 },
    value: 200,
    fragile: true,
    requiresSignature: false,
    paymentStatus: "paid",
    storageFee: 0,
    deliveryFee: 35,
    storageZoneId: null
  }
]

// Mock storage zones
let storageZones = [
  {
    id: "ZONE001",
    name: "منطقة التخزين الرئيسية",
    capacity: 100,
    currentOccupancy: 25,
    location: "الدار البيضاء - المستودع المركزي",
    temperature: "ambient", // ambient, refrigerated, frozen
    packages: ["PKG001"]
  },
  {
    id: "ZONE002",
    name: "منطقة التبريد",
    capacity: 50,
    currentOccupancy: 8,
    location: "الدار البيضاء - المستودع المبرد",
    temperature: "refrigerated",
    packages: []
  }
]

// GET: Fetch all packages with optional filters
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const clientId = searchParams.get('clientId')
    const livreurId = searchParams.get('livreurId')
    const deliveryType = searchParams.get('deliveryType')

    let filteredPackages = packages

    // Apply filters
    if (status && status !== 'all') {
      filteredPackages = filteredPackages.filter(pkg => pkg.status === status)
    }
    if (clientId) {
      filteredPackages = filteredPackages.filter(pkg => pkg.clientId === clientId)
    }
    if (livreurId) {
      filteredPackages = filteredPackages.filter(pkg => pkg.livreurId === livreurId)
    }
    if (deliveryType && deliveryType !== 'all') {
      filteredPackages = filteredPackages.filter(pkg => pkg.deliveryType === deliveryType)
    }

    return NextResponse.json({
      success: true,
      packages: filteredPackages,
      storageZones
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch packages' },
      { status: 500 }
    )
  }
}

// POST: Create new package
export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    // Generate tracking number
    const trackingNumber = `GEX${Date.now()}`
    
    const newPackage = {
      id: `PKG${Date.now()}`,
      trackingNumber,
      ...data,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0],
      storageFee: data.deliveryType === 'storage' ? calculateStorageFee(data) : 0
    }

    packages.push(newPackage)

    // If storage delivery type, assign to storage zone
    if (data.deliveryType === 'storage') {
      const availableZone = storageZones.find(zone => 
        zone.currentOccupancy < zone.capacity && 
        zone.temperature === (data.requiresRefrigeration ? 'refrigerated' : 'ambient')
      )
      
      if (availableZone) {
        newPackage.storageZoneId = availableZone.id
        availableZone.packages.push(newPackage.id)
        availableZone.currentOccupancy += 1
        newPackage.status = 'in_storage'
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Package created successfully',
      package: newPackage
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create package' },
      { status: 500 }
    )
  }
}

// PUT: Update package status or details
export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { id, ...updates } = data

    const packageIndex = packages.findIndex(pkg => pkg.id === id)
    if (packageIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Package not found' },
        { status: 404 }
      )
    }

    const oldPackage = packages[packageIndex]
    packages[packageIndex] = { ...oldPackage, ...updates }

    // Handle storage zone changes
    if (updates.storageZoneId && updates.storageZoneId !== oldPackage.storageZoneId) {
      // Remove from old zone
      if (oldPackage.storageZoneId) {
        const oldZone = storageZones.find(zone => zone.id === oldPackage.storageZoneId)
        if (oldZone) {
          oldZone.packages = oldZone.packages.filter(pkgId => pkgId !== id)
          oldZone.currentOccupancy -= 1
        }
      }

      // Add to new zone
      const newZone = storageZones.find(zone => zone.id === updates.storageZoneId)
      if (newZone) {
        newZone.packages.push(id)
        newZone.currentOccupancy += 1
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Package updated successfully',
      package: packages[packageIndex]
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update package' },
      { status: 500 }
    )
  }
}

// DELETE: Cancel/delete package
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Package ID is required' },
        { status: 400 }
      )
    }

    const packageIndex = packages.findIndex(pkg => pkg.id === id)
    if (packageIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Package not found' },
        { status: 404 }
      )
    }

    const packageToDelete = packages[packageIndex]
    
    // Remove from storage zone if applicable
    if (packageToDelete.storageZoneId) {
      const zone = storageZones.find(zone => zone.id === packageToDelete.storageZoneId)
      if (zone) {
        zone.packages = zone.packages.filter(pkgId => pkgId !== id)
        zone.currentOccupancy -= 1
      }
    }

    packages.splice(packageIndex, 1)

    return NextResponse.json({
      success: true,
      message: 'Package deleted successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to delete package' },
      { status: 500 }
    )
  }
}

// Helper function to calculate storage fee
function calculateStorageFee(packageData: any): number {
  const baseFee = 20 // Base storage fee
  const weightMultiplier = packageData.weight * 2
  const valueMultiplier = (packageData.value / 1000) * 5
  
  return Math.round(baseFee + weightMultiplier + valueMultiplier)
}

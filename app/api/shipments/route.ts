import { NextRequest, NextResponse } from 'next/server'

// Mock data for shipments
const shipments = [
  {
    id: "123456",
    trackingCode: "123456",
    status: "delivered",
    customer: "Ahmed Benali",
    origin: "Casablanca",
    destination: "Rabat",
    date: "2025-01-22",
    time: "14:30",
    description: "Package delivered successfully"
  },
  {
    id: "234567",
    trackingCode: "234567", 
    status: "in-transit",
    customer: "Sara El Amrani",
    origin: "Marrakech",
    destination: "Agadir",
    date: "2025-01-22",
    time: "09:15",
    description: "Package in transit"
  },
  {
    id: "345678",
    trackingCode: "345678",
    status: "pending",
    customer: "Omar Tazi",
    origin: "Fez",
    destination: "Tangier", 
    date: "2025-01-21",
    time: "16:45",
    description: "Package pending pickup"
  }
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const trackingCode = searchParams.get('tracking')

  if (trackingCode) {
    // Search for specific tracking code
    const shipment = shipments.find(s => s.trackingCode === trackingCode)
    
    if (shipment) {
      return NextResponse.json({
        success: true,
        data: shipment
      })
    } else {
      return NextResponse.json({
        success: false,
        message: "Tracking code not found"
      }, { status: 404 })
    }
  }

  // Return all shipments
  return NextResponse.json({
    success: true,
    data: shipments
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Create new shipment
    const newShipment = {
      id: Math.random().toString(36).substr(2, 9),
      trackingCode: Math.random().toString(36).substr(2, 6).toUpperCase(),
      status: "pending",
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().split(' ')[0],
      ...body
    }
    
    shipments.push(newShipment)
    
    return NextResponse.json({
      success: true,
      data: newShipment,
      message: "Shipment created successfully"
    }, { status: 201 })
    
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: "Invalid request data"
    }, { status: 400 })
  }
}

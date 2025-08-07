import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Extract quote details
    const { 
      serviceType,
      fromCity, 
      toCity, 
      weight, 
      packages,
      goodsType,
      area,
      duration,
      fullName, 
      phone, 
      email 
    } = body

    // Calculate pricing based on service type
    let basePrice = 0
    let estimatedTime = ""
    
    switch (serviceType) {
      case "express":
        basePrice = (weight || 1) * 15 // 15 MAD per kg
        estimatedTime = "24-48 hours"
        break
      case "standard":
        basePrice = (packages || 1) * 50 // 50 MAD per package
        estimatedTime = "3-5 days"
        break
      case "storage":
        basePrice = (area || 1) * (duration || 1) * 20 // 20 MAD per m² per month
        estimatedTime = `${duration} month(s)`
        break
      default:
        basePrice = 100
        estimatedTime = "TBD"
    }

    // Add distance multiplier (simplified)
    const cities = ["casablanca", "rabat", "marrakech", "fez", "tangier", "agadir", "oujda", "meknes"]
    const fromIndex = cities.indexOf(fromCity?.toLowerCase() || "")
    const toIndex = cities.indexOf(toCity?.toLowerCase() || "")
    const distance = Math.abs(fromIndex - toIndex) + 1
    const finalPrice = basePrice * distance

    // Generate quote ID
    const quoteId = "QT" + Math.random().toString(36).substr(2, 8).toUpperCase()

    const quote = {
      id: quoteId,
      serviceType,
      fromCity,
      toCity,
      weight,
      packages,
      goodsType,
      area,
      duration,
      customer: {
        fullName,
        phone,
        email
      },
      pricing: {
        basePrice,
        distance,
        finalPrice: Math.round(finalPrice),
        currency: "MAD"
      },
      estimatedTime,
      status: "pending",
      createdAt: new Date().toISOString(),
      validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() // Valid for 7 days
    }

    // In a real app, you would save this to a database
    console.log("New quote created:", quote)

    return NextResponse.json({
      success: true,
      data: quote,
      message: "Quote generated successfully. We will contact you within 24 hours."
    })

  } catch (error) {
    console.error("Quote creation error:", error)
    return NextResponse.json({
      success: false,
      message: "Failed to generate quote. Please try again."
    }, { status: 500 })
  }
}

export async function GET() {
  // Return sample quotes (in a real app, fetch from database)
  const sampleQuotes = [
    {
      id: "QT12345678",
      serviceType: "express",
      fromCity: "Casablanca",
      toCity: "Rabat",
      customer: { fullName: "Ahmed Benali", phone: "+212634567890", email: "ahmed@example.com" },
      pricing: { finalPrice: 150, currency: "MAD" },
      status: "pending",
      createdAt: "2025-01-22T10:00:00Z"
    }
  ]

  return NextResponse.json({
    success: true,
    data: sampleQuotes
  })
}
